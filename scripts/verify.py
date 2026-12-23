#!/usr/bin/env python3
"""Repository quality gatekeeper for antigravity-liquid-glass.

Checks:
1. Local Hotline Miami asset pack boundary (absent in repo client.js & src/client/*.js, preserved in live copy).
2. Version parity across plugin.json, runtime/client.js, README.md, and ui/panel.html.
3. DEFAULT_CONFIG 1:1 key parity between runtime/main_hook.js and server/liquid_bg_mcp.py.
4. Modular client bundle parity (src/client/*.js == runtime/client.js via scripts/build_client.py --check).
5. Studio DOM binding parity (zero orphaned panel.querySelector('#...') IDs in runtime/client.js).
6. Static scans (comment-stripped JS / PS1):
   - no eval( in runtime/preload_hook.js
   - no *Sync FS calls inside ipcMain.handle registration block OR any function transitively called by it in runtime/main_hook.js
   - no getBoundingClientRect / getComputedStyle inside new MutationObserver(...) in runtime/client.js
   - no Stop-Process -Name in any *.ps1 file
7. Syntax validation:
   - node --check on runtime/*.js
   - py_compile on scripts/*.py and server/*.py
   - PowerShell AST Parser::ParseFile on all *.ps1
"""

from __future__ import annotations

import ast
import json
import py_compile
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
LIVE_PLUGIN_ROOT = Path.home() / ".gemini" / "config" / "plugins" / "liquid-bg"

SYNC_FS_RE = re.compile(
    r"\b("
    r"readFileSync|writeFileSync|statSync|lstatSync|readdirSync|fsyncSync|"
    r"copyFileSync|existsSync|mkdirSync|unlinkSync|openSync|readSync|"
    r"writeSync|closeSync|renameSync|rmSync|rmdirSync|accessSync"
    r")\b"
)
LAYOUT_READ_RE = re.compile(r"\b(getBoundingClientRect|getComputedStyle)\b")
EVAL_RE = re.compile(r"\beval\s*\(")
PS_STOP_NAME_RE = re.compile(r"(?i)\bStop-Process\b[^\r\n#]*\s-Name\b")


def strip_js_comments(src: str) -> str:
    """Replace JS line/block comments with spaces while preserving line count and string literals."""
    out: list[str] = []
    n = len(src)
    i = 0
    state = "code"  # code | sq | dq | tpl | line | block
    while i < n:
        ch = src[i]
        nxt = src[i + 1] if i + 1 < n else ""
        if state == "code":
            if ch == "/" and nxt == "/":
                out.append("  ")
                i += 2
                state = "line"
                continue
            if ch == "/" and nxt == "*":
                out.append("  ")
                i += 2
                state = "block"
                continue
            if ch == "'":
                state = "sq"
            elif ch == '"':
                state = "dq"
            elif ch == "`":
                state = "tpl"
            out.append(ch)
            i += 1
        elif state == "line":
            if ch == "\n":
                out.append("\n")
                state = "code"
            else:
                out.append(" ")
            i += 1
        elif state == "block":
            if ch == "*" and nxt == "/":
                out.append("  ")
                i += 2
                state = "code"
            else:
                out.append("\n" if ch == "\n" else " ")
                i += 1
        elif state in ("sq", "dq", "tpl"):
            if ch == "\\" and i + 1 < n:
                out.append(ch)
                out.append(nxt)
                i += 2
                continue
            if (state == "sq" and ch == "'") or (state == "dq" and ch == '"') or (state == "tpl" and ch == "`"):
                state = "code"
            out.append(ch)
            i += 1
    return "".join(out)


def find_matching_delim(text: str, open_idx: int, open_ch: str, close_ch: str) -> int:
    """Find matching closing delimiter from open_idx, ignoring string literals."""
    depth = 0
    n = len(text)
    i = open_idx
    quote: str | None = None
    while i < n:
        ch = text[i]
        if quote:
            if ch == "\\" and i + 1 < n:
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in ("'", '"', "`"):
            quote = ch
            i += 1
            continue
        if ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return -1


def line_number_at(text: str, offset: int) -> int:
    return text.count("\n", 0, offset) + 1


def check_hm_pack_hygiene(errors: list[str]) -> None:
    targets = [REPO_ROOT / "runtime" / "client.js"]
    src_client_dir = REPO_ROOT / "src" / "client"
    if src_client_dir.is_dir():
        targets.extend(sorted(src_client_dir.glob("*.js")))
    for target in targets:
        text = target.read_text(encoding="utf-8", errors="replace")
        rel = target.relative_to(REPO_ROOT)
        if "__LOCAL_HM_ASSETS_START__" in text:
            errors.append(f"Repo {rel} contains forbidden __LOCAL_HM_ASSETS_START__ block")
        if re.search(r"window\.__AG_HM_PACK__\s*=(?!=)", text):
            errors.append(f"Repo {rel} contains forbidden inline 'window.__AG_HM_PACK__ =' assignment")

    hm_pack_json = LIVE_PLUGIN_ROOT / "data" / "hm_pack" / "hm_pack.json"
    live_client = LIVE_PLUGIN_ROOT / "runtime" / "client.js"
    if hm_pack_json.is_file() and live_client.is_file():
        live_text = live_client.read_text(encoding="utf-8", errors="replace")
        if "__LOCAL_HM_ASSETS_START__" not in live_text:
            errors.append(
                f"Live {live_client} is missing __LOCAL_HM_ASSETS_START__ while {hm_pack_json} exists"
            )


def check_version_parity(errors: list[str]) -> None:
    plugin_json = json.loads((REPO_ROOT / "plugin.json").read_text(encoding="utf-8"))
    ver_plugin = str(plugin_json.get("version", "")).strip()

    client_text = (REPO_ROOT / "runtime" / "client.js").read_text(encoding="utf-8", errors="replace")
    m_client = re.search(r"window\.__AG_LIQUID_BG_VER__\s*=\s*['\"]([^'\"]+)['\"]", client_text)
    ver_client = m_client.group(1).strip() if m_client else ""

    readme_text = (REPO_ROOT / "README.md").read_text(encoding="utf-8", errors="replace")
    m_readme = re.search(r"img\.shields\.io/badge/Version-([0-9]+\.[0-9]+\.[0-9]+)-", readme_text)
    ver_readme = m_readme.group(1).strip() if m_readme else ""

    panel_text = (REPO_ROOT / "ui" / "panel.html").read_text(encoding="utf-8", errors="replace")
    m_panel = re.search(r"appInfo:\s*\{[^}]*\bversion:\s*['\"]([^'\"]+)['\"]", panel_text)
    ver_panel = m_panel.group(1).strip() if m_panel else ""

    if not ver_plugin:
        errors.append("plugin.json is missing 'version'")
    if not ver_client:
        errors.append("runtime/client.js is missing window.__AG_LIQUID_BG_VER__")
    if not ver_readme:
        errors.append("README.md is missing Version-X.Y.Z badge")
    if not ver_panel:
        errors.append("ui/panel.html is missing appInfo.version")

    if ver_plugin and ver_client and ver_readme and ver_panel:
        if not (ver_plugin == ver_client == ver_readme == ver_panel):
            errors.append(
                f"Version mismatch: plugin.json={ver_plugin}, client.js={ver_client}, "
                f"README.md={ver_readme}, ui/panel.html={ver_panel}"
            )


def extract_js_default_config_keys(main_clean: str) -> set[str]:
    m = re.search(r"\bconst\s+DEFAULT_CONFIG\s*=\s*\{", main_clean)
    if not m:
        return set()
    open_idx = m.end() - 1
    close_idx = find_matching_delim(main_clean, open_idx, "{", "}")
    if close_idx < 0:
        return set()
    body = main_clean[open_idx + 1 : close_idx]
    # Walk top-level properties at brace/bracket depth 0
    keys: set[str] = set()
    depth = 0
    quote: str | None = None
    line_buf: list[str] = []
    i = 0
    while i < len(body):
        ch = body[i]
        if quote:
            if ch == "\\" and i + 1 < len(body):
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in ("'", '"', "`"):
            quote = ch
            if depth == 0:
                line_buf.append(ch)
            i += 1
            continue
        if ch in ("{", "[", "("):
            if depth == 0:
                line_buf.append(" ")
            depth += 1
            i += 1
            continue
        if ch in ("}", "]", ")"):
            depth = max(0, depth - 1)
            i += 1
            continue
        if depth == 0:
            line_buf.append(ch)
        i += 1
    top_level = "".join(line_buf)
    for km in re.finditer(r"(?:^|[,\n])\s*(?:['\"]([A-Za-z0-9_]+)['\"]|([A-Za-z_][A-Za-z0-9_]*))\s*:", top_level):
        key = km.group(1) or km.group(2)
        if key:
            keys.add(key)
    return keys


def extract_py_default_config_keys(mcp_path: Path) -> set[str]:
    tree = ast.parse(mcp_path.read_text(encoding="utf-8"), filename=str(mcp_path))
    for node in tree.body:
        val = None
        if isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name) and node.target.id == "DEFAULT_CONFIG":
            val = node.value
        elif isinstance(node, ast.Assign):
            for t in node.targets:
                if isinstance(t, ast.Name) and t.id == "DEFAULT_CONFIG":
                    val = node.value
        if isinstance(val, ast.Dict):
            out: set[str] = set()
            for k in val.keys:
                if isinstance(k, ast.Constant) and isinstance(k.value, str):
                    out.add(k.value)
            return out
    return set()


def check_config_parity(errors: list[str]) -> None:
    main_clean = strip_js_comments((REPO_ROOT / "runtime" / "main_hook.js").read_text(encoding="utf-8", errors="replace"))
    js_keys = extract_js_default_config_keys(main_clean)
    py_keys = extract_py_default_config_keys(REPO_ROOT / "server" / "liquid_bg_mcp.py")
    if not js_keys:
        errors.append("runtime/main_hook.js: could not extract DEFAULT_CONFIG keys")
        return
    if not py_keys:
        errors.append("server/liquid_bg_mcp.py: could not extract DEFAULT_CONFIG keys")
        return
    missing_in_py = sorted(js_keys - py_keys)
    extra_in_py = sorted(py_keys - js_keys)
    if missing_in_py:
        errors.append(f"DEFAULT_CONFIG keys missing in server/liquid_bg_mcp.py: {', '.join(missing_in_py)}")
    if extra_in_py:
        errors.append(f"DEFAULT_CONFIG extra keys in server/liquid_bg_mcp.py not in main_hook.js: {', '.join(extra_in_py)}")


def check_client_bundle(errors: list[str]) -> None:
    bundler = REPO_ROOT / "scripts" / "build_client.py"
    if not bundler.is_file():
        errors.append("scripts/build_client.py is missing")
        return
    proc = subprocess.run(
        [sys.executable, str(bundler), "--check"],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        msg = (proc.stderr or proc.stdout).strip()
        errors.append(f"Client bundle parity check failed: {msg}")


def check_studio_dom_bindings(errors: list[str]) -> None:
    client_text = (REPO_ROOT / "runtime" / "client.js").read_text(encoding="utf-8", errors="replace")
    queried_ids = set(re.findall(r"panel\.querySelector\(\s*['\"]#([A-Za-z0-9_-]+)['\"]\s*\)", client_text))
    rendered_ids = set(re.findall(r'\bid=["\']([A-Za-z0-9_-]+)["\']', client_text))
    orphaned = sorted(queried_ids - rendered_ids)
    if orphaned:
        errors.append(
            f"runtime/client.js has orphaned Studio handlers missing from rendered HTML: {', '.join('#' + x for x in orphaned)}"
        )


def extract_js_functions(clean_js: str) -> dict[str, tuple[int, int]]:
    """Map function names in clean_js to (body_start, body_end) byte offsets."""
    funcs: dict[str, tuple[int, int]] = {}
    patterns = [
        re.compile(r"\b(?:async\s+)?function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\("),
        re.compile(r"\b(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>\s*\{"),
    ]
    for pat in patterns:
        for m in pat.finditer(clean_js):
            name = m.group(1)
            if pat is patterns[0]:
                p_open = m.end() - 1
                p_close = find_matching_delim(clean_js, p_open, "(", ")")
                if p_close < 0:
                    continue
                rest = clean_js[p_close + 1 : p_close + 40]
                b_rel = rest.find("{")
                if b_rel < 0:
                    continue
                b_open = p_close + 1 + b_rel
            else:
                b_open = m.end() - 1
            b_close = find_matching_delim(clean_js, b_open, "{", "}")
            if b_close > b_open:
                funcs[name] = (b_open, b_close)
    return funcs


def check_static_rules(errors: list[str]) -> None:
    # 1. preload_hook.js: no eval(
    preload_path = REPO_ROOT / "runtime" / "preload_hook.js"
    preload_clean = strip_js_comments(preload_path.read_text(encoding="utf-8", errors="replace"))
    for m in EVAL_RE.finditer(preload_clean):
        ln = line_number_at(preload_clean, m.start())
        errors.append(f"runtime/preload_hook.js:{ln}: forbidden eval( call")

    # 2. main_hook.js: no *Sync inside ipcMain.handle block OR any helper transitively called from it
    main_path = REPO_ROOT / "runtime" / "main_hook.js"
    main_clean = strip_js_comments(main_path.read_text(encoding="utf-8", errors="replace"))
    ipc_block_match = re.search(
        r"if\s*\(\s*ipcMain\s*&&\s*typeof\s+ipcMain\.handle\s*===\s*['\"]function['\"]\s*\)\s*\{",
        main_clean,
    )
    if not ipc_block_match:
        errors.append("runtime/main_hook.js: could not locate ipcMain.handle registration block")
    else:
        brace_open = ipc_block_match.end() - 1
        brace_close = find_matching_delim(main_clean, brace_open, "{", "}")
        if brace_close < 0:
            errors.append("runtime/main_hook.js: unbalanced braces in ipcMain.handle block")
        else:
            ipc_slice = main_clean[brace_open : brace_close + 1]
            for m in SYNC_FS_RE.finditer(ipc_slice):
                ln = line_number_at(main_clean, brace_open + m.start())
                errors.append(
                    f"runtime/main_hook.js:{ln}: forbidden synchronous FS call '{m.group(1)}' inside ipcMain.handle block"
                )

            funcs = extract_js_functions(main_clean)
            call_re = re.compile(r"\b([A-Za-z_$][A-Za-z0-9_$]*)\s*\(")
            visited: set[str] = set()
            queue: list[tuple[str, str]] = []
            for cm in call_re.finditer(ipc_slice):
                callee = cm.group(1)
                if callee in funcs and callee not in visited:
                    visited.add(callee)
                    queue.append((callee, f"ipcMain.handle -> {callee}"))

            while queue:
                fn_name, chain = queue.pop(0)
                f_open, f_close = funcs[fn_name]
                fn_body = main_clean[f_open : f_close + 1]
                for sm in SYNC_FS_RE.finditer(fn_body):
                    ln = line_number_at(main_clean, f_open + sm.start())
                    errors.append(
                        f"runtime/main_hook.js:{ln}: forbidden synchronous FS call '{sm.group(1)}' "
                        f"in IPC-reachable helper ({chain})"
                    )
                for cm in call_re.finditer(fn_body):
                    callee = cm.group(1)
                    if callee in funcs and callee not in visited:
                        visited.add(callee)
                        queue.append((callee, f"{chain} -> {callee}"))

    # 3. client.js: no getBoundingClientRect / getComputedStyle inside new MutationObserver(...)
    client_path = REPO_ROOT / "runtime" / "client.js"
    client_clean = strip_js_comments(client_path.read_text(encoding="utf-8", errors="replace"))
    for mo_match in re.finditer(r"new\s+MutationObserver\s*\(", client_clean):
        paren_open = mo_match.end() - 1
        paren_close = find_matching_delim(client_clean, paren_open, "(", ")")
        if paren_close < 0:
            ln = line_number_at(client_clean, mo_match.start())
            errors.append(f"runtime/client.js:{ln}: unbalanced parens in new MutationObserver(...)")
            continue
        mo_body = client_clean[paren_open : paren_close + 1]
        for m in LAYOUT_READ_RE.finditer(mo_body):
            ln = line_number_at(client_clean, paren_open + m.start())
            errors.append(
                f"runtime/client.js:{ln}: forbidden layout read '{m.group(1)}' inside MutationObserver callback"
            )

    # 4. All *.ps1 files: no Stop-Process -Name
    for ps1 in sorted(REPO_ROOT.rglob("*.ps1")):
        if ".git" in ps1.parts or "backups" in ps1.parts:
            continue
        lines = ps1.read_text(encoding="utf-8", errors="replace").splitlines()
        for idx, raw_line in enumerate(lines, start=1):
            stripped = raw_line.lstrip()
            if stripped.startswith("#"):
                continue
            if PS_STOP_NAME_RE.search(raw_line):
                rel = ps1.relative_to(REPO_ROOT)
                errors.append(f"{rel}:{idx}: forbidden 'Stop-Process -Name' (use scoped PID termination)")


def check_syntax(errors: list[str]) -> None:
    # 1. JS via node --check
    node_bin = shutil.which("node")
    if not node_bin:
        errors.append("node executable not found in PATH for JS syntax check")
    else:
        for js_file in sorted((REPO_ROOT / "runtime").glob("*.js")):
            proc = subprocess.run(
                [node_bin, "--check", str(js_file)],
                capture_output=True,
                text=True,
            )
            if proc.returncode != 0:
                msg = (proc.stderr or proc.stdout).strip()
                errors.append(f"JS syntax error in {js_file.relative_to(REPO_ROOT)}: {msg}")

    # 2. Python via py_compile
    py_files = sorted(
        list((REPO_ROOT / "scripts").glob("*.py")) + list((REPO_ROOT / "server").glob("*.py"))
    )
    for py_file in py_files:
        try:
            py_compile.compile(str(py_file), doraise=True)
        except py_compile.PyCompileError as exc:
            errors.append(f"Python syntax error in {py_file.relative_to(REPO_ROOT)}: {exc}")

    # 3. PowerShell AST parser
    ps_bin = shutil.which("powershell") or shutil.which("pwsh")
    ps_files = sorted(
        p for p in REPO_ROOT.rglob("*.ps1") if ".git" not in p.parts and "backups" not in p.parts
    )
    if ps_files:
        if not ps_bin:
            errors.append("powershell/pwsh executable not found in PATH for PS1 syntax check")
        else:
            ps_script = (
                "$hadErr = $false; "
                "foreach ($f in $args) { "
                "  $tok = $null; $err = $null; "
                "  [void][System.Management.Automation.Language.Parser]::ParseFile($f, [ref]$tok, [ref]$err); "
                "  if ($err -and $err.Count -gt 0) { "
                "    $hadErr = $true; "
                "    foreach ($e in $err) { "
                "      [Console]::Error.WriteLine(\"${f}:$($e.Extent.StartLineNumber): $($e.Message)\"); "
                "    } "
                "  } "
                "}; "
                "if ($hadErr) { exit 1 } else { exit 0 }"
            )
            proc = subprocess.run(
                [ps_bin, "-NoProfile", "-Command", ps_script, *[str(p) for p in ps_files]],
                capture_output=True,
                text=True,
            )
            if proc.returncode != 0:
                for line in (proc.stderr or proc.stdout).strip().splitlines():
                    errors.append(f"PS1 syntax error: {line}")


def main() -> int:
    errors: list[str] = []
    check_hm_pack_hygiene(errors)
    check_version_parity(errors)
    check_config_parity(errors)
    check_client_bundle(errors)
    check_studio_dom_bindings(errors)
    check_static_rules(errors)
    check_syntax(errors)

    if errors:
        print(f"[verify] FAILED ({len(errors)} issue(s)):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(
        "[verify] OK: HM pack hygiene, version parity, DEFAULT_CONFIG parity, modular client bundle, "
        "Studio DOM bindings, transitive IPC sync-IO check, and JS/PY/PS1 syntax all passed."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
