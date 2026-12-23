  function ensureBaseStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      :root {
        --lbg-media-blur: 14px;
        --lbg-media-opacity: 0.78;
        --lbg-media-scale: 1.06;
        --lbg-media-bright: 0.85;
        --lbg-media-sat: 1.25;
        --lbg-glass-blur: 18px;
        --lbg-glass-sat: 1.55;
        --lbg-surface-opacity: 0.48;
        --lbg-scrim-opacity: 0.30;
        --lbg-iridescence: 0.72;
        --lbg-anim-dur: 20s;
        --lbg-chat-font: 16px;
        --lbg-accent: #68d4ff;
      }

      html.ag-lbg-enabled,
      html.ag-lbg-enabled body {
        background: transparent !important;
        background-color: transparent !important;
      }

      /* Seamless full-bleed chat canvas: kill opaque bottom/top scroll-fade shelves & main body frame seam! */
      html.ag-lbg-enabled [data-main-content-body="true"],
      html.ag-lbg-enabled [data-testid="conversation-view"] {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled [data-main-content-body="true"] .pointer-events-none.bottom-0,
      html.ag-lbg-enabled [data-main-content-body="true"] .pointer-events-none.top-0,
      html.ag-lbg-enabled [data-testid="conversation-view"] .pointer-events-none.bottom-0,
      html.ag-lbg-enabled [data-testid="conversation-view"] .pointer-events-none.top-0 {
        background: transparent !important;
        background-image: none !important;
        opacity: 0 !important;
      }

      html.ag-lbg-enabled [data-ag-lbg-surface="clear"] {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Left sidebar: frosted Liquid Glass tint WITHOUT per-frame GPU backdrop-filter (wallpaper behind is already blurred -> frees ~60% GPU every frame!) */
      html.ag-lbg-enabled [data-ag-lbg-surface="panel"] {
        background: linear-gradient(180deg, rgba(var(--ag-lbg-rgb, 18, 14, 28), calc(var(--lbg-surface-opacity) + 0.08)) 0%, rgba(var(--ag-lbg-rgb, 14, 12, 24), calc(var(--lbg-surface-opacity) + 0.14)) 100%) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), inset -1px 0 0 rgba(255, 255, 255, 0.07);
      }
      /* Keep native sidebar sticky headers clean (never solid black!) */
      html.ag-lbg-enabled [data-ag-lbg-surface="sidebar-sticky"] {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Secondary panes & inner cards: crisp frosted tint with ZERO stacked backdrop-filter = locked 144fps! */
      html.ag-lbg-enabled [data-ag-lbg-surface="subtle"] {
        background-color: rgba(var(--ag-lbg-rgb, 18, 20, 28), calc(var(--lbg-surface-opacity) * 0.62)) !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
      }

      /* Clean text selection over multi-layer Hotline 3D text-shadow & liquid gradient fills */
      html.ag-lbg-enabled ::selection {
        background: rgba(0, 245, 255, 0.28) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        -webkit-text-stroke: 0 transparent !important;
        text-shadow: none !important;
      }

      /* Isolate chat turns cleanly without scroll-height jumps or broken drag-selection */
      html.ag-lbg-enabled [data-testid="agent-response"] {
        contain: layout style;
      }

      /* REAL Chat & Composer Font Scaling (14px - 26px) + Dynamic Living Readability */
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"],
      html.ag-lbg-enabled [data-testid="agent-response"] p,
      html.ag-lbg-enabled [data-testid="agent-response"] li,
      html.ag-lbg-enabled [data-testid="agent-response"] blockquote,
      html.ag-lbg-enabled [class*="prose"] p,
      html.ag-lbg-enabled [class*="prose"] li,
      html.ag-lbg-enabled [class*="markdown"] p,
      html.ag-lbg-enabled [class*="markdown"] li {
        font-size: var(--lbg-chat-font) !important;
        line-height: 1.62 !important;
        letter-spacing: 0.01em;
        color: rgba(244, 247, 255, 0.96);
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.82), 0 0 2px rgba(0, 0, 0, 0.9);
      }
      /* Crisp zero-shadow composer typing (avoids per-keystroke blurred glyph re-rasterization!) */
      html.ag-lbg-enabled .ag-lbg-composer-card textarea,
      html.ag-lbg-enabled .ag-lbg-composer-card [contenteditable="true"] {
        font-size: var(--lbg-chat-font) !important;
        line-height: 1.62 !important;
        letter-spacing: 0.01em;
        color: rgba(246, 249, 255, 0.98);
        text-shadow: none !important;
      }

      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"]:hover {
        color: #ffffff;
        text-shadow:
          0 0 14px color-mix(in srgb, var(--lbg-accent) 28%, transparent),
          0 1px 8px rgba(0, 0, 0, 0.88);
      }

      /* Inline code chips inside chat & markdown tables: Liquid Glass neon pills (never split a pill in half across lines!) */
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] code:not(pre code),
      html.ag-lbg-enabled [data-markdown-root] code:not(pre code),
      html.ag-lbg-enabled .agy-md-table code:not(pre code),
      html.ag-lbg-enabled table.md-table-el code:not(pre code),
      html.ag-lbg-enabled table.md-table-modal-el code:not(pre code) {
        display: inline-block !important;
        max-width: 100% !important;
        vertical-align: baseline !important;
        line-height: 1.38 !important;
        overflow-wrap: anywhere !important;
        box-decoration-break: clone !important;
        -webkit-box-decoration-break: clone !important;
        font-size: calc(var(--lbg-chat-font) * 0.88) !important;
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(16, 26, 48, 0.76), rgba(32, 16, 48, 0.72)) !important;
        color: #7ef9ff !important;
        -webkit-text-fill-color: #7ef9ff !important;
        border: 1px solid rgba(104, 212, 255, 0.36) !important;
        border-radius: 7px !important;
        padding: 1px 6px !important;
        --tw-ring-shadow: 0 0 #0000 !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.45) !important;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      html.ag-lbg-enabled :is(td, th) code:not(pre code) {
        font-size: 0.88em !important;
        line-height: 1.32 !important;
        padding: 0.5px 5.5px !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] code:not(pre code):hover,
      html.ag-lbg-enabled [data-markdown-root] code:not(pre code):hover,
      html.ag-lbg-enabled .agy-md-table code:not(pre code):hover,
      html.ag-lbg-enabled table.md-table-el code:not(pre code):hover,
      html.ag-lbg-enabled table.md-table-modal-el code:not(pre code):hover {
        border-color: rgba(255, 64, 150, 0.68) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.38), 0 0 10px rgba(255, 42, 133, 0.28) !important;
      }

      /* Inline file links & context mentions inside chat (JS main_hook.js, PY liquid_bg_mcp.py, etc.): Liquid Glass Miami pills */
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill,
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] .inline-pill {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(30, 16, 52, 0.78) 0%, rgba(14, 28, 52, 0.74) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 38%, rgba(104, 212, 255, 0.44)) !important;
        border-bottom-style: solid !important;
        border-radius: 7px !important;
        padding: 1px 7px 1px 5px !important;
        margin: 0 1px !important;
        box-decoration-break: clone !important;
        -webkit-box-decoration-break: clone !important;
        color: #eef9ff !important;
        -webkit-text-fill-color: #eef9ff !important;
        font-size: calc(var(--lbg-chat-font) * 0.90) !important;
        line-height: 1.38 !important;
        font-weight: 600 !important;
        text-decoration: none !important;
        box-shadow:
          0 2px 10px rgba(0, 0, 0, 0.34),
          inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
        text-shadow: 0 1px 5px rgba(0, 0, 0, 0.76), 0 0 8px rgba(0, 245, 255, 0.26) !important;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-image 0.16s ease, color 0.16s ease !important;
      }
      html.ag-lbg-enabled :is(h1, h2, h3, h4, h5, h6) .inline-pill {
        font-size: 0.92em !important;
      }
      html.ag-lbg-enabled :is(td, th) .inline-pill {
        font-size: 0.90em !important;
        line-height: 1.32 !important;
        padding: 0.5px 6px 0.5px 4.5px !important;
      }
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill svg,
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill img,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill svg,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill img {
        filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.65));
      }
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill .text-muted-foreground,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill .text-muted-foreground {
        color: rgba(126, 249, 255, 0.80) !important;
        -webkit-text-fill-color: rgba(126, 249, 255, 0.80) !important;
      }
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill:hover,
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill[data-popup-open],
      html.ag-lbg-enabled [data-markdown-root] .inline-pill:hover,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill[data-popup-open],
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] .inline-pill:hover {
        background-image: linear-gradient(135deg, rgba(255, 42, 133, 0.30) 0%, rgba(120, 46, 198, 0.28) 52%, rgba(0, 245, 255, 0.26) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 78%, rgba(255, 42, 133, 0.52)) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        box-shadow:
          0 0 14px rgba(0, 245, 255, 0.36),
          0 0 10px rgba(255, 42, 133, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.50) !important;
      }

      /* Markdown Tables (.agy-md-table / .md-table-frame / table.md-table-el): pure-CSS Liquid Glass × Hotline Miami (ZERO backdrop-filter per cell = locked 144fps!) */
      html.ag-lbg-enabled .agy-md-table,
      html.ag-lbg-enabled .md-table-frame {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.065) 0%, rgba(255, 255, 255, 0.01) 24%, transparent 100%),
          linear-gradient(135deg, rgba(11, 16, 34, 0.64) 0%, rgba(26, 12, 42, 0.60) 54%, rgba(10, 24, 40, 0.62) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 13px !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.36),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 11%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease;
      }
      html.ag-lbg-enabled .agy-md-table:hover,
      html.ag-lbg-enabled .md-table-frame:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 42, 133, 0.30)) !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.42),
          0 0 22px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
      }
      html.ag-lbg-enabled table.md-table-el,
      html.ag-lbg-enabled table.md-table-modal-el,
      html.ag-lbg-enabled [data-markdown-root] table {
        background: transparent !important;
        color: rgba(244, 247, 255, 0.95) !important;
      }
      html.ag-lbg-enabled table.md-table-el > thead > tr > th,
      html.ag-lbg-enabled [data-markdown-root] table > thead > tr > th {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.015) 60%, transparent 100%),
          linear-gradient(115deg, rgba(22, 30, 62, 0.82) 0%, rgba(46, 16, 62, 0.78) 54%, rgba(12, 36, 56, 0.80) 100%) !important;
        color: #f0f9ff !important;
        font-weight: 700 !important;
        font-size: calc(var(--lbg-chat-font) * 0.88) !important;
        line-height: 1.42 !important;
        letter-spacing: 0.015em;
        text-shadow:
          0 1px 6px rgba(0, 0, 0, 0.82),
          0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent) !important;
        border-color: rgba(126, 249, 255, 0.16) !important;
        border-bottom: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 44%, rgba(255, 42, 133, 0.36)) !important;
      }
      html.ag-lbg-enabled table.md-table-modal-el > thead > tr > th {
        background-color: rgba(16, 20, 42, 0.94) !important;
        background-image: linear-gradient(115deg, rgba(22, 30, 62, 0.94) 0%, rgba(44, 16, 60, 0.92) 54%, rgba(12, 34, 54, 0.94) 100%) !important;
        color: #f0f9ff !important;
        font-weight: 700 !important;
        font-size: calc(var(--lbg-chat-font) * 0.90) !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.82) !important;
        border-color: rgba(126, 249, 255, 0.18) !important;
        border-bottom: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 42, 133, 0.36)) !important;
      }
      html.ag-lbg-enabled table.md-table-el > tbody > tr > td,
      html.ag-lbg-enabled table.md-table-modal-el > tbody > tr > td,
      html.ag-lbg-enabled [data-markdown-root] table > tbody > tr > td {
        background-color: transparent !important;
        background-image: none !important;
        color: rgba(244, 247, 255, 0.94) !important;
        font-size: calc(var(--lbg-chat-font) * 0.90) !important;
        line-height: 1.54 !important;
        vertical-align: top;
        border-color: rgba(126, 249, 255, 0.13) !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.78);
        transition: background-color 0.14s ease, color 0.14s ease;
      }
      html.ag-lbg-enabled table.md-table-el > tbody > tr:nth-child(even) > td,
      html.ag-lbg-enabled table.md-table-modal-el > tbody > tr:nth-child(even) > td,
      html.ag-lbg-enabled [data-markdown-root] table > tbody > tr:nth-child(even) > td {
        background-color: rgba(255, 255, 255, 0.028) !important;
      }
      html.ag-lbg-enabled table.md-table-el > tbody > tr:hover > td,
      html.ag-lbg-enabled table.md-table-modal-el > tbody > tr:hover > td,
      html.ag-lbg-enabled [data-markdown-root] table > tbody > tr:hover > td {
        background-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 10%, rgba(255, 42, 133, 0.07)) !important;
        color: #ffffff !important;
      }
      html.ag-lbg-enabled table.md-table-el strong,
      html.ag-lbg-enabled table.md-table-modal-el strong {
        color: #ffffff !important;
        font-weight: 700;
      }
      html.ag-lbg-enabled .md-table-action-btn {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(16, 24, 48, 0.86), rgba(36, 14, 52, 0.84)) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, rgba(255, 255, 255, 0.22)) !important;
        border-radius: 7px !important;
        color: #dff6ff !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease, background-image 0.16s ease !important;
      }
      html.ag-lbg-enabled .md-table-action-btn:hover {
        background-image: linear-gradient(135deg, rgba(255, 42, 133, 0.34), rgba(0, 245, 255, 0.30)) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 80%, #ffffff) !important;
        color: #ffffff !important;
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html.ag-lbg-enabled .md-table-scroll::-webkit-scrollbar-thumb,
      html.ag-lbg-enabled .md-table-modal-scroll::-webkit-scrollbar-thumb {
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.56), rgba(0, 245, 255, 0.62)) !important;
      }
      html.ag-lbg-enabled .md-table-scroll::-webkit-scrollbar-thumb:hover,
      html.ag-lbg-enabled .md-table-modal-scroll::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.84), rgba(0, 245, 255, 0.88)) !important;
      }

      /* Floating scroll-to-bottom button (.agy-scroll-bottom) in Liquid Glass Miami style */
      html.ag-lbg-enabled body[data-agy-theme] .agy-scroll-bottom,
      html.ag-lbg-enabled .agy-scroll-bottom {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 50%, transparent 100%),
          linear-gradient(135deg, rgba(16, 22, 46, 0.86), rgba(38, 14, 54, 0.86)) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 52%, rgba(255, 255, 255, 0.24)) !important;
        color: #e8f8ff !important;
        box-shadow:
          0 8px 22px rgba(0, 0, 0, 0.44),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html.ag-lbg-enabled body[data-agy-theme] .agy-scroll-bottom:hover,
      html.ag-lbg-enabled .agy-scroll-bottom:hover {
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 50%, transparent 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.44), rgba(0, 245, 255, 0.38)) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        color: #ffffff !important;
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.50),
          0 0 22px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.44) !important;
      }
      html.ag-lbg-enabled [data-testid="scroll-to-bottom-unread-badge"] {
        background: linear-gradient(135deg, #ff2a85, #c026d3) !important;
        color: #ffffff !important;
        border: 1px solid rgba(255, 255, 255, 0.32) !important;
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.60) !important;
      }

      /* === FIRST-PAINT LIQUID GLASS MIAMI FOR ALL NATIVE ANTIGRAVITY CHAT CARDS === */
      /* 1. Worked-for toggle button, Hook/Tool/Running rows, Tool groups, Step plans — single clean glass card (zero nested double boxes!) */
      html.ag-lbg-enabled [data-testid="worked-for-collapsible"],
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(125deg, rgba(14, 20, 36, 0.50) 0%, rgba(26, 15, 42, 0.48) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, rgba(255, 255, 255, 0.14)) !important;
        border-radius: 11px !important;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-image 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="worked-for-collapsible"]:hover,
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"]:hover {
        background-image: linear-gradient(125deg, rgba(16, 26, 46, 0.68) 0%, rgba(32, 18, 50, 0.66) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 56%, rgba(255, 255, 255, 0.24)) !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.34),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"] > *,
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"]:hover > * {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Hook Json PreInvocation / Running ... / Ran ... / Tool Group cards */
      html.ag-lbg-enabled [data-testid="system-message-row"] > div,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.01) 44%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(132deg, rgba(14, 20, 36, 0.46) 0%, rgba(28, 14, 44, 0.44) 54%, rgba(10, 26, 40, 0.46) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, rgba(255, 255, 255, 0.14)) !important;
        border-radius: 13px !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
        overflow: hidden;
        transition: border-color 0.16s ease, box-shadow 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="system-message-row"] > div:hover,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"]:hover {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 48%, rgba(0, 245, 255, 0.36)) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }

      /* Hotline Miami x Liquid Glass Mission Checklist ([data-testid="step-plan"]) */
      @keyframes agLbgStepSweep {
        0% { background-position: 180% 0, 0 0; }
        100% { background-position: -80% 0, 0 0; }
      }
      html.ag-lbg-enabled [data-testid="step-plan"] {
        position: relative !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        background-color: transparent !important;
        background-image:
          linear-gradient(135deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(45deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.08)),
          linear-gradient(180deg, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.015) 100%),
          linear-gradient(135deg, rgba(12, 16, 28, 0.64) 0%, rgba(20, 14, 34, 0.58) 54%, rgba(10, 20, 32, 0.62) 100%) !important;
        background-size: 5px 5px, 5px 5px, 100% 1px, 100% 34px, 100% 100% !important;
        background-position: right 16px top 14px, right 12px top 14px, 0 34px, 0 0, 0 0 !important;
        background-repeat: no-repeat !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        border-radius: 13px !important;
        padding: 40px 10px 8px 10px !important;
        margin: 6px 0 !important;
        cursor: pointer !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.30),
          inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
        overflow: hidden !important;
        transition:
          padding 0.24s cubic-bezier(0.22, 1.1, 0.36, 1),
          border-color 0.20s ease,
          box-shadow 0.22s ease,
          transform 0.18s ease !important;
      }
      /* Default collapsed state: ultra-sleek 1-line glass HUD capsule */
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"] {
        width: fit-content !important;
        min-width: min(100%, 240px) !important;
        max-width: 100% !important;
        padding: 0 36px 0 14px !important;
        min-height: 32px !important;
        border-radius: 999px !important;
        background-image:
          linear-gradient(45deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(135deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.015) 48%, rgba(0, 0, 0, 0.06) 100%),
          linear-gradient(135deg, rgba(12, 16, 28, 0.68) 0%, rgba(22, 14, 36, 0.62) 54%, rgba(10, 20, 34, 0.66) 100%) !important;
        background-size: 5px 5px, 5px 5px, 100% 100%, 100% 100% !important;
        background-position: right 16px center, right 12px center, 0 0, 0 0 !important;
        background-repeat: no-repeat !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"]:hover {
        transform: translateY(-1px);
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.36),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"] > * {
        max-height: 0 !important;
        opacity: 0 !important;
        margin: 0 !important;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        border-width: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
        transition: max-height 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] > * {
        max-height: 520px !important;
        opacity: 1 !important;
        transition: max-height 0.30s cubic-bezier(0.22, 1.05, 0.36, 1), opacity 0.20s ease 0.03s !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] ul,
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] ol,
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] > div:not([data-ag-step-state]) {
        display: flex !important;
        flex-direction: column !important;
        gap: 2px !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      /* Header line via ::before (zero React DOM mutation!) */
      html.ag-lbg-enabled [data-testid="step-plan"]::before {
        content: attr(data-ag-plan-hud);
        position: absolute;
        top: 0;
        left: 0;
        right: 32px;
        height: 34px;
        display: flex;
        align-items: center;
        padding: 0 14px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.05em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, #f2f7ff);
        text-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
        pointer-events: none;
        z-index: 2;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"]::before {
        height: 32px;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"]::before {
        content: attr(data-ag-plan-open-hud);
      }
      /* Progress neon rail: cleanly sits along the header divider when expanded, or inset inside the pill when collapsed */
      html.ag-lbg-enabled [data-testid="step-plan"]::after {
        content: "";
        position: absolute;
        top: 33px;
        bottom: auto;
        left: 0;
        height: 2px;
        width: var(--ag-plan-pct, 0%);
        background: linear-gradient(90deg, var(--hm-c1, #ff2a85) 0%, var(--hm-c2, #00f5ff) 100%);
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, transparent);
        transition: width 0.42s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease;
        pointer-events: none;
        z-index: 3;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"]::after {
        top: auto;
        bottom: 0;
        left: 14px;
        width: calc((100% - 28px) * var(--ag-plan-frac, 0));
        border-radius: 999px;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="live"] {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, rgba(255, 255, 255, 0.14)) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.32),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 10%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html.ag-lbg-enabled.ag-lbg-analog-optics [data-testid="step-plan"][data-ag-plan-state="live"] {
        box-shadow:
          -1px 0 0 rgba(0, 245, 255, 0.22),
          1px 0 0 rgba(255, 42, 133, 0.22),
          0 8px 24px rgba(0, 0, 0, 0.32),
          inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="clear"] {
        border-color: rgba(62, 240, 184, 0.26) !important;
        box-shadow:
          0 5px 16px rgba(0, 0, 0, 0.26),
          0 0 12px rgba(62, 240, 184, 0.10),
          inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="clear"]::before {
        color: #6ef7cb;
        text-shadow: 0 0 8px rgba(62, 240, 184, 0.38);
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="clear"]::after {
        background: linear-gradient(90deg, #3ef0b8 0%, var(--hm-c2, #00f5ff) 100%);
        box-shadow: 0 0 8px rgba(62, 240, 184, 0.45);
      }
      html.ag-lbg-enabled [data-testid="step-plan"]:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, rgba(255, 255, 255, 0.22)) !important;
      }
      /* Expanded timeline list styling (single clean native icon, crisp contrast, zero colliding dots) */
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state] {
        position: relative;
        border-radius: 8px !important;
        padding: 5px 10px 5px 12px !important;
        margin: 0 !important;
        background-color: transparent !important;
        border: 1px solid transparent !important;
        transition: background-color 0.16s ease, color 0.16s ease, opacity 0.16s ease, border-color 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state] > div,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state] > span {
        background-color: transparent !important;
        background-image: none !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] {
        opacity: 0.94 !important;
        color: rgba(212, 224, 244, 0.70) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] p {
        color: rgba(212, 224, 244, 0.70) !important;
        opacity: 1 !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"]:hover {
        color: rgba(240, 247, 255, 0.94) !important;
        background-color: rgba(255, 255, 255, 0.04) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"]:hover span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"]:hover p {
        color: rgba(240, 247, 255, 0.94) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] svg {
        color: #3ef0b8 !important;
        opacity: 0.92 !important;
        filter: drop-shadow(0 0 4px rgba(62, 240, 184, 0.40));
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"] [data-ag-step-state="active"] {
        animation-play-state: paused !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] {
        opacity: 1 !important;
        color: #f6faff !important;
        font-weight: 600 !important;
        background-color: transparent !important;
        background-image:
          linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.065) 50%, transparent 100%),
          linear-gradient(90deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, rgba(255, 255, 255, 0.06)) 0%, color-mix(in srgb, var(--hm-c1, #ff2a85) 8%, rgba(255, 255, 255, 0.025)) 64%, rgba(255, 255, 255, 0.015) 100%) !important;
        background-size: 200% 100%, 100% 100% !important;
        border-color: rgba(255, 255, 255, 0.10) !important;
        animation: agLbgStepSweep 3.2s linear infinite !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
        text-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] p {
        color: #f6faff !important;
        opacity: 1 !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"]::before {
        content: "";
        position: absolute;
        left: 0;
        top: 5px;
        bottom: 5px;
        width: 2.5px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 58%, transparent);
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] svg {
        color: var(--hm-c2, #00f5ff) !important;
        filter: drop-shadow(0 0 5px color-mix(in srgb, var(--hm-c2, #00f5ff) 65%, transparent));
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="pending"] {
        opacity: 0.88 !important;
        color: rgba(196, 210, 232, 0.56) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="pending"] span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="pending"] p {
        color: rgba(196, 210, 232, 0.56) !important;
      }
      /* Wipe nested opaque grey/black boxes inside system/tool rows so expanded "$ ..." command blocks stay translucent glass */
      html.ag-lbg-enabled [data-testid="system-message-row"] > div div,
      html.ag-lbg-enabled [data-testid="system-message-row"] > div button,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] div,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] button {
        background-color: transparent !important;
        background-image: none !important;
      }
      html.ag-lbg-enabled [data-testid="system-message-row"] > div button:hover,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] button:hover {
        background-color: rgba(255, 255, 255, 0.06) !important;
      }
      html.ag-lbg-enabled [data-testid="system-message-row"] pre,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] pre {
        background: rgba(8, 12, 24, 0.36) !important;
        border: none !important;
        border-top: 1px solid rgba(255, 255, 255, 0.09) !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }

      /* Compact Apple Liquid Glass pills for collapsed Hook Json, tool-group & Worked-for rows (attribute-driven, zero :not(:has(...)) selector cost!) */
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"],
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"],
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] {
        display: inline-flex !important;
        width: auto !important;
        max-width: 100% !important;
        padding: 3px 11px !important;
        min-height: 24px !important;
        border-radius: 999px !important;
        font-size: 11px !important;
        opacity: 0.90;
        color: rgba(226, 236, 252, 0.84) !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(125deg, rgba(12, 18, 32, 0.62) 0%, rgba(24, 15, 38, 0.56) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.15) !important;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"] *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"] *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] * {
        color: rgba(226, 236, 252, 0.84) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"]:hover,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"]:hover,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"]:hover {
        opacity: 1;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 255, 255, 0.24)) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"]:hover *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"]:hover *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"]:hover * {
        color: #ffffff !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] > button,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] > div {
        padding: 0 !important;
        width: auto !important;
      }
      /* When our live inline thoughts HUD is active in this response, keep duplicate native tool-group pill compact yet clearly legible */
      html.ag-lbg-enabled [data-testid="agent-response"][data-ag-lbg-has-thoughts="1"] [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] {
        opacity: 0.74 !important;
        min-height: 22px !important;
        padding: 2px 10px !important;
        margin: 2px 0 !important;
        font-size: 10.5px !important;
        border-color: rgba(255, 255, 255, 0.13) !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
        transition: opacity 0.18s ease, border-color 0.18s ease !important;
      }
      html.ag-lbg-enabled [data-testid="agent-response"][data-ag-lbg-has-thoughts="1"] [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"]:hover {
        opacity: 1 !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 255, 255, 0.24)) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"] {
        display: inline-flex !important;
        width: auto !important;
        max-width: 100% !important;
        border-radius: 999px !important;
        opacity: 0.78;
        color: rgba(220, 232, 250, 0.80) !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(125deg, rgba(12, 18, 32, 0.58) 0%, rgba(24, 15, 38, 0.54) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 2px 8px rgba(0, 0, 0, 0.18) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"] * {
        color: rgba(220, 232, 250, 0.80) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"]:hover {
        opacity: 1;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"]:hover * {
        color: #ffffff !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"] button {
        padding: 2px 10px !important;
        min-height: 22px !important;
        font-size: 10.5px !important;
      }

      /* 2. User chat message bubbles: clean frosted Liquid Glass natively via data-testid */
      html.ag-lbg-enabled [data-testid="user-message-bubble"],
      html.ag-lbg-enabled [data-ag-lbg-user-bubble="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(125deg, rgba(24, 38, 68, 0.56) 0%, rgba(52, 24, 68, 0.54) 52%, rgba(18, 48, 64, 0.56) 100%) !important;
        border: 1px solid rgba(120, 220, 255, 0.28) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.34),
          0 0 14px rgba(0, 238, 255, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }

      /* 3. Markdown Code Blocks (.md-code-surface lives INSIDE <pre>!) — instant first-paint Liquid Glass, ZERO black fill & ZERO double border! */
      html.ag-lbg-enabled pre[data-ag-lbg-pre-card="1"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      html.ag-lbg-enabled .md-code-surface,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.015) 42%, rgba(0, 0, 0, 0.06) 100%),
          linear-gradient(135deg, rgba(14, 20, 36, 0.44) 0%, rgba(30, 14, 46, 0.42) 52%, rgba(10, 26, 40, 0.44) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 14px !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.34),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 11%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;
        overflow: hidden !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled .md-code-surface:hover,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"]:hover {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, rgba(0, 245, 255, 0.42)) !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.42),
          0 0 20px color-mix(in srgb, var(--hm-c1, #ff2a85) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
      }
      /* Wipe ALL opaque nested Tailwind dark backgrounds inside .md-code-surface */
      html.ag-lbg-enabled .md-code-surface > div:not(:first-child),
      html.ag-lbg-enabled .md-code-surface .code-block,
      html.ag-lbg-enabled .md-code-surface code,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] div,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] pre,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] pre > code {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled .md-code-surface > div:first-child,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] > div:first-child {
        background-color: transparent !important;
        background-image: linear-gradient(90deg, rgba(255, 42, 133, 0.15), rgba(0, 245, 255, 0.11), rgba(168, 85, 247, 0.11)) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.11) !important;
      }
      html.ag-lbg-enabled .md-code-surface button:hover,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] button:hover {
        background-color: rgba(255, 255, 255, 0.14) !important;
        border-radius: 6px !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-code="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(14, 20, 36, 0.46) 0%, rgba(28, 14, 44, 0.46) 50%, rgba(10, 26, 40, 0.46) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 14px !important;
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.34),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }
      html.ag-lbg-enabled .md-code-surface code,
      html.ag-lbg-enabled [data-ag-lbg-code="1"] code {
        font-size: calc(var(--lbg-chat-font) * 0.86) !important;
        line-height: 1.55 !important;
      }

      /* 4. Diff / "N files changed +X -Y | Review" cards — flagship Liquid Glass × Hotline Miami bar + expanded file list */
      html.ag-lbg-enabled [data-testid="changed-files-card"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: none !important;
        box-shadow: none !important;
        margin: 4px 0 !important;
      }
      html.ag-lbg-enabled .files-changed-header,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"],
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] {
        position: relative;
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 48%, transparent 100%),
          linear-gradient(120deg, rgba(14, 22, 46, 0.74) 0%, rgba(38, 14, 54, 0.70) 52%, rgba(10, 32, 48, 0.74) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, rgba(255, 255, 255, 0.18)) !important;
        border-radius: 13px !important;
        padding: 7px 10px 7px 13px !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 15%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease, background-image 0.18s ease !important;
      }
      html.ag-lbg-enabled .files-changed-header.rounded-t-xl,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"].rounded-t-xl {
        border-radius: 13px 13px 0 0 !important;
      }
      html.ag-lbg-enabled .files-changed-header:hover,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"]:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"]:hover {
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.03) 48%, transparent 100%),
          linear-gradient(120deg, rgba(18, 28, 56, 0.82) 0%, rgba(46, 16, 62, 0.78) 52%, rgba(12, 38, 56, 0.82) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 58%, rgba(0, 245, 255, 0.56)) !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.44),
          0 0 22px color-mix(in srgb, var(--hm-c1, #ff2a85) 24%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 20%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html.ag-lbg-enabled .files-changed-header > div,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] div,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] a {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled .files-changed-header .text-secondary-foreground,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"] .text-secondary-foreground {
        color: #f2f8ff !important;
        font-weight: 650 !important;
        letter-spacing: 0.01em;
        text-shadow: 0 1px 5px rgba(0, 0, 0, 0.70);
      }
      html.ag-lbg-enabled [data-testid="changed-files-card"] .text-green-500 {
        color: #4ade80 !important;
        font-weight: 700 !important;
        text-shadow: 0 0 10px rgba(74, 222, 128, 0.45);
      }
      html.ag-lbg-enabled [data-testid="changed-files-card"] .text-red-500 {
        color: #fb7185 !important;
        font-weight: 700 !important;
        text-shadow: 0 0 10px rgba(251, 113, 133, 0.45);
      }
      html.ag-lbg-enabled .files-changed-header .text-muted-foreground,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"] .text-muted-foreground {
        color: rgba(126, 249, 255, 0.84) !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"],
      html.ag-lbg-enabled .files-changed-header .review-button,
      html.ag-lbg-enabled .files-changed-header button,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.34) 0%, rgba(148, 56, 214, 0.28) 52%, rgba(0, 245, 255, 0.30) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 56%, rgba(255, 42, 133, 0.46)) !important;
        border-radius: 9px !important;
        padding: 3px 10px !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        letter-spacing: 0.015em;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55), 0 0 8px rgba(0, 245, 255, 0.28) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.36),
          0 3px 12px rgba(0, 0, 0, 0.28),
          0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent) !important;
        transition: background-image 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"] svg,
      html.ag-lbg-enabled .files-changed-header .review-button svg {
        color: #7ef9ff !important;
        opacity: 0.96 !important;
        filter: drop-shadow(0 0 4px rgba(0, 245, 255, 0.55));
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"]:hover,
      html.ag-lbg-enabled .files-changed-header .review-button:hover,
      html.ag-lbg-enabled .files-changed-header button:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button:hover {
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 55%, transparent 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.50) 0%, rgba(168, 85, 247, 0.40) 52%, rgba(0, 245, 255, 0.46) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.46),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, transparent),
          0 0 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 32%, transparent) !important;
        transform: translateY(-0.5px);
      }
      /* Expanded file list drawer under changed-files-card-header */
      html.ag-lbg-enabled [data-testid="changed-files-card"] > div:not([data-testid="changed-files-card-header"]) > div {
        background-color: transparent !important;
        background-image: linear-gradient(160deg, rgba(10, 15, 32, 0.72) 0%, rgba(24, 11, 38, 0.68) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.14)) !important;
        border-top: 0 !important;
        border-radius: 0 0 13px 13px !important;
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.36) !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"] {
        border-radius: 8px !important;
        transition: background-color 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"]:hover {
        background-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 12%, rgba(255, 42, 133, 0.08)) !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"] [data-testid="file-title-name"] {
        color: #eef7ff !important;
        font-weight: 600 !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"] .text-muted-foreground {
        color: rgba(196, 218, 248, 0.62) !important;
      }

      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"][data-ag-lbg-heading="1"] {
        font-size: calc(var(--lbg-chat-font) * 1.42) !important;
        line-height: 1.3 !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"][data-ag-lbg-heading="2"] {
        font-size: calc(var(--lbg-chat-font) * 1.28) !important;
        line-height: 1.35 !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"][data-ag-lbg-heading="3"] {
        font-size: calc(var(--lbg-chat-font) * 1.16) !important;
        line-height: 1.4 !important;
      }

      /* === HOTLINE MIAMI 2: REAL LAYERED 3D TEXT ("THE EDITOR") + STATIONARY LASER UNDERLINE (144FPS COMPOSITED!) === */
      html.ag-lbg-enabled.ag-lbg-txt-hotline ol[data-ag-lbg-list="1"],
      html.ag-lbg-enabled.ag-lbg-txt-hotline ul[data-ag-lbg-list="1"] {
        padding-left: 28px !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline li[data-ag-lbg-chat-text="1"] {
        list-style-position: outside !important;
        padding-left: 8px !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline li[data-ag-lbg-chat-text="1"]::marker {
        color: #7ef9ff;
        font-weight: 700;
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] {
        color: #f6f8ff !important;
        text-shadow:
          0 1px 0 rgba(20, 6, 36, 0.72),
          0 2px 10px rgba(0, 0, 0, 0.88);
      }

      /* Outer heading keeps a rock-solid neon underline (::after) without killing .ag-lbg-h3d animations! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        position: relative !important;
        display: inline-block !important;
        margin: 6px 2px 10px 2px;
        padding: 0 6px 4px 1px;
        background: none !important;
        background-image: none !important;
        perspective: 620px;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        padding-bottom: 8px;
      }

      /* Stationary dynamic Miami laser underline — 100% toggleable via Neon Underline in Text tab! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading]::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 36%, #00f5ff 74%, rgba(0, 245, 255, 0.15) 100%);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.55), 0 0 16px rgba(0, 245, 255, 0.35);
        pointer-events: none;
        transform: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading]::before {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        width: 42px;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, transparent, #ffffff, #7ef9ff, transparent);
        box-shadow: 0 0 10px #7ef9ff;
        pointer-events: none;
        z-index: 2;
        will-change: transform, opacity;
        animation: agLbgLaserSweep 3.8s ease-in-out infinite;
      }
      @keyframes agLbgLaserSweep {
        0% { transform: translateX(0) scaleX(0.6); opacity: 0; }
        15% { opacity: 0.95; }
        85% { opacity: 0.95; }
        100% { transform: translateX(240px) scaleX(1.3); opacity: 0; }
      }

      /* True 3D stacked layers inside heading: back extrusion slab (::before) + middle violet bevel (::after) + front face move with parallax depth! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d {
        position: relative;
        display: inline-block;
        transform-style: preserve-3d;
        color: #fff4ff !important;
        -webkit-text-fill-color: #fff4ff !important;
        font-weight: 900 !important;
        letter-spacing: 0.04em;
        -webkit-text-stroke: 0.6px rgba(22, 4, 38, 0.94);
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1px 0 #e040fb,
          2px 2px 0 #9333ea,
          3px 3px 0 #4c1d95,
          4px 4px 0 #1e0836,
          0 0 14px rgba(255, 42, 133, 0.42);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::before,
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::after {
        content: attr(data-text);
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: none;
        user-select: none;
        white-space: inherit;
        font: inherit;
        letter-spacing: inherit;
        -webkit-text-stroke: 0.6px rgba(18, 4, 34, 0.9);
      }
      /* Deep 3D shadow slab (physically pushed back in Z-space -> real 3D parallax when tilted!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::before {
        color: #2b0a4d;
        -webkit-text-fill-color: #2b0a4d;
        transform: translate3d(3px, 4px, -16px);
        text-shadow: 2px 3px 0 #120422, 0 8px 16px rgba(0, 0, 0, 0.85);
        z-index: -2;
      }
      /* Mid magenta-violet 3D bevel layer */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::after {
        color: #c026d3;
        -webkit-text-fill-color: #c026d3;
        transform: translate3d(1.5px, 2px, -8px);
        text-shadow: 1px 1px 0 #7e22ce;
        z-index: -1;
      }
      /* Rich headings (with ANY nested tags like strong/b/a/code/svg): crisp native multi-layer 3D depth with zero pseudo-element ghost misalignment */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d.ag-lbg-h3d-rich {
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1px 0 #e040fb,
          2px 2px 0 #9333ea,
          3.5px 3.5px 0 #4c1d95,
          5px 5px 0 #1e0836,
          0 0 16px rgba(255, 42, 133, 0.48);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d b {
        display: inline !important;
        animation: none !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      /* Pure GPU-composited 3D perspective float capped to last 3 agent responses + :hover (zero background GPU waste in long chats!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-testid="agent-response"]:nth-last-of-type(-n+3) .ag-lbg-h3d,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway .ag-lbg-h3d:hover {
        will-change: transform;
        animation: agLbgReal3DFloat 5.2s ease-in-out infinite;
      }
      @keyframes agLbgReal3DFloat {
        0%, 100% { transform: rotateX(10deg) rotateY(-9deg) translate3d(0, 0px, 0); }
        50% { transform: rotateX(-6deg) rotateY(9deg) translate3d(0, -2.5px, 8px); }
      }

      /* Start-Screen Hero Greeting & Antigravity Emblem: live 3D float + interactive cursor parallax + React-safe neon HUD status line */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"] {
        position: relative !important;
        display: inline-block !important;
        transform-style: preserve-3d;
        transform-origin: 50% 52%;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"][data-ag-lbg-hero-plain="1"] {
        color: #fff4ff !important;
        -webkit-text-fill-color: #fff4ff !important;
        font-weight: 880 !important;
        letter-spacing: 0.025em;
        -webkit-text-stroke: 0.55px rgba(22, 4, 38, 0.92);
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1px 0 #e040fb,
          2px 2px 0 #9333ea,
          3.5px 3.5px 0 #4c1d95,
          5px 5px 0 #1e0836,
          0 0 18px rgba(255, 42, 133, 0.46) !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"] b {
        animation: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-hero="1"] {
        will-change: transform;
        animation: agLbgHero3DFloat 5.4s ease-in-out infinite !important;
      }
      @keyframes agLbgHero3DFloat {
        0%, 100% {
          transform:
            perspective(780px)
            rotateX(calc(9deg + var(--lbg-hero-rx, 0deg)))
            rotateY(calc(-7.5deg + var(--lbg-hero-ry, 0deg)))
            rotateZ(-0.35deg)
            translate3d(var(--lbg-hero-tx, 0px), var(--lbg-hero-ty, 0px), 0);
        }
        50% {
          transform:
            perspective(780px)
            rotateX(calc(-6.5deg + var(--lbg-hero-rx, 0deg)))
            rotateY(calc(7.5deg + var(--lbg-hero-ry, 0deg)))
            rotateZ(0.35deg)
            translate3d(var(--lbg-hero-tx, 0px), calc(-3.5px + var(--lbg-hero-ty, 0px)), 10px);
        }
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter [data-ag-lbg-hero="1"].ag-lbg-hm-shiver {
        animation: agLbgHero3DFloat 5.4s ease-in-out infinite, agLbgHmShiver 0.42s ease-in-out 1 !important;
        filter: drop-shadow(-1.2px 0 0 rgba(0, 245, 255, 0.55)) drop-shadow(1.2px 0 0 rgba(255, 42, 133, 0.55));
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-hero="1"]::before {
        content: "";
        position: absolute;
        left: 8%;
        right: 8%;
        width: auto;
        bottom: -4px;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, transparent 0%, #ff2a85 18%, #c026d3 50%, #00f5ff 82%, transparent 100%);
        box-shadow: 0 0 12px rgba(255, 42, 133, 0.55), 0 0 18px rgba(0, 245, 255, 0.36);
        pointer-events: none;
        animation: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-hero-hud [data-ag-lbg-hero="1"][data-ag-lbg-hero-sub]::after {
        content: attr(data-ag-lbg-hero-sub);
        position: absolute;
        left: 50%;
        right: auto;
        bottom: auto;
        top: calc(100% + 11px);
        height: auto;
        transform: translate3d(-50%, 0, 6px) !important;
        padding: 3px 11px;
        border-radius: 999px;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10.5px;
        font-weight: 800;
        font-style: normal;
        letter-spacing: 0.11em;
        line-height: 1.35;
        white-space: nowrap;
        color: rgba(232, 248, 255, 0.88);
        -webkit-text-fill-color: rgba(232, 248, 255, 0.88);
        -webkit-text-stroke: 0;
        background: linear-gradient(125deg, rgba(14, 20, 38, 0.62), rgba(32, 14, 46, 0.60));
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, rgba(255, 255, 255, 0.16));
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.36), 0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 20%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.85), 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, transparent);
        pointer-events: none;
      }
      html.ag-lbg-enabled:not(.ag-lbg-hero-hud) [data-ag-lbg-hero="1"][data-ag-lbg-heading]::after {
        content: none !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-hero-logo="1"] {
        filter:
          drop-shadow(-1.5px -1px 0 color-mix(in srgb, var(--hm-c2, #00f5ff) 56%, transparent))
          drop-shadow(1.5px 1.5px 0 color-mix(in srgb, var(--hm-c1, #ff2a85) 56%, transparent))
          drop-shadow(0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent));
        transition: filter 0.28s ease;
      }
      html.ag-lbg-enabled.ag-lbg-hotline-sway [data-ag-lbg-hero-logo="1"] {
        will-change: transform;
        animation: agLbgHeroLogoFloat 5.4s ease-in-out -1.35s infinite;
      }
      @keyframes agLbgHeroLogoFloat {
        0%, 100% {
          transform: translate3d(calc(var(--lbg-hero-tx, 0px) * -0.75), calc(1.5px + var(--lbg-hero-ty, 0px) * -0.75), 0) scale(1);
        }
        50% {
          transform: translate3d(calc(var(--lbg-hero-tx, 0px) * -0.75), calc(-4px + var(--lbg-hero-ty, 0px) * -0.75), 0) scale(1.045);
        }
      }
      /* Zero-overlap 3D Hotline Miami arcade sway: pure vertical 3D pitch + subtle italic skew/float -> NEVER expands sideways into neighbor text! */
      @keyframes agLbgChat3DFloat {
        0%, 100% {
          transform: perspective(720px) rotateX(13deg) skewX(-2.4deg) rotateZ(-0.4deg) translate3d(0, 0.5px, 0);
        }
        25% {
          transform: perspective(720px) rotateX(4deg) skewX(0.6deg) rotateZ(0.2deg) translate3d(0, -1.6px, 0);
        }
        50% {
          transform: perspective(720px) rotateX(-11deg) skewX(2.4deg) rotateZ(0.4deg) translate3d(0, -2.2px, 0);
        }
        75% {
          transform: perspective(720px) rotateX(-2deg) skewX(-0.8deg) rotateZ(-0.2deg) translate3d(0, -0.4px, 0);
        }
      }

      /* Authentic Hotline Miami VHS Micro-Shiver using independent CSS translate so it NEVER resets or snaps the running 3D float animation! */
      @keyframes agLbgHmShiver {
        0%, 100% { translate: 0px 0px; }
        18% { translate: -0.9px -0.5px; }
        36% { translate: 0.9px 0.4px; }
        54% { translate: -0.6px 0.6px; }
        72% { translate: 0.6px -0.4px; }
        88% { translate: -0.3px 0.2px; }
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter .ag-lbg-h3d.ag-lbg-hm-shiver {
        animation: agLbgReal3DFloat 5.2s ease-in-out infinite, agLbgHmShiver 0.42s ease-in-out 1;
        text-shadow:
          -1.6px -0.6px 0 #00f5ff,
          1.6px 0.8px 0 #ff2a85,
          2.6px 2.4px 0 #7e22ce,
          3.4px 3.8px 0 #1a0630,
          0 0 18px rgba(0, 245, 255, 0.58) !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter [data-ag-lbg-chat-text="1"] strong.ag-lbg-hm-shiver,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter [data-ag-lbg-chat-text="1"] b.ag-lbg-hm-shiver {
        animation: agLbgChat3DFloat 4.4s ease-in-out infinite, agLbgHmShiver 0.42s ease-in-out 1;
        text-shadow:
          -1.4px -0.6px 0 #00f5ff,
          1.4px 0.8px 0 #ff2a85,
          2.4px 2.2px 0 #7e22ce,
          3.2px 3.4px 0 #1a0630,
          0 0 16px rgba(0, 245, 255, 0.54) !important;
      }

      /* Chat bold phrases & lead-in titles: live 3D Hotline float (inline-block needed for CSS transform; pauses cleanly during drag-selection!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b {
        position: relative;
        display: inline-block;
        max-width: 100%;
        vertical-align: baseline;
        transform-origin: 50% 55%;
        margin: 0 2px 0 1px;
        color: #fff2ff !important;
        -webkit-text-fill-color: #fff2ff !important;
        font-weight: 850 !important;
        letter-spacing: 0.02em;
        background: none !important;
        background-image: none !important;
        padding: 0 1px;
        -webkit-text-stroke: 0.42px rgba(24, 6, 40, 0.90);
        text-shadow:
          -0.8px -0.8px 0 rgba(126, 249, 255, 0.82),
          0.8px 1.1px 0 #e040fb,
          1.6px 2.1px 0 #9333ea,
          2.4px 3.1px 0 #4c1d95,
          3.2px 4.1px 0 #1a0630,
          0 0 14px rgba(255, 42, 133, 0.38);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong:active,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b:active {
        animation-play-state: paused !important;
        transform: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-testid="agent-response"]:nth-last-of-type(-n+3) [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-testid="agent-response"]:nth-last-of-type(-n+3) [data-ag-lbg-chat-text="1"] b,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-chat-text="1"]:hover strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-chat-text="1"]:hover b {
        animation: agLbgChat3DFloat 4.4s ease-in-out infinite;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong:hover,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b:hover {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1.3px 0 #ff2a85,
          2px 2.6px 0 #9333ea,
          3px 3.9px 0 #4c1d95,
          0 0 18px rgba(0, 245, 255, 0.55);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway li[data-ag-lbg-chat-text="1"]:nth-child(2n) strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway p[data-ag-lbg-chat-text="1"]:nth-child(2n) strong {
        animation-delay: -1.6s;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway li[data-ag-lbg-chat-text="1"]:nth-child(3n) strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway p[data-ag-lbg-chat-text="1"]:nth-child(3n) strong {
        animation-delay: -3.1s;
      }
      /* Optional neon laser underline under lead-in bold titles in chat when Neon Underline is ON */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline li[data-ag-lbg-chat-text="1"] > strong:first-child,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline p[data-ag-lbg-chat-text="1"] > strong:first-child {
        padding-bottom: 3px;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline li[data-ag-lbg-chat-text="1"] > strong:first-child::after,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline p[data-ag-lbg-chat-text="1"] > strong:first-child::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2px;
        border-radius: 99px;
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 42%, #00f5ff 86%, transparent 100%);
        box-shadow: 0 0 8px rgba(255, 42, 133, 0.50), 0 0 12px rgba(0, 245, 255, 0.30);
        pointer-events: none;
      }

      /* Links: sharp cyan 3D bevel + subtle hover glow (skip .inline-pill file chips which have their own glass capsule) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a:not(.inline-pill) {
        color: #7ef9ff !important;
        -webkit-text-fill-color: #7ef9ff !important;
        background: none !important;
        border-bottom: 1px solid rgba(0, 245, 255, 0.42);
        padding-bottom: 1px;
        text-shadow: 0.8px 1.2px 0 #3b0764, 1.6px 2.4px 0 #160428;
        transition: color 0.16s ease, border-color 0.16s ease;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a:not(.inline-pill):hover {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        border-bottom-color: #ff2a85;
      }

      /* === LIQUID GLASS SHIMMER TEXT MODE (100% GPU-composited, zero background-position CPU repaints!) === */
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"][data-ag-lbg-heading],
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"] b {
        background: linear-gradient(95deg, #ffffff 0%, #c8f1ff 30%, var(--lbg-accent) 50%, #f5d0ff 72%, #ffffff 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      html.ag-lbg-enabled .ag-lbg-reveal {
        animation: agLbgTextIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      @keyframes agLbgTextIn {
        from { opacity: 0; transform: translateY(7px) scale(0.992); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      @keyframes agLbgSoftGlow {
        0%, 100% { opacity: 0.86; }
        50% { opacity: 1; }
      }

      /* Fix top-right native window control buttons */
      html.ag-lbg-enabled [data-ag-lbg-winbtn="1"] {
        background-color: transparent !important;
        background-image: none !important;
        border-radius: 8px !important;
        transition: background-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-winbtn="1"]:hover {
        background-color: rgba(255, 255, 255, 0.14) !important;
        backdrop-filter: blur(10px) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-winbtn="close"] {
        background-color: transparent !important;
        background-image: none !important;
        border-radius: 8px !important;
        transition: background-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-winbtn="close"]:hover {
        background-color: rgba(244, 63, 94, 0.58) !important;
        box-shadow: 0 0 14px rgba(244, 63, 94, 0.45) !important;
      }

      /* Zero ugly inner input rectangle */
      html.ag-lbg-enabled textarea,
      html.ag-lbg-enabled [contenteditable="true"],
      html.ag-lbg-enabled textarea:focus,
      html.ag-lbg-enabled [contenteditable="true"]:focus {
        outline: none !important;
        box-shadow: none !important;
        border-color: transparent !important;
        background-color: transparent !important;
      }

      /* 144Hz GPU-composited composer border (rotates via pure GPU transform instead of @property paint!) */
      html.ag-lbg-enabled .ag-lbg-composer-card {
        position: relative !important;
        border-radius: 18px !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        background: rgba(11, 14, 22, 0.72) !important;
        background-image: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        transition: box-shadow 0.28s ease, border-color 0.24s ease !important;
      }
      html.ag-lbg-enabled .ag-lbg-composer-card .surface-composer-card {
        background: transparent !important;
        background-color: transparent !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: calc(1.3px + var(--lbg-rim-heat, 0) * 0.7px);
        background: linear-gradient(125deg,
          color-mix(in srgb, var(--hm-c2, #00f5ff) calc(78% - var(--lbg-rim-heat, 0) * 42%), #ffe066),
          rgba(255, 255, 255, calc(0.16 + var(--lbg-rim-heat, 0) * 0.34)),
          color-mix(in srgb, var(--hm-c1, #ff2a85) 84%, #ffbe0b),
          rgba(168, 85, 247, calc(0.42 + var(--lbg-rim-heat, 0) * 0.32)),
          color-mix(in srgb, var(--hm-c2, #00f5ff) calc(78% - var(--lbg-rim-heat, 0) * 38%), #ff2a85));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        pointer-events: none;
        z-index: 2;
        opacity: clamp(0, calc(var(--lbg-beat, 0) * 0.85 + var(--lbg-rim-heat, 0) * 0.95), 1);
        filter: brightness(calc(1 + var(--lbg-beat, 0) * 0.36 + var(--lbg-rim-heat, 0) * 0.48)) hue-rotate(calc(var(--lbg-rim-heat, 0) * -18deg));
        transition: opacity 0.16s ease;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card {
        border-color: transparent !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.42),
          0 0 calc(14px + var(--lbg-beat, 0) * 14px + var(--lbg-rim-heat, 0) * 16px) color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          0 0 calc(18px + var(--lbg-beat, 0) * 18px + var(--lbg-rim-heat, 0) * 24px) color-mix(in srgb, var(--hm-c1, #ff2a85) calc(16% + var(--lbg-rim-heat, 0) * 26%), transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused::before,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card::before {
        opacity: clamp(0.72, calc(0.72 + var(--lbg-beat, 0) * 0.28 + var(--lbg-rim-heat, 0) * 0.28), 1);
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing {
        border-color: transparent !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.48),
          0 0 calc(20px + var(--lbg-rim-heat, 0) * 18px) color-mix(in srgb, var(--hm-c2, #00f5ff) 30%, transparent),
          0 0 calc(26px + var(--lbg-rim-heat, 0) * 26px) color-mix(in srgb, var(--hm-c1, #ff2a85) calc(24% + var(--lbg-rim-heat, 0) * 28%), rgba(255, 190, 11, 0.18)),
          inset 0 1px 0 rgba(255, 255, 255, calc(0.22 + var(--lbg-rim-heat, 0) * 0.16)) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing::before {
        opacity: 1;
      }

      /* Frosted Liquid Glass tooltips / hover cards / popovers / menus */
      html.ag-lbg-enabled [role="tooltip"],
      html.ag-lbg-enabled [role="menu"],
      html.ag-lbg-enabled [role="listbox"],
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] > [data-side],
      html.ag-lbg-enabled [data-floating-ui-portal] > div,
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] {
        background: linear-gradient(145deg, rgba(16, 20, 38, 0.62) 0%, rgba(30, 14, 48, 0.68) 100%) !important;
        backdrop-filter: blur(calc(var(--lbg-glass-blur) + 8px)) saturate(1.95) !important;
        -webkit-backdrop-filter: blur(calc(var(--lbg-glass-blur) + 8px)) saturate(1.95) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          0 16px 44px rgba(0, 0, 0, 0.56),
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
        color: #f4f7ff !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] > *,
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] > [data-side] > *,
      html.ag-lbg-enabled [data-floating-ui-portal] > div > *,
      html.ag-lbg-enabled [role="tooltip"] > * {
        background-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] svg,
      html.ag-lbg-enabled [role="tooltip"] svg,
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] svg,
      html.ag-lbg-enabled [data-floating-ui-portal] svg {
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 86%, #ffffff) !important;
        filter: drop-shadow(0 0 5px color-mix(in srgb, var(--hm-c2, #00f5ff) 45%, transparent)) !important;
        flex-shrink: 0 !important;
      }

      /* === NATIVE ANTIGRAVITY SIDEBAR — PURE CSS LIQUID GLASS × HOTLINE MIAMI (ZERO DOM INJECTIONS, ZERO SCROLL JANK) === */
      html.ag-lbg-enabled aside [class*="bg-ide-sidebar"],
      html.ag-lbg-enabled nav [class*="bg-ide-sidebar"],
      html.ag-lbg-enabled [class*="bg-ide-sidebar-background"],
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"] .bg-sidebar,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"] .bg-background,
      html.ag-lbg-enabled [data-testid="project-header"],
      html.ag-lbg-enabled [data-testid="project-header-container"] .bg-sidebar,
      html.ag-lbg-enabled [data-testid="project-header-container"] .bg-background,
      html.ag-lbg-enabled [data-testid="section-header"],
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"] .bg-sidebar:not([data-ag-lbg-surface="panel"]),
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"] .bg-background:not([data-ag-lbg-surface="panel"]) {
        background-color: transparent !important;
        background-image: none !important;
      }
      /* Single active sticky section header (e.g. Pinned while scrolled): airy frosted glass blur instead of a solid black bar */
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"] [style*="position: sticky"] {
        background-color: transparent !important;
        background-image: linear-gradient(180deg, rgba(20, 14, 34, 0.36) 0%, rgba(16, 12, 28, 0.18) 100%) !important;
        backdrop-filter: blur(12px) saturate(1.4) !important;
        -webkit-backdrop-filter: blur(12px) saturate(1.4) !important;
      }

      /* Subtle neon glass edge rail along the native sidebar border */
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"] {
        position: relative;
        border-right-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"]::after {
        content: "";
        position: absolute;
        top: 6px;
        bottom: 6px;
        right: 0;
        width: 1.5px;
        pointer-events: none;
        z-index: 12;
        border-radius: 99px;
        background: linear-gradient(
          180deg,
          transparent 0%,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 68%, transparent) 18%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 64%, transparent) 52%,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 58%, transparent) 84%,
          transparent 100%
        );
        opacity: 0.44;
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent);
        transition: opacity 0.35s ease, box-shadow 0.35s ease, filter 0.35s ease;
      }
      html.ag-lbg-enabled.ag-lbg-agent-live [data-ag-lbg-sidebar-root="1"]::after {
        opacity: 0.92;
        filter: brightness(1.16);
        box-shadow:
          0 0 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 58%, transparent),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, transparent);
      }

      /* Hotline Miami × Liquid Glass "+ New Conversation" CTA button (zero layout shift) */
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] {
        position: relative !important;
        overflow: hidden !important;
        border-radius: 11px !important;
        background:
          linear-gradient(105deg, rgba(255, 42, 133, 0.20) 0%, rgba(18, 16, 36, 0.54) 46%, rgba(0, 245, 255, 0.16) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 52%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          inset 3px 0 0 var(--hm-c1, #ff2a85),
          inset 0 1px 0 rgba(255, 255, 255, 0.26),
          0 6px 16px rgba(0, 0, 0, 0.30),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 18%, transparent) !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        letter-spacing: 0.02em !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.72), 0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, transparent) !important;
        transition: border-color 0.2s ease, box-shadow 0.22s ease, background 0.22s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]::after {
        content: "";
        position: absolute;
        top: 0; left: -120%; width: 70%; height: 100%;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.20) 50%, transparent 100%);
        transform: skewX(-20deg);
        pointer-events: none;
        transition: left 0.50s cubic-bezier(0.22, 1, 0.36, 1);
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, rgba(255, 255, 255, 0.34)) !important;
        background:
          linear-gradient(105deg, rgba(255, 42, 133, 0.28) 0%, rgba(22, 18, 44, 0.60) 48%, rgba(0, 245, 255, 0.24) 100%) !important;
        box-shadow:
          inset 3px 0 0 var(--hm-c2, #00f5ff),
          inset 0 1px 0 rgba(255, 255, 255, 0.36),
          0 8px 22px rgba(0, 0, 0, 0.38),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, transparent),
          0 0 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 24%, transparent) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:hover::after {
        left: 145%;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] > *,
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] span,
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] div {
        background: transparent !important;
        background-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] svg {
        color: var(--hm-c2, #00f5ff) !important;
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, transparent)) !important;
      }

      /* Native sidebar conversation rows: pure CSS styling with zero geometry shifts */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"] {
        border-radius: 10px !important;
        border: 1px solid transparent !important;
        box-sizing: border-box !important;
        transition: border-color 0.15s ease, box-shadow 0.15s ease, background-image 0.15s ease !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow:not(.ag-lbg-minimal-sidebar) [data-testid="conversation-row-sidebar"]:not(:hover):not([aria-current="page"]):not([data-active="true"]):not([data-selected="true"]) {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(168, 102, 255, 0.08) 0%, rgba(56, 189, 248, 0.06) 55%, rgba(255, 42, 133, 0.07) 100%) !important;
        border-color: rgba(255, 255, 255, 0.08) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"]:hover {
        background-color: transparent !important;
        background-image: linear-gradient(
          115deg,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 14%, rgba(255, 255, 255, 0.04)) 0%,
          rgba(26, 20, 48, 0.42) 52%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, rgba(255, 255, 255, 0.04)) 100%
        ) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 44%, rgba(255, 255, 255, 0.20)) !important;
        box-shadow:
          inset 2.5px 0 0 var(--hm-c2, #00f5ff),
          0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"][aria-current="page"],
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"][data-active="true"],
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"][data-selected="true"] {
        background-color: transparent !important;
        background-image: linear-gradient(
          115deg,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, rgba(255, 255, 255, 0.04)) 0%,
          rgba(120, 60, 180, 0.18) 55%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, rgba(255, 255, 255, 0.03)) 100%
        ) !important;
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 56%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          inset 3px 0 0 var(--hm-c1, #ff2a85),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent) !important;
      }

      /* Clean Liquid Glass hover for native sidebar controls (Automations, Plugins, Settings, project folders, top icons) without breaking layout */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sidebar-root="1"] button:not([data-ag-lbg-newconv="1"]):not([data-testid="conversation-row-sidebar"]):hover,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sidebar-root="1"] a:not([data-ag-lbg-newconv="1"]):not([data-testid="conversation-row-sidebar"]):hover,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sidebar-root="1"] [role="button"]:not([data-ag-lbg-newconv="1"]):not([data-testid="conversation-row-sidebar"]):hover {
        background-color: transparent !important;
        background-image: linear-gradient(
          112deg,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 14%, rgba(255, 255, 255, 0.05)) 0%,
          rgba(22, 18, 42, 0.36) 52%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, rgba(255, 255, 255, 0.05)) 100%
        ) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.16),
          0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent) !important;
        color: #ffffff !important;
      }

      #ag-liquid-bg-fx {
        position: fixed; inset: 0; z-index: 2147482800; pointer-events: none; overflow: hidden;
      }
      .ag-lbg-spark {
        position: fixed; border-radius: 50%; pointer-events: none;
        transform: translate(-50%, -50%);
        animation: agLbgSparkFly 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      @keyframes agLbgSparkFly {
        0% { opacity: 0.95; transform: translate(-50%, -50%) scale(1.1); }
        100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.1); }
      }

      #ag-liquid-bg-root {
        position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden;
        contain: strict;
        opacity: 0; transition: opacity 0.35s ease; background: #0a0c12;
      }
      html.ag-lbg-enabled #ag-liquid-bg-root { opacity: 1; }
      #ag-lbg-base { position: absolute; inset: 0; transition: background 0.5s ease; }
      #ag-lbg-media-wrap {
        position: absolute; inset: 0; overflow: hidden; opacity: var(--lbg-media-opacity);
        transition: opacity 0.3s ease; will-change: transform;
      }
      #ag-lbg-img, #ag-lbg-video, #ag-lbg-media-wrap .lbg-media-staging {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none;
        /* Static cached GPU filter layer — NEVER moved directly with mouse parallax! */
        filter: blur(var(--lbg-media-blur)) saturate(var(--lbg-media-sat)) brightness(var(--lbg-media-bright));
        transform: scale(var(--lbg-media-scale)) translateZ(0);
      }
      #ag-lbg-media-wrap .lbg-media-staging {
        display: block;
        z-index: 2;
        opacity: 0;
        pointer-events: none;
        will-change: opacity;
        transition: opacity 0.46s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-media-wrap .lbg-media-staging.ready {
        opacity: 1;
      }
      /* Zero fullscreen 46px filter blur AND zero mix-blend-mode framebuffer readback -> locked 144Hz GPU! */
      #ag-lbg-orbs {
        position: absolute; inset: -16%; opacity: calc(var(--lbg-iridescence) * 0.72);
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.055));
        will-change: transform;
        transition: opacity 0.35s ease;
      }
      .ag-lbg-orb { position: absolute; border-radius: 50%; will-change: transform; }
      .ag-lbg-orb-1 { width: 66vmax; height: 66vmax; top: -14%; left: -10%; animation: agLbgDrift1 var(--lbg-anim-dur) ease-in-out infinite alternate; }
      .ag-lbg-orb-2 { width: 62vmax; height: 62vmax; bottom: -18%; right: -12%; animation: agLbgDrift2 calc(var(--lbg-anim-dur) * 1.21) ease-in-out infinite alternate; }
      .ag-lbg-orb-3 { width: 52vmax; height: 52vmax; top: 24%; left: 30%; animation: agLbgDrift3 calc(var(--lbg-anim-dur) * 0.85) ease-in-out infinite alternate; }

      /* Single-pass WebGL2/WebGL1 Liquid Caustics shader canvas (display:none when OFF/Focus -> 0 GPU cost!) */
      #ag-lbg-caustics-canvas {
        display: none;
        position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
        opacity: 0.88;
        transform: translateZ(0);
      }
      html.ag-lbg-enabled.ag-lbg-caustics #ag-lbg-caustics-canvas {
        display: block;
      }

      /* No fullscreen 20px CSS blur or mix-blend-mode on canvas -> 144fps mouse trails! */
      #ag-lbg-fluid-canvas {
        position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
        opacity: 0.78;
        transform: translateZ(0);
      }

      /* === HOTLINE MIAMI 2: HAWAII '85 (BEARD JUNGLE WAR) ANIMATED MAP-EDGE OVERFLOWS (144Hz GPU-ONLY, display:none when OFF!) === */
      #ag-lbg-hawaii-edges {
        display: none;
        position: absolute; inset: 0; pointer-events: none; overflow: hidden;
        opacity: 0; transition: opacity 0.6s ease;
      }
      html.ag-lbg-enabled.ag-lbg-hawaii-edges #ag-lbg-hawaii-edges {
        display: block;
        opacity: clamp(0.45, calc(0.76 + var(--lbg-bass, 0) * 0.24), 1);
      }
      .lbg-hw-edge {
        position: absolute; pointer-events: none; will-change: transform, opacity;
        animation-play-state: paused;
      }
      html.ag-lbg-enabled.ag-lbg-hawaii-edges .lbg-hw-edge {
        animation-play-state: running;
      }
      .lbg-hw-top {
        top: -12%; left: -12%; right: -12%; height: 34vh;
        background:
          radial-gradient(62% 95% at 18% 0%, rgba(255, 118, 44, 0.56) 0%, rgba(255, 42, 133, 0.24) 46%, transparent 78%),
          radial-gradient(58% 95% at 84% 0%, rgba(255, 206, 56, 0.48) 0%, rgba(0, 238, 190, 0.22) 48%, transparent 78%);
        animation: agLbgHwWaveA 11s ease-in-out infinite alternate;
      }
      .lbg-hw-bottom {
        bottom: -12%; left: -12%; right: -12%; height: 36vh;
        background:
          radial-gradient(64% 95% at 20% 100%, rgba(0, 238, 186, 0.54) 0%, rgba(56, 189, 248, 0.22) 48%, transparent 78%),
          radial-gradient(62% 95% at 82% 100%, rgba(255, 42, 133, 0.56) 0%, rgba(255, 136, 48, 0.24) 48%, transparent 78%);
        animation: agLbgHwWaveB 13s ease-in-out infinite alternate;
      }
      .lbg-hw-left {
        top: -10%; bottom: -10%; left: -10%; width: 26vw;
        background:
          radial-gradient(95% 58% at 0% 24%, rgba(255, 72, 138, 0.44) 0%, rgba(255, 160, 56, 0.18) 46%, transparent 76%),
          radial-gradient(95% 58% at 0% 78%, rgba(0, 236, 178, 0.44) 0%, rgba(168, 85, 247, 0.18) 48%, transparent 76%);
        animation: agLbgHwWaveC 14s ease-in-out infinite alternate;
      }
      .lbg-hw-right {
        top: -10%; bottom: -10%; right: -10%; width: 28vw;
        background:
          radial-gradient(95% 56% at 100% 22%, rgba(255, 184, 52, 0.48) 0%, rgba(255, 42, 133, 0.20) 46%, transparent 76%),
          radial-gradient(95% 60% at 100% 78%, rgba(0, 234, 255, 0.46) 0%, rgba(192, 38, 211, 0.22) 48%, transparent 76%);
        animation: agLbgHwWaveD 12s ease-in-out infinite alternate;
      }
      @keyframes agLbgHwWaveA {
        0% { transform: translate3d(-4%, 0%, 0) scale(1); opacity: 0.78; }
        50% { transform: translate3d(3%, 2%, 0) scale(1.06); opacity: 1; }
        100% { transform: translate3d(5%, -1%, 0) scale(0.98); opacity: 0.84; }
      }
      @keyframes agLbgHwWaveB {
        0% { transform: translate3d(4%, 0%, 0) scale(1.02); opacity: 0.84; }
        50% { transform: translate3d(-3%, -2%, 0) scale(1.07); opacity: 1; }
        100% { transform: translate3d(-5%, 1%, 0) scale(0.98); opacity: 0.78; }
      }
      @keyframes agLbgHwWaveC {
        0% { transform: translate3d(0%, -4%, 0) scale(1); opacity: 0.76; }
        100% { transform: translate3d(2%, 5%, 0) scale(1.06); opacity: 0.96; }
      }
      @keyframes agLbgHwWaveD {
        0% { transform: translate3d(0%, 4%, 0) scale(1.02); opacity: 0.94; }
        100% { transform: translate3d(-2%, -5%, 0) scale(1.06); opacity: 0.78; }
      }
      #ag-lbg-scrim {
        position: absolute; inset: 0;
        background: rgba(6, 8, 15, var(--lbg-scrim-opacity));
        transition: background 0.2s ease;
      }
      @keyframes agLbgDrift1 {
        0% { transform: translate3d(0%, 0%, 0) scale(1); }
        50% { transform: translate3d(8%, 6%, 0) scale(1.06); }
        100% { transform: translate3d(3%, 10%, 0) scale(0.98); }
      }
      @keyframes agLbgDrift2 {
        0% { transform: translate3d(0%, 0%, 0) scale(1.02); }
        50% { transform: translate3d(-7%, -6%, 0) scale(0.97); }
        100% { transform: translate3d(-10%, 4%, 0) scale(1.05); }
      }
      @keyframes agLbgDrift3 {
        0% { transform: translate3d(-5%, 3%, 0) scale(0.98); }
        50% { transform: translate3d(6%, -6%, 0) scale(1.06); }
        100% { transform: translate3d(-3%, -8%, 0) scale(1.01); }
      }
      @keyframes agLbgSpin {
        from { transform: rotate(0deg) translateZ(0); }
        to { transform: rotate(360deg) translateZ(0); }
      }

      /* === HOTLINE MIAMI + AUDIO-REACTIVE + POWER-SAVE === */
      html.ag-lbg-enabled {
        --lbg-bpm-boost: 0;
        --lbg-bass: 0;
        --lbg-mid: 0;
        --lbg-high: 0;
        --lbg-music-hue: 0deg;
        --lbg-chaos-hue: 0deg;
        --lbg-shake-px: 1.8px;
      }
      /* Pause ONLY infinite ambient animations when hidden — never freeze one-shot entrances (.lbg-th-act/.lbg-th-item) at opacity:0! */
      html.ag-lbg-paused #ag-liquid-bg-root *,
      html.ag-lbg-paused #ag-lbg-island-menu *,
      html.ag-lbg-paused #ag-lbg-island-menu::before,
      html.ag-lbg-paused .hm-fab-ring,
      html.ag-lbg-paused .hm-fab-mask,
      html.ag-lbg-paused .hm-fab-wave i,
      html.ag-lbg-paused .hm-fab-rim,
      html.ag-lbg-paused .hm-fab-status-orb,
      html.ag-lbg-paused .lbg-iq-val,
      html.ag-lbg-paused .lbg-mp-disc.spinning,
      html.ag-lbg-paused .lbg-th-portrait img,
      html.ag-lbg-paused .lbg-th-phasebar > i,
      html.ag-lbg-paused .lbg-th-title,
      html.ag-lbg-paused .lbg-th-w,
      html.ag-lbg-paused .ag-lbg-h3d,
      html.ag-lbg-paused [data-ag-lbg-hero="1"],
      html.ag-lbg-paused [data-ag-lbg-hero-logo="1"] {
        animation-play-state: paused !important;
      }
      html.ag-lbg-enabled #ag-lbg-orbs {
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.055 + var(--lbg-mid, 0) * 0.025 + var(--lbg-bpm-boost, 0) * 0.025)) rotate(calc(var(--lbg-high, 0) * 2.2deg));
        opacity: clamp(0, calc(var(--lbg-iridescence) + var(--lbg-bass, 0) * 0.18 + var(--lbg-mid, 0) * 0.06), 1);
      }
      html.ag-lbg-enabled #ag-liquid-bg-root.ag-lbg-hue-active #ag-lbg-orbs {
        filter: hue-rotate(calc(var(--lbg-chaos-hue, 0deg) + var(--lbg-music-hue, 0deg)));
      }
      html.ag-lbg-chaos-ripple #ag-lbg-scrim {
        animation: agLbgChaosTape 0.36s ease-out;
      }
      @keyframes agLbgChaosTape {
        0% { box-shadow: inset 0 0 0 transparent; }
        35% { box-shadow: inset 0 60px 90px -50px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent), inset 0 -60px 90px -50px color-mix(in srgb, var(--hm-c2, #00f5ff) 36%, transparent); }
        100% { box-shadow: inset 0 0 0 transparent; }
      }

      #ag-liquid-bg-root.ag-lbg-shaking {
        animation: agLbgScreenShake 0.18s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
      }
      @keyframes agLbgScreenShake {
        0%, 100% { transform: translate3d(0, 0, 0); }
        20% { transform: translate3d(calc(var(--lbg-shake-px) * -1), calc(var(--lbg-shake-px) * 0.6), 0); }
        45% { transform: translate3d(var(--lbg-shake-px), calc(var(--lbg-shake-px) * -0.5), 0); }
        70% { transform: translate3d(calc(var(--lbg-shake-px) * -0.5), calc(var(--lbg-shake-px) * -0.4), 0); }
      }

      .ag-lbg-reticle-ring {
        position: fixed;
        width: 14px;
        height: 14px;
        margin-left: -7px;
        margin-top: -7px;
        border-radius: 50%;
        border: 1.5px solid var(--ret-c1, #ff2a85);
        box-shadow: 0 0 10px var(--ret-c2, #00f5ff);
        pointer-events: none;
        animation: agLbgReticleRing 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      @keyframes agLbgReticleRing {
        0% { opacity: 0.85; transform: scale(0.7); }
        100% { opacity: 0; transform: scale(3.4); }
      }

      .hm-fab-mask {
        width: 28px;
        height: 28px;
        object-fit: contain;
        image-rendering: pixelated;
        will-change: transform;
        filter: drop-shadow(-1px 0 0 var(--hm-c2, #00f5ff)) drop-shadow(1px 1px 0 var(--hm-c1, #ff2a85)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.85));
        animation: agLbgMaskBob 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }
      #ag-liquid-bg-fab .hm-fab-avatar {
        transition: scale 0.36s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-avatar {
        scale: 1.08;
        box-shadow: inset 0 1px 4px rgba(255, 255, 255, 0.35), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, transparent);
      }
      .hm-fab-sheen {
        position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none;
      }
      .hm-fab-sheen::after {
        content: ""; position: absolute; top: -40%; bottom: -40%; left: -60%; width: 48%;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.24) 50%, transparent 100%);
        transform: translateX(0) skewX(-18deg);
        opacity: 0;
        transition: opacity 0.25s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-sheen::after {
        transform: translateX(360%) skewX(-18deg);
        opacity: 1;
        transition: transform 0.72s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.18s ease;
      }
      .hm-fab-ring {
        position: absolute; inset: -3px; border-radius: 50%; pointer-events: none;
        border: 1.5px solid transparent;
        border-top-color: var(--hm-c2, #00f5ff);
        border-right-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, transparent);
        opacity: 0.45;
        will-change: transform, opacity;
        animation: agLbgRingOrbit 5.5s linear infinite;
        transition: opacity 0.22s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-ring { opacity: 0.95; }
      @keyframes agLbgRingOrbit {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .hm-hud-flex {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
      }
      .hm-hud-mask {
        width: 58px;
        height: 58px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(-2px 0 0 #00f5ff) drop-shadow(2px 2px 0 #ff2a85) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.75));
      }
      #ag-lbg-hm-hud.visible .hm-hud-mask {
        will-change: transform;
        animation: agLbgMaskBob 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }
      @keyframes agLbgMaskBob {
        0%, 100% { transform: translate3d(0, 0.8px, 0) rotate(-4.2deg) scale(1); }
        25% { transform: translate3d(0.6px, -1.6px, 0) rotate(0.8deg) scale(1.04); }
        50% { transform: translate3d(0, -2.4px, 0) rotate(4.2deg) scale(1.06); }
        75% { transform: translate3d(-0.6px, -0.8px, 0) rotate(-0.8deg) scale(1.02); }
      }
      @keyframes agLbgMaskExcited {
        0%, 100% { transform: translate3d(0, 0px, 0) rotate(-7deg) scale(1.06); }
        50% { transform: translate3d(0, -3.2px, 0) rotate(7deg) scale(1.14); }
      }
      .hm-vcr-img {
        height: 24px;
        width: auto;
        image-rendering: pixelated;
        filter: drop-shadow(-2px 0 0 rgba(0, 245, 255, 0.9)) drop-shadow(2px 0 0 rgba(255, 42, 133, 0.9));
      }
      .hm-stage-row {
        display: inline-flex;
        align-items: center;
        gap: 14px;
      }
      .hm-go-arrow {
        height: 36px;
        width: auto;
        image-rendering: pixelated;
        filter: drop-shadow(0 0 12px rgba(255, 42, 133, 0.85));
      }
      #ag-lbg-hm-stage.active .hm-go-arrow {
        animation: agLbgGoBlink 0.32s steps(2) infinite;
      }
      .lbg-media-vid-ph {
        width: 100%; height: 100%;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        background: radial-gradient(circle at 30% 25%, rgba(0, 245, 255, 0.20), transparent 60%), linear-gradient(135deg, rgba(16, 18, 36, 0.94), rgba(44, 14, 48, 0.92));
        color: rgba(235, 244, 255, 0.88);
        font-size: 9px; font-weight: 800; letter-spacing: 0.08em;
        padding: 4px; text-align: center;
      }
      .lbg-media-vid-ph .vid-icon {
        width: 22px; height: 22px; border-radius: 50%;
        display: grid; place-items: center;
        background: rgba(255, 42, 133, 0.24);
        border: 1px solid rgba(0, 245, 255, 0.50);
        color: #7ef9ff;
      }
      .lbg-media-vid-ph .vid-name {
        max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 8px; opacity: 0.72; letter-spacing: 0.02em; font-weight: 600;
      }
      @keyframes agLbgGoBlink {
        0% { opacity: 1; transform: translateX(0); }
        50% { opacity: 0.35; transform: translateX(6px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      .lbg-mask-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
        margin-bottom: 10px;
      }
      .lbg-mask-btn {
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 7px 2px;
        border-radius: 11px;
        border: 1px solid rgba(255, 255, 255, 0.13);
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.065), rgba(255, 255, 255, 0.02));
        color: #eef2ff;
        cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10);
        animation: agLbgStaggerIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        animation-delay: calc(var(--i, 0) * 24ms);
        transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.2s ease, background 0.2s ease, box-shadow 0.22s ease;
      }
      .lbg-mask-btn::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(115deg, transparent 22%, rgba(255, 255, 255, 0.22) 50%, transparent 78%);
        transform: translateX(-135%);
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .lbg-mask-btn:hover {
        transform: translateY(-3px) scale(1.06);
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.14), rgba(0, 245, 255, 0.08));
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.36), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent);
      }
      .lbg-mask-btn:hover::after { transform: translateX(135%); }
      .lbg-mask-btn:active { transform: translateY(0) scale(0.94); }
      .lbg-mask-btn.active {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.30), rgba(0, 224, 255, 0.24));
        box-shadow: 0 0 18px rgba(255, 42, 133, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.30);
      }
      .lbg-mask-btn img {
        width: 38px;
        height: 38px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.7));
        transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .lbg-mask-btn:hover img {
        transform: scale(1.16) rotate(-5deg) translateY(-2px);
      }
      .lbg-mask-btn.active img {
        animation: agLbgMaskFloat 2.6s ease-in-out infinite;
      }
      @keyframes agLbgMaskFloat {
        0%, 100% { transform: translateY(0) scale(1.04); }
        50% { transform: translateY(-2.5px) scale(1.08) rotate(2deg); }
      }
      .lbg-mask-btn span {
        font-size: 9.5px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }

      /* Combo Counter & Score HUD */
      #ag-lbg-hm-hud {
        position: fixed;
        top: 72px;
        right: 24px;
        z-index: 2147482700;
        pointer-events: none;
        text-align: right;
        font-family: "Impact", "Arial Black", system-ui, sans-serif;
        opacity: 0;
        transform: perspective(420px) rotateY(-10deg) rotateZ(-2.5deg) translateY(-10px) scale(0.92);
        transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-hm-hud.visible {
        opacity: 1;
        transform: perspective(420px) rotateY(-8deg) rotateZ(-2.2deg) translateY(0) scale(1);
      }
      #ag-lbg-hm-hud.bump {
        animation: agLbgHudBump 0.16s ease-out;
      }
      @keyframes agLbgHudBump {
        0% { transform: perspective(420px) rotateY(-12deg) rotateZ(-4deg) scale(1.16); }
        100% { transform: perspective(420px) rotateY(-8deg) rotateZ(-2.2deg) scale(1); }
      }
      .hm-combo-row { display: flex; align-items: baseline; justify-content: flex-end; gap: 7px; }
      .hm-x {
        font-size: 30px;
        line-height: 1;
        color: #ffe600;
        text-shadow: -2px 0 0 #00f5ff, 2px 2px 0 #ff2a85, 4px 4px 0 #4c1d95, 0 0 18px rgba(255, 42, 133, 0.75);
      }
      .hm-label {
        font-size: 20px;
        letter-spacing: 0.06em;
        color: #ffffff;
        text-shadow: -1.5px 0 0 #00f5ff, 2px 2px 0 #ff2a85, 3px 3px 0 #3b0764;
      }
      .hm-bar-track {
        width: 164px;
        height: 4px;
        margin: 4px 0 4px auto;
        background: rgba(255, 255, 255, 0.14);
        border-radius: 99px;
        overflow: hidden;
      }
      .hm-bar-fill {
        width: 100%;
        height: 100%;
        transform-origin: right center;
        background: linear-gradient(90deg, #ff2a85, #ffe600, #00f5ff);
        box-shadow: 0 0 10px #ff2a85;
      }
      .hm-bar-fill.hm-drain-a {
        animation: agLbgHmDrainA 1.85s linear forwards;
      }
      .hm-bar-fill.hm-drain-b {
        animation: agLbgHmDrainB 1.85s linear forwards;
      }
      @keyframes agLbgHmDrainA {
        0% { transform: scaleX(1); }
        100% { transform: scaleX(0); }
      }
      @keyframes agLbgHmDrainB {
        0% { transform: scaleX(1); }
        100% { transform: scaleX(0); }
      }
      .hm-score {
        font-size: 13px;
        letter-spacing: 0.08em;
        color: #9bf8ff;
        text-shadow: 1px 1px 0 #ff2a85, 0 0 10px rgba(0, 245, 255, 0.65);
      }
      .hm-bonus {
        font-size: 16px;
        color: #46f5c0;
        min-height: 18px;
        text-shadow: 1.5px 1.5px 0 #ff2a85, 0 0 12px rgba(70, 245, 192, 0.75);
      }
      .hm-bonus.pop { animation: agLbgBonusPop 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes agLbgBonusPop {
        0% { transform: scale(1.35) translateY(6px); opacity: 0; }
        100% { transform: scale(1) translateY(0); opacity: 1; }
      }

      /* VHS Tape Switch Glitch Overlay */
      #ag-lbg-hm-vhs {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 2147482750;
        pointer-events: none;
        opacity: 0;
        overflow: hidden;
      }
      #ag-lbg-hm-vhs.active {
        display: block;
        animation: agLbgVhsFlash 0.46s ease-out forwards;
      }
      #ag-lbg-hm-vhs.analog-snap {
        display: block;
        animation: agLbgAnalogSnap 0.22s steps(3) forwards;
      }
      #ag-lbg-hm-vhs.analog-snap .hm-vhs-stamp { display: none; }
      #ag-lbg-hm-vhs.analog-snap .hm-vhs-band {
        animation: agLbgVhsTrack 0.22s linear 1;
      }
      @keyframes agLbgAnalogSnap {
        0% { opacity: 0; }
        25% { opacity: 0.92; filter: hue-rotate(16deg); }
        65% { opacity: 0.58; filter: hue-rotate(-14deg); }
        100% { opacity: 0; }
      }
      /* === 12. ANALOG OPTICS (1px chromatic glass rim + static VHS grain) & SHARP HUD LIVE/COOL CONTRAST (v3.3.0) === */
      #ag-lbg-analog-grain {
        display: none;
        position: absolute; inset: 0; pointer-events: none; z-index: 3;
        opacity: 0;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
        background-repeat: repeat;
        mix-blend-mode: overlay;
      }
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-lbg-analog-grain {
        display: block;
        opacity: 0.055;
      }
      /* 1px cyan/magenta chromatic aberration along liquid-glass edges (pure CSS box-shadow, zero GPU cost!) */
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-liquid-bg-fab.island-mode,
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-lbg-island-menu.open,
      html.ag-lbg-enabled.ag-lbg-analog-optics .ag-lbg-composer-card,
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-liquid-bg-studio.open {
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.44),
          inset 1px 0 0 rgba(0, 245, 255, 0.46),
          inset -1px 0 0 rgba(255, 42, 133, 0.46),
          inset 0 1px 0 rgba(255, 255, 255, 0.42),
          inset 0 -1px 0 rgba(255, 255, 255, 0.09) !important;
      }
      html.ag-lbg-enabled.ag-lbg-analog-optics .lbg-th-act {
        box-shadow:
          inset 1px 0 0 rgba(0, 245, 255, 0.36),
          inset -1px 0 0 rgba(255, 42, 133, 0.36),
          inset 0 1px 0 rgba(255, 255, 255, 0.28),
          0 2px 8px rgba(0, 0, 0, 0.22);
      }
      /* Sharp HUD contrast: LIVE neon active rim vs instant COOL dark matte glass on stop */
      html.ag-lbg-enabled.ag-lbg-agent-live #ag-liquid-bg-fab.island-mode {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 85%, #ffffff) !important;
        box-shadow:
          0 6px 24px rgba(0, 0, 0, 0.48),
          0 0 22px color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent),
          0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent),
          inset 1px 0 0 rgba(0, 245, 255, 0.65),
          inset -1px 0 0 rgba(255, 42, 133, 0.65),
          inset 0 1px 0 rgba(255, 255, 255, 0.52) !important;
      }
      html.ag-lbg-enabled.ag-lbg-agent-live .ag-lbg-composer-card {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, rgba(255, 255, 255, 0.24)) !important;
        box-shadow:
          0 10px 32px rgba(0, 0, 0, 0.42),
          0 0 22px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent),
          inset 1px 0 0 color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, transparent),
          inset -1px 0 0 color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
      }
      html.ag-lbg-enabled.ag-lbg-agent-cool #ag-liquid-bg-fab.island-mode {
        border-color: rgba(255, 255, 255, 0.18) !important;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(12, 14, 24, 0.28) 100%),
          linear-gradient(135deg, rgba(14, 16, 26, 0.72), rgba(20, 14, 28, 0.70)) !important;
      }
      /* HM End-of-Level Status Stamp inside thought header on turn stop */
      .lbg-th-stamp {
        display: none;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 9.5px; font-weight: 900; font-style: italic; letter-spacing: 0.1em;
        padding: 1px 7px; border-radius: 5px;
        text-transform: uppercase;
        border: 1px solid rgba(52, 211, 153, 0.56);
        background: rgba(12, 22, 24, 0.72);
        color: #6ee7b7;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.22), inset 1px 0 0 rgba(0, 245, 255, 0.45);
      }
      .lbg-th-stamp.show {
        display: inline-flex; align-items: center;
      }
      .lbg-th-stamp.hit {
        animation: agLbgStampHit 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .lbg-th-stamp.err {
        border-color: rgba(255, 42, 85, 0.72);
        background: rgba(38, 10, 18, 0.78);
        color: #ff6b8b;
        box-shadow: 0 0 12px rgba(255, 42, 85, 0.32);
      }
      .lbg-th-rank {
        display: inline-block; margin-left: 5px; padding: 0 4px; border-radius: 2px;
        font-weight: 900; font-style: italic; letter-spacing: 0.04em;
        background: rgba(255, 255, 255, 0.12);
      }
      .lbg-th-rank.rank-s { color: #ffe066; text-shadow: 0 0 10px rgba(255, 224, 102, 0.85); background: rgba(255, 190, 11, 0.24); }
      .lbg-th-rank.rank-ap { color: #ff66b2; text-shadow: 0 0 10px rgba(255, 42, 133, 0.85); background: rgba(255, 42, 133, 0.22); }
      .lbg-th-rank.rank-a { color: #7ef9ff; text-shadow: 0 0 8px rgba(0, 245, 255, 0.8); background: rgba(0, 245, 255, 0.18); }
      .lbg-th-rank.rank-b { color: #d8b4fe; text-shadow: 0 0 8px rgba(192, 132, 252, 0.75); background: rgba(168, 85, 247, 0.20); }

      /* === v3.5.0 HOTLINE MIAMI AUTHENTIC FX (Palms Parallax, VHS OSD + Tracking, Floating Score Popups) === */
      #ag-lbg-palms {
        display: none;
        position: absolute; inset: 0; pointer-events: none; overflow: hidden;
        opacity: 0;
        transform: translate3d(var(--lbg-px, 0px), var(--lbg-py, 0px), 0) scale(1.04);
      }
      html.ag-lbg-enabled.ag-lbg-palms #ag-lbg-palms {
        display: block;
        opacity: 0.28;
        will-change: transform;
      }
      #ag-lbg-palms svg {
        position: absolute; bottom: -8px; left: 0; width: 100%; height: 42%;
        object-fit: cover; filter: drop-shadow(0 0 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent));
      }
      .ag-lbg-score-pop {
        position: fixed; z-index: 2147482930; pointer-events: none;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 15px; font-weight: 900; font-style: italic; letter-spacing: 0.08em;
        color: #ffe066;
        text-shadow: -1.5px -1px 0 rgba(0, 245, 255, 0.78), 2px 2px 0 rgba(255, 42, 133, 0.9), 0 0 14px rgba(255, 190, 11, 0.7);
        white-space: nowrap;
        will-change: transform, opacity;
        animation: agLbgScorePopFly 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .ag-lbg-score-pop.tone-cyan {
        color: #7ef9ff;
        text-shadow: -1px -1px 0 rgba(255, 42, 133, 0.72), 2px 2px 0 rgba(99, 102, 241, 0.85), 0 0 12px rgba(0, 245, 255, 0.65);
      }
      .ag-lbg-score-pop.tone-pink {
        color: #ff66b2;
        text-shadow: -1.5px -1px 0 rgba(255, 224, 102, 0.78), 2px 2px 0 rgba(168, 85, 247, 0.85), 0 0 14px rgba(255, 42, 133, 0.7);
      }
      @keyframes agLbgScorePopFly {
        0%   { opacity: 0; transform: translate3d(-50%, 4px, 0) scale(0.72) rotate(-7deg); }
        22%  { opacity: 1; transform: translate3d(-50%, -14px, 0) scale(1.12) rotate(3deg); }
        100% { opacity: 0; transform: translate3d(-50%, -44px, 0) scale(0.92) rotate(-4deg); }
      }
      @keyframes agLbgStampHit {
        0% { opacity: 0; transform: scale(1.38) skewX(-10deg); }
        65% { opacity: 1; transform: scale(0.95) skewX(-4deg); }
        100% { opacity: 1; transform: scale(1) skewX(0deg); }
      }
      /* Quick Mask Preset Strip inside Dynamic Island popover (Smooth Accordion) */
      .lbg-im-masks-wrap {
        margin-top: 9px; padding-top: 7px;
        border-top: 1px solid rgba(255, 255, 255, 0.10);
      }
      .lbg-im-masks-head {
        display: flex; align-items: center; justify-content: space-between; width: 100%;
        padding: 4px 6px; border-radius: 10px; border: 1px solid transparent;
        background: transparent; cursor: pointer;
        font-size: 9.5px; font-weight: 800; letter-spacing: 0.1em;
        color: rgba(214, 228, 255, 0.72);
        transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
      }
      .lbg-im-masks-head:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.14);
        color: #fff;
      }
      .lbg-im-masks-body {
        display: grid; grid-template-rows: 1fr; opacity: 1; margin-top: 6px;
        transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, margin-top 0.26s ease;
      }
      .lbg-im-masks-wrap.collapsed .lbg-im-masks-body {
        grid-template-rows: 0fr; opacity: 0; margin-top: 0; pointer-events: none;
      }
      .lbg-im-masks-inner { overflow: hidden; }
      .lbg-im-masks-left { display: inline-flex; align-items: center; gap: 6px; }
      .lbg-im-masks-left img { width: 15px; height: 15px; object-fit: contain; image-rendering: pixelated; filter: drop-shadow(0 1px 4px rgba(0,0,0,0.7)); }
      .lbg-im-masks-role {
        font-family: "Consolas", monospace; font-size: 9px; font-weight: 700;
        color: var(--hm-c2, #7ef9ff); letter-spacing: 0.03em;
        display: inline-flex; align-items: center; gap: 5px;
      }
      .lbg-im-masks-chev {
        display: inline-flex; align-items: center; justify-content: center;
        color: rgba(214, 228, 255, 0.78);
        transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), color 0.16s ease;
        transform: rotate(180deg);
      }
      .lbg-im-masks-wrap.collapsed .lbg-im-masks-chev { transform: rotate(0deg); }
      .lbg-im-masks-head:hover .lbg-im-masks-chev { color: #fff; }
      .lbg-im-masks {
        display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; padding: 1px 0 2px 0;
      }
      .lbg-im-mbtn {
        display: flex; flex-direction: column; align-items: center; gap: 2px;
        padding: 5px 2px 4px 2px; border-radius: 11px; cursor: pointer;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.11);
        color: rgba(232, 240, 255, 0.78);
        transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
      }
      .lbg-im-mbtn:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: var(--mc2, #00f5ff);
        transform: translateY(-1px);
      }
      .lbg-im-mbtn.active {
        background: linear-gradient(145deg, color-mix(in srgb, var(--mc1, #ff2a85) 28%, rgba(20,16,36,0.5)), color-mix(in srgb, var(--mc2, #00f5ff) 18%, rgba(16,18,34,0.5)));
        border-color: var(--mc1, #ff2a85);
        box-shadow: 0 0 12px color-mix(in srgb, var(--mc1, #ff2a85) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.28);
        color: #ffffff;
      }
      .lbg-im-mbtn img {
        width: 21px; height: 21px; object-fit: contain; image-rendering: pixelated;
        filter: drop-shadow(0 1px 4px rgba(0,0,0,0.85));
      }
      .lbg-im-mbtn span {
        font-size: 8.5px; font-weight: 800; letter-spacing: 0.02em; line-height: 1;
      }
      .hm-vhs-band {
        position: absolute;
        left: 0; right: 0; top: 0;
        height: 22%;
        background: linear-gradient(180deg, transparent, rgba(0, 245, 255, 0.18), rgba(255, 42, 133, 0.24), transparent);
        filter: blur(2px);
        transform: translate3d(0, -120%, 0);
      }
      #ag-lbg-hm-vhs.active .hm-vhs-band {
        animation: agLbgVhsTrack 0.44s linear infinite;
      }
      .hm-vhs-stamp {
        position: absolute;
        top: 56px;
        left: 290px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: "Consolas", "Courier New", monospace;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #ffffff;
        text-shadow: -2px 0 0 rgba(0, 245, 255, 0.9), 2px 0 0 rgba(255, 42, 133, 0.9), 0 0 12px rgba(0, 0, 0, 0.9);
      }
      .hm-vhs-rec { color: #ff3b5c; }
      @keyframes agLbgVhsFlash {
        0% { opacity: 0; }
        15% { opacity: 1; }
        78% { opacity: 0.92; }
        100% { opacity: 0; }
      }
      @keyframes agLbgVhsTrack {
        0% { transform: translate3d(0, -120%, 0); }
        100% { transform: translate3d(0, 520%, 0); }
      }

      /* STAGE CLEAR Compact Corner Glass Chip (backdrop-filter ONLY when active -> 0 idle GPU!) */
      #ag-lbg-hm-stage {
        position: fixed;
        top: 46px;
        right: 20px;
        z-index: 2147482760;
        pointer-events: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 13px;
        border-radius: 999px;
        background: linear-gradient(135deg, rgba(16, 20, 40, 0.68), rgba(34, 14, 52, 0.72));
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, rgba(255, 255, 255, 0.25));
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.48), 0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        opacity: 0;
        transform: translate3d(26px, 0, 0) scale(0.94);
      }
      #ag-lbg-hm-stage.active {
        backdrop-filter: blur(18px) saturate(1.9);
        -webkit-backdrop-filter: blur(18px) saturate(1.9);
        animation: agLbgStageClear 2.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .hm-stage-dot {
        width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
        background: #00f5ff;
        box-shadow: 0 0 10px #00f5ff, 0 0 16px #ff2a85;
      }
      .hm-stage-main {
        font-family: "Consolas", system-ui, sans-serif;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.12em;
        color: #ffffff;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.65), 1px 1px 0 rgba(255, 42, 133, 0.75);
      }
      #ag-lbg-hm-stage .hm-go-arrow {
        height: 15px; width: auto; image-rendering: pixelated;
        filter: drop-shadow(0 0 6px rgba(255, 42, 133, 0.7));
      }
      .hm-stage-sub {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 99px;
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.42), rgba(0, 224, 255, 0.36));
        border: 1px solid rgba(255, 255, 255, 0.25);
        font-family: "Consolas", system-ui, sans-serif;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #f8fbff;
      }
      @keyframes agLbgStageClear {
        0% { opacity: 0; transform: translate3d(28px, 0, 0) scale(0.92); }
        14% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        84% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        100% { opacity: 0; transform: translate3d(18px, 0, 0) scale(0.96); }
      }

      /* Optional Retro CRT Scanlines */
      #ag-lbg-hm-scanlines {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 2147482600;
        pointer-events: none;
        opacity: 0;
        background: repeating-linear-gradient(
          0deg,
          rgba(0, 0, 0, 0.18) 0px,
          rgba(0, 0, 0, 0.18) 1px,
          transparent 1px,
          transparent 3px
        );
      }
      html.ag-lbg-enabled.ag-lbg-scanlines #ag-lbg-hm-scanlines {
        display: block;
        opacity: 0.65;
      }

      /* Floating Studio Trigger Pill */
      /* Alive Draggable Mascot Bubble — true translucent Liquid Glass capsule + live status + quick-actions on hover */
      #ag-liquid-bg-fab {
        position: fixed; right: 22px; bottom: 20px; z-index: 2147482900;
        height: 46px; min-width: 46px; padding: 5px 12px 5px 6px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 48%, rgba(0, 0, 0, 0.10) 100%),
          linear-gradient(135deg, rgba(14, 18, 32, 0.52), rgba(28, 12, 40, 0.48));
        backdrop-filter: blur(12px) saturate(1.6); -webkit-backdrop-filter: blur(12px) saturate(1.6);
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.44),
          0 0 calc(16px + var(--lbg-bass, 0) * 26px) color-mix(in srgb, var(--hm-c1, #ff2a85) 28%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.38),
          inset 0 -1px 0 rgba(255, 255, 255, 0.08);
        cursor: grab; display: inline-flex; align-items: center; gap: 9px;
        color: #f8fbff; opacity: 0.96; overflow: visible;
        transform: scale(calc(1 + var(--lbg-bpm-boost, 0) * 0.07 + var(--lbg-bass, 0) * 0.08));
        translate: var(--lbg-dodge-x, 0px) var(--lbg-dodge-y, 0px);
        transition: box-shadow 0.25s ease, border-color 0.25s ease, opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), padding 0.22s ease, translate 0.72s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease;
        user-select: none; -webkit-app-region: no-drag;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
      }
      #ag-liquid-bg-fab .hm-fab-wave,
      #ag-liquid-bg-fab .hm-fab-status-orb { display: none; }
      #ag-liquid-bg-fab.compact { padding: 5px; width: 46px; justify-content: center; gap: 0; }
      #ag-liquid-bg-fab.dragging { cursor: grabbing; transition: none; translate: 0px 0px !important; opacity: 1 !important; box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65), 0 0 28px color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, transparent); }
      #ag-liquid-bg-fab.lbg-dodge-ghost:not(:hover):not(.dragging),
      #ag-lbg-mini-player.lbg-dodge-ghost:not(:hover):not(.dragging),
      #ag-lbg-answering.lbg-dodge-ghost:not(:hover) {
        opacity: 0.22 !important;
        filter: saturate(0.75);
      }
      #ag-liquid-bg-fab::before {
        content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1.3px;
        background: linear-gradient(135deg, var(--hm-c2, #00f5ff), rgba(255, 255, 255, 0.32), var(--hm-c1, #ff2a85));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor; mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); mask-composite: exclude;
        pointer-events: none; opacity: 0.88;
      }
      #ag-liquid-bg-fab:hover {
        opacity: 1;
        box-shadow:
          0 12px 34px rgba(0, 0, 0, 0.56),
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.45);
      }
      #ag-liquid-bg-fab .hm-fab-avatar {
        width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; position: relative;
        background: radial-gradient(circle at 35% 28%, color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.1)), rgba(10, 12, 22, 0.62));
        border: 1px solid rgba(255, 255, 255, 0.24); flex-shrink: 0;
        box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.25);
      }
      #ag-liquid-bg-fab .hm-fab-dot {
        position: absolute; right: -1px; bottom: -1px; width: 9px; height: 9px; border-radius: 50%;
        background: #34d399; border: 1.5px solid rgba(10, 14, 24, 0.92);
        box-shadow: 0 0 8px #34d399;
      }
      #ag-liquid-bg-fab .hm-fab-dot.busy { background: #ff2a85; box-shadow: 0 0 10px #ff2a85; animation: agLbgPulseDot 1.1s ease-in-out infinite; }
      #ag-liquid-bg-fab .hm-fab-dot.focus { background: #38bdf8; box-shadow: 0 0 8px #38bdf8; }
      #ag-liquid-bg-fab .hm-fab-meta { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.18; text-align: left; max-width: 126px; }
      #ag-liquid-bg-fab.compact .hm-fab-meta { display: none; }
      #ag-liquid-bg-fab .hm-fab-user { font-size: 11.5px; font-weight: 700; color: #ffffff; letter-spacing: 0.01em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 124px; }
      #ag-liquid-bg-fab .hm-fab-sub {
        font-size: 9.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
        background: linear-gradient(90deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
        -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
      }
      #ag-liquid-bg-fab .hm-fab-quick {
        display: inline-flex; align-items: center; gap: 3px;
        max-width: 0; opacity: 0; overflow: hidden; margin-left: 0;
        transition: max-width 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, margin-left 0.22s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-quick { max-width: 90px; opacity: 1; margin-left: 2px; }
      #ag-liquid-bg-fab.compact .hm-fab-quick { display: none; }
      .hm-fab-qbtn {
        width: 24px; height: 24px; border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(255, 255, 255, 0.08);
        color: #eef4ff; display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; padding: 0; transition: background-color 0.15s ease, transform 0.12s ease, border-color 0.15s ease;
      }
      .hm-fab-qbtn:hover { background: rgba(255, 255, 255, 0.22); border-color: var(--hm-c2, #00f5ff); color: #fff; }
      .hm-fab-qbtn:active { transform: scale(0.9); }
      .hm-fab-qbtn.on { background: color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent); border-color: var(--hm-c1, #ff2a85); color: #fff; }

      /* Minimalist Borderless Shimmering Liquid Glass 5h / Weekly Strip tucked seamlessly under Gemini Model */
      #ag-lbg-inline-quota {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: 8px;
        margin-top: 1px;
        padding: 0 2px;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.04em;
        user-select: none;
        cursor: pointer;
        flex-shrink: 0;
        opacity: 0.90;
        transition: opacity 0.18s ease, transform 0.16s ease;
      }
      #ag-lbg-inline-quota:hover {
        opacity: 1;
        transform: translateY(-0.5px);
      }
      #ag-lbg-inline-quota * { box-sizing: border-box; }
      .lbg-iq-slot {
        display: inline-flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        white-space: nowrap;
      }
      .lbg-iq-row {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .lbg-iq-bar {
        width: 34px;
        height: 2.5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.14);
        overflow: hidden;
      }
      .lbg-iq-bar > i {
        display: block;
        height: 100%;
        border-radius: inherit;
        transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-iq-bar.ok > i { background: linear-gradient(90deg, #38bdf8, #a5f3fc); box-shadow: 0 0 6px rgba(56, 189, 248, 0.65); }
      .lbg-iq-bar.mid > i { background: linear-gradient(90deg, #fbbf24, #fde68a); box-shadow: 0 0 6px rgba(251, 191, 36, 0.65); }
      .lbg-iq-bar.low > i { background: linear-gradient(90deg, #ff2a85, #fda4af); box-shadow: 0 0 6px rgba(255, 42, 133, 0.72); }
      .lbg-iq-lbl {
        font-size: 10px;
        font-weight: 600;
        color: rgba(210, 224, 248, 0.56);
        letter-spacing: 0.05em;
      }
      .lbg-iq-val {
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: agLbgSoftGlow 3.6s ease-in-out infinite;
        text-shadow: none !important;
      }
      .lbg-iq-val.ok {
        background-image: linear-gradient(95deg, #a5f3fc 0%, #38bdf8 35%, #c084fc 70%, #a5f3fc 100%);
      }
      .lbg-iq-val.mid {
        background-image: linear-gradient(95deg, #fde68a 0%, #fbbf24 40%, #f472b6 75%, #fde68a 100%);
      }
      .lbg-iq-val.low {
        background-image: linear-gradient(95deg, #fda4af 0%, #ff2a85 45%, #c084fc 80%, #fda4af 100%);
      }
      .lbg-iq-rst {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: rgba(214, 228, 255, 0.58);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .lbg-iq-dot {
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.28);
      }

      /* Integrated Liquid Glass Miami skin over Effort Slider (only when enabled) */
      html.ag-lbg-enabled .ces-section {
        border-radius: 12px !important;
        background: linear-gradient(135deg, rgba(16, 20, 36, 0.54), rgba(26, 14, 40, 0.52)) !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
      }
      #ag-liquid-bg-fab.anim-spin .hm-fab-mask { animation: agLbgFabSpin 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
      #ag-liquid-bg-fab.anim-glitch .hm-fab-mask { animation: agLbgFabGlitch 0.42s steps(3); }
      #ag-liquid-bg-fab.anim-pop { animation: agLbgFabPop 0.48s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes agLbgFabSpin { 0% { transform: rotate(0deg) scale(1); } 50% { transform: rotate(190deg) scale(1.22); } 100% { transform: rotate(360deg) scale(1); } }
      @keyframes agLbgFabGlitch {
        0%, 100% { transform: translate(0, 0); filter: drop-shadow(-1px 0 0 #00f5ff) drop-shadow(1px 0 0 #ff2a85); }
        33% { transform: translate(-2px, 1px) skewX(8deg); filter: drop-shadow(-3px 0 0 #00f5ff) drop-shadow(3px 0 0 #ff2a85); }
        66% { transform: translate(2px, -1px) skewX(-6deg); filter: drop-shadow(2px 0 0 #ffe600) drop-shadow(-2px 0 0 #ff2a85); }
      }
      @keyframes agLbgFabPop { 0% { transform: scale(1); } 40% { transform: scale(1.16) translateY(-4px); } 100% { transform: scale(1); } }

      #ag-lbg-fab-whisper {
        position: fixed; z-index: 2147482910; pointer-events: none;
        padding: 6px 11px; border-radius: 12px;
        background: linear-gradient(135deg, rgba(14, 18, 32, 0.90), rgba(28, 14, 42, 0.90));
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, rgba(255, 255, 255, 0.22));
        color: #f8fbff;
        font-family: "Consolas", -apple-system, sans-serif; font-size: 10.5px; font-weight: 700; letter-spacing: 0.05em;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.5), 0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
        opacity: 0; transform: translateY(8px) scale(0.94); transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        white-space: nowrap;
      }
      #ag-lbg-fab-whisper.show { opacity: 1; transform: translateY(0) scale(1); backdrop-filter: blur(10px); }

      /* Floating Draggable Spotify-Style Glass Mini-Player (backdrop-filter ONLY when visible!) */
      #ag-lbg-mini-player {
        position: fixed; left: 268px; bottom: 20px; z-index: 2147482890;
        width: 224px; border-radius: 18px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: linear-gradient(135deg, rgba(13, 17, 30, 0.84), rgba(24, 14, 38, 0.82));
        box-shadow:
          0 12px 34px rgba(0, 0, 0, 0.52),
          0 0 calc(10px + var(--lbg-bass, 0) * 24px) color-mix(in srgb, var(--hm-c1, #ff2a85) 26%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.24);
        color: #f8fbff; padding: 7px 10px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        opacity: 0; pointer-events: none; transform: translateY(14px) scale(0.94);
        translate: var(--lbg-dodge-x, 0px) var(--lbg-dodge-y, 0px);
        transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), translate 0.72s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, filter 0.4s ease;
        user-select: none; -webkit-app-region: no-drag; cursor: grab; box-sizing: border-box;
      }
      #ag-lbg-mini-player.visible { opacity: 1; pointer-events: auto; transform: translateY(0) scale(1); backdrop-filter: blur(14px) saturate(1.6); -webkit-backdrop-filter: blur(14px) saturate(1.6); }
      #ag-lbg-mini-player.dragging { cursor: grabbing; transition: none; translate: 0px 0px !important; opacity: 1 !important; }
      #ag-lbg-mini-player:hover, #ag-lbg-mini-player.expanded { width: 320px; padding: 10px 12px; }
      #ag-lbg-mini-player * { box-sizing: border-box; text-shadow: none !important; }
      .lbg-mp-top { display: flex; align-items: center; gap: 9px; }
      .lbg-mp-disc {
        width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; position: relative;
        background: radial-gradient(circle at 50% 50%, #1a1f36 0%, #0b0e18 60%, #ff2a85 100%);
        border: 1.5px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 60%, rgba(255, 255, 255, 0.3));
        display: flex; align-items: center; justify-content: center; overflow: hidden;
        box-shadow: 0 0 calc(8px + var(--lbg-bass, 0) * 16px) color-mix(in srgb, var(--hm-c1, #ff2a85) 45%, transparent);
      }
      .lbg-mp-disc.spinning { animation: agLbgSpin 8s linear infinite; }
      .lbg-mp-disc img { width: 22px; height: 22px; object-fit: contain; image-rendering: pixelated; }
      .lbg-mp-info { flex: 1; min-width: 0; }
      .lbg-mp-title { font-size: 11.5px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .lbg-mp-sub { font-size: 9.5px; color: rgba(216, 228, 255, 0.65); display: flex; align-items: center; gap: 6px; margin-top: 1px; }
      .lbg-mp-eq { display: flex; align-items: flex-end; gap: 2px; height: 14px; flex-shrink: 0; }
      .lbg-eq-bar {
        width: 2.5px; height: 14px; border-radius: 99px; transform-origin: bottom center; transform: scaleY(0.2);
        background: linear-gradient(180deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
        transition: transform 0.06s linear;
      }
      .lbg-mp-extra {
        max-height: 0; opacity: 0; overflow: hidden;
        transition: max-height 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, margin-top 0.24s ease;
      }
      #ag-lbg-mini-player:hover .lbg-mp-extra, #ag-lbg-mini-player.expanded .lbg-mp-extra { max-height: 98px; opacity: 1; margin-top: 9px; }

      /* === HOTLINE MIAMI DYNAMIC NEON SEEK / PROGRESS SLIDER (Mini-Player + Studio OST Deck) === */
      .lbg-hm-seek {
        position: relative; width: 100%; height: 18px; display: flex; align-items: center;
        cursor: pointer; user-select: none; touch-action: none;
      }
      .lbg-hm-seek-rail {
        position: relative; width: 100%; height: 6px; border-radius: 999px;
        background:
          repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0px, rgba(255, 255, 255, 0.09) 1px, transparent 1px, transparent 10px),
          rgba(8, 12, 24, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);
        overflow: visible;
        transition: height 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.18s ease;
      }
      .lbg-hm-seek:hover .lbg-hm-seek-rail,
      .lbg-hm-seek.scrubbing .lbg-hm-seek-rail {
        height: 8px;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 255, 255, 0.24));
      }
      .lbg-hm-seek-fill {
        position: absolute; left: 0; top: -1px; bottom: -1px; width: 0%; border-radius: 999px;
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 42%, #00f5ff 82%, #ffe600 100%);
        box-shadow:
          0 0 calc(8px + var(--lbg-bass, 0) * 14px) rgba(255, 42, 133, 0.55),
          0 0 calc(10px + var(--lbg-bass, 0) * 16px) rgba(0, 245, 255, 0.42);
        pointer-events: none;
      }
      .lbg-hm-seek-thumb {
        position: absolute; top: 50%; left: 0%;
        width: 13px; height: 13px; border-radius: 50%;
        transform: translate(-50%, -50%) scale(calc(0.92 + var(--lbg-bass, 0) * 0.28));
        background: radial-gradient(circle at 35% 30%, #ffffff 0%, #7ef9ff 48%, #ff2a85 100%);
        border: 1.5px solid #ffffff;
        box-shadow: 0 0 12px #00f5ff, 0 0 18px rgba(255, 42, 133, 0.72);
        pointer-events: none;
        transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.15s ease;
      }
      .lbg-hm-seek:hover .lbg-hm-seek-thumb,
      .lbg-hm-seek.scrubbing .lbg-hm-seek-thumb {
        transform: translate(-50%, -50%) scale(1.3);
        box-shadow: 0 0 16px #ffffff, 0 0 22px #ff2a85;
      }
      .lbg-mp-times { display: flex; justify-content: space-between; font-size: 9.5px; color: rgba(220, 232, 255, 0.66); margin: 1px 0 6px; font-variant-numeric: tabular-nums; font-weight: 600; letter-spacing: 0.04em; }
      .lbg-mp-ctrls { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
      .lbg-mp-btn {
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.10), rgba(255, 255, 255, 0.03));
        color: #eef4ff; border-radius: 9px; height: 26px; padding: 0 8px;
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        font-size: 10.5px; font-weight: 600; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
        transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.16s ease;
      }
      .lbg-mp-btn:hover { background: rgba(255, 255, 255, 0.18); border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 52%, rgba(255, 255, 255, 0.3)); transform: translateY(-1px); }
      .lbg-mp-btn:active { transform: scale(0.92); }
      .lbg-mp-btn.on { border-color: var(--hm-c2, #00f5ff); background: linear-gradient(135deg, rgba(0, 245, 255, 0.24), rgba(255, 42, 133, 0.20)); color: #fff; box-shadow: 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, transparent); }

      /* === NATIVE INLINE IN-CHAT THOUGHTS (Zero separate box/card — flows natively right inside the chat!) === */
      #ag-lbg-chat-thoughts {
        position: relative;
        margin: 6px 0 10px 0;
        padding: 0 4px;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        overflow: visible;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        color: #f6fbff;
        animation: agLbgDialogueIn 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-chat-thoughts.vhs-out {
        animation: agLbgThoughtVhsOut 0.21s cubic-bezier(0.4, 0, 1, 1) forwards !important;
      }
      @keyframes agLbgThoughtVhsOut {
        0% { opacity: 1; transform: translate3d(0, 0, 0) skewX(0deg); }
        45% { opacity: 0.65; transform: translate3d(-10px, 0, 0) skewX(-6deg); filter: drop-shadow(-3px 0 0 #00f5ff) drop-shadow(3px 0 0 #ff2a85); }
        100% { opacity: 0; transform: translate3d(14px, -3px, 0) skewX(4deg); }
      }
      @keyframes agLbgDialogueIn {
        0% { opacity: 0; transform: translateY(4px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      #ag-lbg-chat-thoughts * { box-sizing: border-box; }
      .lbg-th-head {
        display: inline-flex; align-items: center; gap: 8px;
        padding: 2px 0 5px 0; cursor: pointer; user-select: none;
        opacity: 0.86; transition: opacity 0.16s ease;
      }
      .lbg-th-head:hover { opacity: 1; }
      .lbg-th-left { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
      .lbg-th-portrait {
        width: 28px; height: 28px; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center;
        background: transparent; border: none; box-shadow: none;
        cursor: pointer; will-change: transform;
      }
      .lbg-th-portrait img {
        width: 27px; height: 27px; object-fit: contain; image-rendering: pixelated;
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--hm-c1, #ff2a85) 68%, transparent)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.85));
        animation: agLbgMaskIdle 3.2s ease-in-out infinite;
        transform-origin: 50% 78%;
        will-change: transform;
        transition: filter 0.18s ease;
      }
      .lbg-th-portrait:hover img {
        filter: drop-shadow(0 0 9px #00f5ff) drop-shadow(0 0 11px rgba(255, 42, 133, 0.82));
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-portrait img {
        filter: drop-shadow(0 0 8px #ff2a85) drop-shadow(0 0 10px rgba(0, 245, 255, 0.55));
        animation: agLbgMaskTalk 0.72s cubic-bezier(0.35, 0.05, 0.25, 1) infinite;
      }
      .lbg-th-portrait.glitch img {
        animation: agLbgFabGlitch 0.38s steps(3) both !important;
      }
      .lbg-th-portrait.react-err img {
        animation: agLbgMaskShake 0.72s cubic-bezier(0.36, 0.07, 0.19, 0.97) both !important;
        filter: drop-shadow(0 0 10px #ff1e42) drop-shadow(0 0 14px rgba(255, 30, 66, 0.85)) !important;
      }
      .lbg-th-portrait.react-win img {
        animation: agLbgMaskWin 0.78s cubic-bezier(0.22, 1, 0.36, 1) both !important;
        filter: drop-shadow(0 0 10px #34d399) drop-shadow(0 0 14px rgba(0, 245, 255, 0.8)) !important;
      }
      @keyframes agLbgMaskShake {
        0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
        15% { transform: translate(-4px, -1px) rotate(-14deg) scale(1.16); }
        30% { transform: translate(4px, 1px) rotate(14deg) scale(1.16); }
        45% { transform: translate(-3px, -2px) rotate(-11deg) scale(1.12); }
        60% { transform: translate(3px, 1px) rotate(10deg) scale(1.1); }
        78% { transform: translate(-2px, 0) rotate(-5deg) scale(1.04); }
      }
      @keyframes agLbgMaskWin {
        0% { transform: translateY(0) rotate(0deg) scale(1); }
        30% { transform: translateY(-6px) rotate(-8deg) scale(1.2); }
        58% { transform: translateY(1px) rotate(6deg) scale(0.95); }
        78% { transform: translateY(-2px) rotate(-2deg) scale(1.06); }
        100% { transform: translateY(0) rotate(0deg) scale(1); }
      }
      .lbg-th-timer {
        display: inline-flex; align-items: center;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10.5px; font-weight: 900; font-style: italic; letter-spacing: 0.08em;
        color: #ffbe0b;
        padding: 1px 7px; border-radius: 3px;
        background: linear-gradient(120deg, rgba(255, 42, 133, 0.20), rgba(255, 190, 11, 0.10));
        border: none;
        border-left: 2px solid #ffbe0b;
        border-bottom: 1px solid rgba(255, 190, 11, 0.34);
        transform: skewX(-8deg);
        text-shadow: 0 0 8px rgba(255, 190, 11, 0.65), 1px 1px 0 rgba(255, 42, 133, 0.7);
        font-variant-numeric: tabular-nums;
      }
      .lbg-th-timer.done {
        color: #7ef9ff;
        background: linear-gradient(120deg, rgba(0, 245, 255, 0.12), transparent);
        border-left-color: #00f5ff;
        border-bottom-color: rgba(0, 245, 255, 0.28);
        text-shadow: 0 0 6px rgba(0, 245, 255, 0.45);
      }
      .lbg-th-timer:empty { display: none; }
      .lbg-th-phasebar {
        position: relative; width: min(320px, 92%); height: 0; border-radius: 999px;
        margin: 0; overflow: hidden;
        background: transparent; border: none; box-shadow: none;
        opacity: 0;
        transition: opacity 0.24s ease, height 0.24s ease, margin 0.24s ease;
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-phasebar {
        opacity: 1; height: 2px; margin: 2px 0 7px 2px;
        background: rgba(255, 255, 255, 0.08);
      }
      .lbg-th-phasebar > i {
        display: block; position: absolute; top: 0; bottom: 0; left: 0; width: 46%; border-radius: inherit;
        background: linear-gradient(90deg, transparent, #ff2a85 35%, #ffbe0b 65%, #00f5ff 90%, transparent);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.75);
        transform: translate3d(-110%, 0, 0);
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-phasebar > i {
        animation: agLbgPhaseSweep 1.25s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      .lbg-th-phasebar[data-phase="read"] > i {
        background: linear-gradient(90deg, transparent, #00f5ff 40%, #a5f3fc 75%, transparent);
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.8);
      }
      .lbg-th-phasebar[data-phase="edit"] > i,
      .lbg-th-phasebar[data-phase="write"] > i {
        background: linear-gradient(90deg, transparent, #ff2a85 35%, #ffbe0b 75%, transparent);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.8);
      }
      .lbg-th-phasebar[data-phase="cmd"] > i {
        background: linear-gradient(90deg, transparent, #c084fc 35%, #00f5ff 78%, transparent);
        box-shadow: 0 0 10px rgba(192, 132, 252, 0.8);
      }
      .lbg-th-phasebar.err > i {
        background: linear-gradient(90deg, transparent, #ff1e42 40%, #ff7a8a 75%, transparent) !important;
        box-shadow: 0 0 12px rgba(255, 30, 66, 0.95) !important;
      }
      @keyframes agLbgPhaseSweep {
        0% { transform: translate3d(-110%, 0, 0); }
        100% { transform: translate3d(230%, 0, 0); }
      }
      #ag-lbg-act-tip {
        position: fixed; z-index: 2147483120; pointer-events: none; max-width: 360px;
        padding: 7px 11px; border-radius: 12px;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 45%, rgba(8, 10, 20, 0.18) 100%),
          linear-gradient(145deg, rgba(16, 18, 36, 0.86), rgba(34, 14, 48, 0.88));
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 18px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.36);
        color: #f4f8ff; font-size: 11px; line-height: 1.38;
        opacity: 0; transform: translateY(4px) scale(0.97);
        transition: opacity 0.14s ease, transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-act-tip.open {
        opacity: 1; transform: translateY(0) scale(1);
        backdrop-filter: blur(20px) saturate(2);
        -webkit-backdrop-filter: blur(20px) saturate(2);
      }
      .lbg-at-head {
        font-size: 9.5px; font-weight: 850; letter-spacing: 0.08em; text-transform: uppercase;
        color: #7ef9ff; margin-bottom: 2px;
      }
      .lbg-at-body {
        font-family: "Consolas", "Cascadia Mono", monospace; font-size: 10.5px;
        color: rgba(242, 247, 255, 0.92); word-break: break-all;
      }
      .lbg-at-hint {
        margin-top: 4px; font-size: 9px; color: rgba(210, 224, 248, 0.52);
      }
      @keyframes agLbgMaskIdle {
        0%, 100% { transform: translateY(0) rotate(-3deg) scale(1); }
        50% { transform: translateY(-2px) rotate(3deg) scale(1.05); }
      }
      @keyframes agLbgMaskTalk {
        0%   { transform: translateY(0) rotate(-6deg) scale(1, 1); }
        25%  { transform: translateY(-3.5px) rotate(4deg) scale(1.09, 0.94); }
        50%  { transform: translateY(-1px) rotate(6deg) scale(0.97, 1.07); }
        75%  { transform: translateY(-3px) rotate(-4deg) scale(1.07, 0.96); }
        100% { transform: translateY(0) rotate(-6deg) scale(1, 1); }
      }
      .lbg-th-meta {
        display: inline-flex; align-items: center; gap: 6px;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase;
        color: rgba(214, 236, 255, 0.78);
        padding: 1px 7px; border-radius: 2px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 12%, rgba(12, 16, 28, 0.34)) 0%, transparent 100%);
        border: none;
        border-left: 2px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 72%, rgba(255, 255, 255, 0.25));
        transform: skewX(-8deg);
        text-shadow: 0 1px 5px rgba(0, 0, 0, 0.9);
        white-space: nowrap;
      }
      .lbg-th-meta:empty { display: none; }
      .lbg-th-meta-accent { color: #7ef9ff; font-weight: 900; text-shadow: 0 0 8px rgba(0, 245, 255, 0.45); }
      .lbg-th-meta-sep { color: var(--hm-c1, #ff2a85); opacity: 0.78; font-weight: 900; }
      /* Hotline Miami animated replacement for native grey "Working" status (React-safe: CSS-only, never mutates textContent!) */
      [data-ag-lbg-working="1"] {
        position: relative !important;
        display: inline-flex !important;
        align-items: center !important;
        font-size: 0 !important;
        line-height: 1 !important;
        color: transparent !important;
        min-height: 24px !important;
        padding: 2px 2px 7px 2px !important;
        margin: 2px 0 !important;
        overflow: visible !important;
      }
      [data-ag-lbg-working="1"]::before {
        content: attr(data-hm-label);
        display: inline-block;
        font-size: 13.5px;
        font-weight: 900;
        font-style: italic;
        letter-spacing: 0.11em;
        text-transform: uppercase;
        white-space: nowrap;
        background: linear-gradient(90deg, #ff2a85 0%, #ffbe0b 32%, #00f5ff 68%, #ff2a85 100%);
        background-size: 220% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(-1.5px -1px 0 rgba(0, 245, 255, 0.55)) drop-shadow(2px 2px 0 rgba(217, 70, 239, 0.65)) drop-shadow(0 0 10px rgba(255, 42, 133, 0.55));
        animation: agLbgWorkingFlow 2.1s linear infinite, agLbgWorkingSway 1.7s ease-in-out infinite;
        transform-origin: left center;
      }
      [data-ag-lbg-working="1"]::after {
        content: '';
        position: absolute;
        left: 0; right: 0; bottom: 0;
        height: 2.5px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, #ff2a85 28%, #00f5ff 68%, transparent 100%);
        background-size: 200% 100%;
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.7), 0 0 14px rgba(0, 245, 255, 0.45);
        animation: agLbgWorkingScan 1.35s ease-in-out infinite;
      }
      @keyframes agLbgWorkingFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 220% 50%; }
      }
      @keyframes agLbgWorkingSway {
        0%, 100% { transform: skewX(-6deg) translateY(0); }
        50% { transform: skewX(-2deg) translateY(-1.5px); }
      }
      @keyframes agLbgWorkingScan {
        0% { background-position: 0% 50%; opacity: 0.65; transform: scaleX(0.86); transform-origin: left; }
        50% { background-position: 100% 50%; opacity: 1; transform: scaleX(1.04); transform-origin: center; }
        100% { background-position: 200% 50%; opacity: 0.65; transform: scaleX(0.86); transform-origin: right; }
      }
      .lbg-th-idcol { display: inline-flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .lbg-th-callsign-row { display: inline-flex; align-items: center; gap: 6px; }
      .lbg-th-dot {
        width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        background: #34d399; box-shadow: 0 0 8px #34d399;
      }
      .lbg-th-dot.live {
        background: #ff2a85; box-shadow: 0 0 12px #ff2a85, 0 0 18px rgba(0, 245, 255, 0.5);
        animation: agLbgPulseDot 0.95s ease-in-out infinite;
      }
      .lbg-th-title {
        font-size: 12.5px; font-weight: 880; letter-spacing: 0.03em;
        white-space: normal; line-height: 1.3;
        color: #fff2ff;
        text-shadow:
          -0.8px -0.8px 0 rgba(0, 245, 255, 0.72),
          1px 1.5px 0 #d946ef,
          2px 3px 0 #3b0764;
      }
      @keyframes agLbgRainbowFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 220% 50%; }
      }
      #ag-lbg-chat-thoughts.rainbow-on .lbg-th-title {
        background: linear-gradient(90deg, #7ef9ff 0%, #ff6ec7 28%, #ffe066 56%, #c084fc 80%, #7ef9ff 100%);
        background-size: 220% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        text-shadow: none;
        filter: drop-shadow(0 1px 6px rgba(0, 245, 255, 0.35)) drop-shadow(1px 2px 0 rgba(48, 8, 72, 0.85));
      }
      #ag-lbg-chat-thoughts.rainbow-on.is-live .lbg-th-title {
        animation: agLbgRainbowFlow 4.8s linear infinite;
      }
      .lbg-th-status {
        font-size: 11px; font-weight: 600; letter-spacing: 0.02em;
        color: rgba(126, 249, 255, 0.78);
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.85);
      }
      .lbg-th-ctrls { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; margin-left: 2px; }
      .lbg-th-lang {
        border: none; background: transparent;
        color: rgba(126, 249, 255, 0.78); padding: 1px 4px; font-size: 10px; font-weight: 800; letter-spacing: 0.06em;
        cursor: pointer; text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
        transition: color 0.15s ease, transform 0.14s ease;
      }
      .lbg-th-lang:hover { color: #ffffff; transform: scale(1.1); }
      .lbg-th-chev {
        color: rgba(230, 240, 255, 0.62); font-size: 11px;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-chev { transform: rotate(-90deg); }
      .lbg-th-wrap {
        display: grid; grid-template-rows: 1fr;
        background: transparent !important; border: none !important; box-shadow: none !important;
        transition: grid-template-rows 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
        opacity: 1;
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-wrap { grid-template-rows: 0fr; opacity: 0; }
      .lbg-th-content {
        min-height: 0; overflow: hidden;
        background: transparent !important; border: none !important; box-shadow: none !important;
      }
      .lbg-th-body {
        overflow-y: auto; max-height: 220px; padding: 2px 18px 4px 0;
        background: transparent !important; border: none !important; box-shadow: none !important;
        scrollbar-gutter: stable;
        display: flex; flex-direction: column; gap: 7px;
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-body { padding: 0; overflow: hidden; }
      .lbg-th-body::-webkit-scrollbar { width: 4px; }
      .lbg-th-body::-webkit-scrollbar-track { background: transparent; }
      .lbg-th-body::-webkit-scrollbar-thumb { background: linear-gradient(180deg, rgba(126, 249, 255, 0.34), rgba(255, 42, 133, 0.34)); border-radius: 99px; }
      .lbg-th-actions {
        display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 7px 0; padding: 3px 14px 4px 2px;
      }
      .lbg-th-act {
        position: relative; cursor: pointer; overflow: hidden;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 4px 10px 4px 9px; border-radius: 10px;
        --act-c: #68f0ff;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.13) 0%, rgba(18, 16, 36, 0.52) 100%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.22);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11px; font-weight: 650; letter-spacing: 0.01em;
        color: rgba(246, 250, 255, 0.94);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
        animation: agLbgActIn 0.34s cubic-bezier(0.22, 1.24, 0.36, 1) backwards;
        transition: transform 0.18s cubic-bezier(0.22, 1.25, 0.36, 1), border-color 0.18s ease, box-shadow 0.18s ease, opacity 0.22s ease, background 0.22s ease;
      }
      .lbg-th-act::before {
        content: ""; position: absolute; left: 0; top: 4px; bottom: 4px; width: 2.5px; border-radius: 99px;
        background: var(--act-c); box-shadow: 0 0 8px var(--act-c);
      }
      .lbg-th-act::after {
        content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
        background: radial-gradient(120px circle at var(--ax, 50%) var(--ay, 50%), color-mix(in srgb, var(--act-c) 28%, transparent), transparent 70%);
        opacity: 0; transition: opacity 0.18s ease;
      }
      .lbg-th-act:hover::after { opacity: 1; }
      .lbg-th-act:hover {
        transform: translateY(-1.5px) scale(1.02);
        border-color: color-mix(in srgb, var(--act-c) 65%, rgba(255, 255, 255, 0.35));
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.32), 0 0 12px color-mix(in srgb, var(--act-c) 28%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-th-act:active { transform: scale(0.96); }
      .lbg-th-act.is-done-act {
        opacity: 0.74;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(16, 16, 32, 0.44) 100%);
      }
      .lbg-th-act.is-done-act:hover { opacity: 1; }
      .lbg-th-act.is-active-act {
        opacity: 1;
        padding: 4px 11px 4px 10px;
        border-color: color-mix(in srgb, var(--act-c) 78%, #ffffff);
        background: linear-gradient(135deg, color-mix(in srgb, var(--act-c) 24%, rgba(22, 18, 44, 0.66)), rgba(255, 42, 133, 0.16));
        box-shadow: 0 0 16px color-mix(in srgb, var(--act-c) 38%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.42);
        animation: agLbgActIn 0.34s cubic-bezier(0.22, 1.24, 0.36, 1) backwards, agLbgActPulse 1.8s ease-in-out infinite;
      }
      .lbg-th-act-shimmer {
        position: absolute; inset: 0; pointer-events: none; overflow: hidden; border-radius: inherit;
      }
      .lbg-th-act-shimmer::before {
        content: ""; position: absolute; top: 0; bottom: 0; width: 45%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
        animation: agLbgActSweep 1.65s ease-in-out infinite;
      }
      @keyframes agLbgActIn {
        0% { opacity: 0; transform: translateY(7px) scale(0.90); filter: blur(2px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgActPulse {
        0%, 100% { box-shadow: 0 0 12px color-mix(in srgb, var(--act-c) 32%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.38); }
        50% { box-shadow: 0 0 20px color-mix(in srgb, var(--act-c) 56%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.56); }
      }
      @keyframes agLbgActSweep {
        0% { transform: translateX(-140%) skewX(-18deg); }
        100% { transform: translateX(300%) skewX(-18deg); }
      }
      @keyframes agLbgActSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes agLbgRailDrop {
        0% { top: 4px; opacity: 0; }
        15% { opacity: 1; }
        85% { opacity: 1; }
        100% { top: calc(100% - 16px); opacity: 0; }
      }
      .lbg-th-act[data-kind="read"] { --act-c: #68f0ff; }
      .lbg-th-act[data-kind="edit"] { --act-c: #ff4fa0; }
      .lbg-th-act[data-kind="write"] { --act-c: #ffd86b; }
      .lbg-th-act[data-kind="cmd"] { --act-c: #46f5c0; }
      .lbg-th-act[data-kind="web"] { --act-c: #c084fc; }
      .lbg-th-act-ico {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        color: var(--act-c); filter: drop-shadow(0 0 5px color-mix(in srgb, var(--act-c) 65%, transparent));
      }
      .lbg-th-act-spin {
        width: 11px; height: 11px; border-radius: 50%; flex-shrink: 0;
        border: 1.8px solid color-mix(in srgb, var(--act-c) 26%, transparent);
        border-top-color: var(--act-c); border-right-color: #ffffff;
        animation: agLbgActSpin 0.75s linear infinite;
      }
      .lbg-th-act-check {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        color: #34d399; filter: drop-shadow(0 0 4px rgba(52, 211, 153, 0.55));
      }
      .lbg-th-act-verb { opacity: 0.72; font-weight: 550; }
      .lbg-th-act.is-active-act .lbg-th-act-verb { opacity: 0.96; color: #ffffff; }
      .lbg-th-act-tgt {
        font-family: "Consolas", monospace; font-size: 10.5px; font-weight: 700; color: #ffffff;
        max-width: 210px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-th-items {
        position: relative;
        display: flex; flex-direction: column; gap: 7px;
        padding-left: 14px;
      }
      .lbg-th-items::before {
        content: "";
        position: absolute; left: 3px; top: 6px; bottom: 6px; width: 2px; border-radius: 99px;
        background: linear-gradient(180deg, rgba(0, 245, 255, 0.80) 0%, rgba(168, 85, 247, 0.62) 52%, rgba(255, 42, 133, 0.80) 100%);
        box-shadow: 0 0 8px rgba(0, 245, 255, 0.36);
        pointer-events: none;
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-items::after {
        content: "";
        position: absolute; left: 1.5px; top: 4px; width: 5px; height: 14px; border-radius: 99px;
        background: linear-gradient(180deg, transparent, #ffffff 55%, #00f5ff 100%);
        box-shadow: 0 0 10px #00f5ff, 0 0 14px rgba(255, 42, 133, 0.7);
        animation: agLbgRailDrop 1.85s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        pointer-events: none;
      }
      .lbg-th-item {
        display: flex; align-items: baseline; gap: 8px;
        padding: 3px 8px 3px 6px; border-radius: 10px;
        border: 1px solid transparent;
        animation: agLbgDialogueLine 0.42s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        transition: opacity 0.25s ease, background 0.25s ease, border-color 0.25s ease;
      }
      .lbg-th-item.is-past { opacity: 0.72; }
      .lbg-th-item.is-past:hover { opacity: 1; }
      .lbg-th-item.is-latest {
        opacity: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.065) 0%, rgba(0, 245, 255, 0.03) 55%, transparent 100%);
        border-color: rgba(255, 255, 255, 0.08);
      }
      @keyframes agLbgDialogueLine {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .lbg-th-badge {
        flex-shrink: 0;
        font-family: "Consolas", monospace; font-size: 11px; font-weight: 850; letter-spacing: 0.04em;
        color: #ff66b2;
        text-shadow: 0 0 8px rgba(255, 42, 133, 0.65), 0 1px 4px rgba(0, 0, 0, 0.9);
      }
      .lbg-th-item.is-latest .lbg-th-badge {
        color: #7ef9ff;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.85), 0 1px 4px rgba(0, 0, 0, 0.9);
      }
      .lbg-th-text {
        flex: 1; min-width: 0;
        font-size: calc(var(--lbg-chat-font, 16px) * 0.95);
        font-weight: 600;
        line-height: 1.62;
        letter-spacing: 0.012em;
        color: rgba(242, 239, 255, 0.92);
        white-space: pre-wrap;
        word-break: break-word;
        text-shadow:
          0.8px 1.2px 0 rgba(48, 8, 72, 0.88),
          1.8px 2.6px 0 rgba(12, 4, 24, 0.84),
          0 0 10px rgba(0, 245, 255, 0.12);
      }
      #ag-lbg-chat-thoughts.rainbow-on.is-live .lbg-th-item.is-latest .lbg-th-text {
        background: linear-gradient(90deg, #f0ffff 0%, #ffd8f4 26%, #fff5cc 54%, #dcf2ff 80%, #f0ffff 100%);
        background-size: 240% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        text-shadow: none;
        filter: drop-shadow(0.8px 1.4px 0 rgba(22, 6, 38, 0.92));
        animation: agLbgRainbowFlow 6.5s linear infinite;
      }
      /* Selective inline keyword highlights (underline ONLY key words, never the whole line!) */
      .lbg-th-w {
        position: relative; display: inline; font-weight: 780;
        padding: 0 2px; border-radius: 4px;
        -webkit-text-fill-color: initial;
      }
      .lbg-th-w.file {
        color: #86f9ff;
        font-family: "Consolas", monospace; font-size: 0.91em;
        padding: 0 4px;
        background: rgba(0, 245, 255, 0.10);
        border-bottom: 1.5px solid rgba(0, 245, 255, 0.82);
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.45);
      }
      .lbg-th-w.err {
        color: #ff9cb8;
        background: rgba(255, 42, 133, 0.12);
        border-bottom: 1.5px solid rgba(255, 42, 133, 0.88);
        text-shadow: 0 0 10px rgba(255, 42, 133, 0.52);
      }
      .lbg-th-w.ok {
        color: #7ef7c6;
        background: rgba(52, 211, 153, 0.11);
        border-bottom: 1.5px solid rgba(52, 211, 153, 0.85);
        text-shadow: 0 0 10px rgba(52, 211, 153, 0.48);
      }
      .lbg-th-w.num {
        color: #ffe680;
        background: rgba(255, 196, 46, 0.10);
        border-bottom: 1.5px solid rgba(255, 206, 84, 0.85);
        text-shadow: 0 0 9px rgba(255, 196, 46, 0.45);
      }
      #ag-lbg-chat-thoughts.rainbow-on .lbg-th-w.file,
      #ag-lbg-chat-thoughts.rainbow-on .lbg-th-w.num {
        border-bottom-color: transparent;
        background-image:
          linear-gradient(180deg, transparent calc(100% - 2px), transparent calc(100% - 2px)),
          linear-gradient(90deg, #00f5ff, #ff2a85, #ffbe0b, #c084fc, #00f5ff);
        background-size: 100% 100%, 220% 2px;
        background-position: 0 0, 0% 100%;
        background-repeat: no-repeat;
      }
      #ag-lbg-chat-thoughts.rainbow-on.is-live:not(.collapsed) .lbg-th-w.file,
      #ag-lbg-chat-thoughts.rainbow-on.is-live:not(.collapsed) .lbg-th-w.num {
        animation: agLbgRainbowFlow 3.6s linear infinite;
      }
      #ag-lbg-chat-thoughts.collapsed * {
        animation-play-state: paused !important;
      }
      .lbg-th-code {
        color: #7ef9ff;
        font-family: "Consolas", monospace;
        font-size: 0.90em;
        font-weight: 700;
        padding: 0 4px;
        border-radius: 5px;
        background: rgba(0, 245, 255, 0.10);
        border-bottom: 1.5px solid rgba(0, 245, 255, 0.78);
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.40);
      }
      .lbg-th-cursor {
        display: inline-block; width: 7px; height: 1.02em; vertical-align: -0.14em; margin-left: 4px;
        border-radius: 2px;
        background: linear-gradient(180deg, #7ef9ff, #ff2a85);
        box-shadow: 0 0 10px #00f5ff, 0 0 14px #ff2a85;
        animation: agLbgCursorBlink 0.78s steps(2) infinite;
      }
      @keyframes agLbgCursorBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.08; } }

      /* Living Chaos Engine autonomous FX: neon VHS scan-beam + rising glass embers + Hawaii edge surge */
      #ag-lbg-scan-beam {
        position: fixed; left: 0; right: 0; top: -6px; height: 3px; z-index: 0; pointer-events: none;
        background: linear-gradient(90deg, transparent 5%, rgba(0, 245, 255, 0.55) 30%, rgba(255, 42, 133, 0.65) 55%, rgba(255, 230, 0, 0.45) 80%, transparent 95%);
        box-shadow: 0 0 18px rgba(0, 245, 255, 0.45), 0 0 28px rgba(255, 42, 133, 0.35);
        opacity: 0;
        will-change: transform, opacity;
      }
      #ag-lbg-scan-beam.sweep {
        animation: agLbgScanSweep 1.65s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
      }
      @keyframes agLbgScanSweep {
        0% { transform: translateY(0); opacity: 0; }
        12% { opacity: 0.72; }
        88% { opacity: 0.55; }
        100% { transform: translateY(104vh); opacity: 0; }
      }
      .ag-lbg-ember {
        position: fixed; bottom: -10px; border-radius: 50%; pointer-events: none; z-index: 0;
        will-change: transform, opacity;
        animation: agLbgEmberRise var(--dur, 4.2s) cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
      }
      @keyframes agLbgEmberRise {
        0% { transform: translate3d(0, 0, 0) scale(0.5); opacity: 0; }
        18% { opacity: 0.85; }
        85% { opacity: 0.65; }
        100% { transform: translate3d(var(--drift, 24px), -48vh, 0) scale(1.15); opacity: 0; }
      }
      .lbg-hw-edge.surge {
        opacity: 1 !important;
        filter: saturate(1.45) brightness(1.22);
        transition: filter 1.2s ease, opacity 1.2s ease;
      }

      /* True Dynamic Liquid Glass Miami Studio Drawer (translucent glass + cursor specular light + crisp fonts!) */
      #ag-liquid-bg-studio {
        position: fixed; right: 22px; bottom: 72px; z-index: 2147483000;
        width: 386px; max-height: calc(100vh - 96px); overflow-y: auto;
        border-radius: 22px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background:
          radial-gradient(240px circle at var(--lbg-mx, 50%) var(--lbg-my, 18%), color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, rgba(255, 255, 255, 0.12)) 0%, transparent 72%),
          linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.03) 26%, rgba(8, 10, 22, 0.12) 100%),
          linear-gradient(148deg, rgba(14, 18, 34, 0.52) 0%, rgba(26, 12, 42, 0.48) 54%, rgba(10, 24, 38, 0.52) 100%);
        box-shadow:
          0 28px 72px rgba(0, 0, 0, 0.56),
          0 0 32px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.40),
          inset 0 -1px 0 rgba(255, 255, 255, 0.10);
        color: #f6f9ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 12.5px !important; padding: 14px; display: none; box-sizing: border-box;
        contain: layout style paint;
        transition: border-color 0.22s ease, box-shadow 0.22s ease;
      }
      #ag-liquid-bg-studio:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, rgba(255, 255, 255, 0.32));
      }
      #ag-liquid-bg-studio.open {
        display: block;
        backdrop-filter: blur(16px) saturate(1.75); -webkit-backdrop-filter: blur(16px) saturate(1.75);
        animation: agLbgDrawerIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-liquid-bg-studio.dragging {
        cursor: grabbing !important;
        box-shadow: 0 32px 80px rgba(0, 0, 0, 0.72), 0 0 36px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent);
      }
      @keyframes agLbgDrawerIn {
        0% { opacity: 0; transform: translateY(14px) scale(0.95); }
        70% { opacity: 1; transform: translateY(-2px) scale(1.008); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agLbgTabReveal {
        0% { opacity: 0; transform: translateY(8px) scale(0.985); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agLbgStaggerIn {
        0% { opacity: 0; transform: translateY(7px) scale(0.93); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agLbgRipplePop {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0.65; }
        100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
      }
      .lbg-tab-body {
        animation: agLbgTabReveal 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-ripple {
        position: absolute; border-radius: 50%; pointer-events: none; width: 42px; height: 42px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.55) 0%, color-mix(in srgb, var(--hm-c2, #00f5ff) 45%, transparent) 55%, transparent 75%);
        animation: agLbgRipplePop 0.44s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        z-index: 4;
      }
      #ag-liquid-bg-studio * { box-sizing: border-box; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.65) !important; }
      #ag-liquid-bg-studio::-webkit-scrollbar { width: 5px; }
      #ag-liquid-bg-studio::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, transparent), color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent));
        border-radius: 99px;
      }
      .lbg-head {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 10px; padding-bottom: 8px; gap: 6px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        cursor: grab; user-select: none;
      }
      .lbg-head:active { cursor: grabbing; }
      .lbg-title {
        display: inline-flex; align-items: center; gap: 6px;
        font-size: 13px; font-weight: 850; letter-spacing: 0.07em; text-transform: uppercase; white-space: nowrap;
        background: linear-gradient(90deg, #ffffff, #7ef9ff, #ff66b2);
        -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        text-shadow: none !important;
      }
      .lbg-drag-dots {
        display: inline-flex; flex-direction: column; gap: 2px; opacity: 0.55;
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      .lbg-head:hover .lbg-drag-dots { opacity: 1; transform: scale(1.1); }
      .lbg-drag-dots i { display: block; width: 3px; height: 3px; border-radius: 50%; background: #7ef9ff; }
      .lbg-tabs {
        display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px;
        background: rgba(8, 12, 24, 0.34); border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
        padding: 3px; border-radius: 13px; margin-bottom: 11px;
      }
      .lbg-tabs button {
        position: relative; overflow: hidden;
        border: none; background: transparent; color: rgba(236, 242, 255, 0.78);
        padding: 6px 2px; border-radius: 9px; font-size: 10.5px; font-weight: 700; cursor: pointer;
        transition: background-color 0.18s ease, color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
      }
      .lbg-tabs button:hover { color: #fff; background: rgba(255, 255, 255, 0.12); transform: translateY(-1px); }
      .lbg-tabs button:active { transform: scale(0.92); }
      .lbg-tabs button.active {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.44), rgba(0, 224, 255, 0.40));
        color: #fff;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 3px 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 32%, transparent);
        transform: translateY(0) scale(1.02);
      }
      .lbg-section { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(220, 234, 255, 0.82); margin: 9px 0 6px; }
      .lbg-seg {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08);
        padding: 3px; border-radius: 11px; margin-bottom: 8px;
      }
      .lbg-seg.cols-4 { grid-template-columns: repeat(4, 1fr); }
      .lbg-seg button {
        position: relative; overflow: hidden;
        border: none; background: transparent; color: rgba(235, 242, 255, 0.72);
        padding: 6px 4px; border-radius: 8px; font-size: 11px; font-weight: 600; cursor: pointer;
        transition: background-color 0.18s ease, color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
      }
      .lbg-seg button:hover { color: #fff; background: rgba(255, 255, 255, 0.08); transform: translateY(-1px); }
      .lbg-seg button:active { transform: scale(0.93); }
      .lbg-seg button.active {
        background: linear-gradient(135deg, rgba(110, 200, 255, 0.32), rgba(192, 132, 252, 0.24));
        color: #fff; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 2px 10px rgba(0, 224, 255, 0.18);
      }
      .lbg-presets, .lbg-toggles { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 9px; }
      .lbg-chip {
        position: relative; overflow: hidden;
        display: inline-flex; align-items: center; gap: 6px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.03) 55%, rgba(0, 0, 0, 0.12) 100%);
        color: rgba(226, 234, 255, 0.84); border-radius: 11px; padding: 6px 11px; font-size: 11px; font-weight: 600; cursor: pointer;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, color 0.16s ease;
      }
      .lbg-chip::before {
        content: ""; width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        background: rgba(255, 255, 255, 0.24);
        box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.45);
        transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .lbg-chip::after {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.22) 50%, transparent 75%);
        transform: translateX(-130%); transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); pointer-events: none;
      }
      .lbg-chip:hover {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.06) 100%);
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, rgba(255, 255, 255, 0.30));
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.30), 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        transform: translateY(-1.5px) scale(1.02); color: #fff;
      }
      .lbg-chip:hover::after { transform: translateX(130%); }
      .lbg-chip:active { transform: translateY(0) scale(0.93); }
      .lbg-chip.active {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 75%, rgba(0, 245, 255, 0.45));
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.02) 48%, rgba(0, 0, 0, 0.10) 100%),
          linear-gradient(135deg, color-mix(in srgb, var(--hm-c1, #ff2a85) 34%, transparent), color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, transparent));
        color: #fff;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.30), 0 0 16px color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-chip.active::before {
        background: #7ef9ff;
        box-shadow: 0 0 8px #00f5ff, 0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, transparent);
        transform: scale(1.15);
      }
      .lbg-sound-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .lbg-sound-card {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.045);
        border-radius: 12px; padding: 8px 9px; text-align: left; color: #eef2ff; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
        animation: agLbgStaggerIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        animation-delay: calc(var(--i, 0) * 26ms);
        transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
      }
      .lbg-sound-card:hover { background: rgba(255, 255, 255, 0.10); transform: translateY(-2px) scale(1.02); border-color: rgba(255, 255, 255, 0.24); }
      .lbg-sound-card:active { transform: scale(0.95); }
      .lbg-sound-card.active {
        border-color: rgba(0, 238, 255, 0.80);
        background: linear-gradient(135deg, rgba(0, 210, 255, 0.20), rgba(255, 42, 133, 0.16));
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 0 16px rgba(0, 224, 255, 0.24);
      }
      .lbg-sound-card .sn { font-size: 11.5px; font-weight: 700; display: block; }
      .lbg-sound-card .sd { font-size: 10px; color: rgba(226, 234, 255, 0.62); display: block; margin-top: 2px; line-height: 1.3; }
      .lbg-drop {
        border: 1px dashed rgba(255, 255, 255, 0.26); border-radius: 13px; padding: 10px;
        text-align: center; background: rgba(255, 255, 255, 0.04); margin-bottom: 8px; cursor: pointer;
        transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .lbg-drop:hover, .lbg-drop.dragover { border-color: #60c8ff; background: rgba(96, 200, 255, 0.14); transform: scale(1.01); }
      .lbg-slider { margin-bottom: 9px; }
      .lbg-slider label { display: flex; justify-content: space-between; color: rgba(232, 240, 255, 0.84); margin-bottom: 5px; font-size: 11px; font-weight: 500; }
      .lbg-slider input[type="range"] {
        -webkit-appearance: none; appearance: none; width: 100%; height: 5px; border-radius: 99px;
        background: linear-gradient(90deg, var(--hm-c2, #00f5ff) 0%, var(--hm-c1, #ff2a85) var(--lbg-fill, 50%), rgba(255, 255, 255, 0.14) var(--lbg-fill, 50%));
        outline: none; cursor: pointer; transition: filter 0.16s ease;
      }
      .lbg-slider input[type="range"]:hover { filter: brightness(1.15); }
      .lbg-slider input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%;
        background: linear-gradient(135deg, #ffffff, var(--hm-c2, #00f5ff));
        border: 1.5px solid var(--hm-c1, #ff2a85);
        box-shadow: 0 0 10px color-mix(in srgb, var(--hm-c1, #ff2a85) 62%, transparent);
        transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.16s ease;
      }
      .lbg-slider input[type="range"]::-webkit-slider-thumb:hover { transform: scale(1.24); box-shadow: 0 0 14px var(--hm-c2, #00f5ff); }
      .lbg-slider input[type="range"]:active::-webkit-slider-thumb { transform: scale(1.32); }
      .lbg-media-grid {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px;
        max-height: 176px; overflow-y: auto; padding: 2px 2px 4px 2px; margin-bottom: 10px;
      }
      .lbg-media-tile {
        position: relative; aspect-ratio: 16 / 10; border-radius: 11px; overflow: hidden;
        background: rgba(16, 20, 38, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.14);
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease, box-shadow 0.2s ease;
      }
      .lbg-media-tile:hover {
        transform: translateY(-1.5px);
        border-color: rgba(255, 255, 255, 0.38);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.42), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
      }
      .lbg-media-tile.active {
        border-color: var(--hm-c2, #00f5ff);
        box-shadow: 0 0 0 1px var(--hm-c2, #00f5ff), 0 6px 18px rgba(0, 245, 255, 0.28);
      }
      .lbg-media-tile img,
      .lbg-media-tile video {
        width: 100%; height: 100%; object-fit: cover; display: block;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-media-tile:hover img,
      .lbg-media-tile:hover video { transform: scale(1.06); }
      .lbg-media-tile-add {
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.03));
        border: 1px dashed rgba(255, 255, 255, 0.28);
        color: rgba(242, 248, 255, 0.86); font-size: 10.5px; font-weight: 700;
      }
      .lbg-media-tile-add.dragover {
        border-color: var(--hm-c2, #00f5ff);
        background: rgba(0, 245, 255, 0.16);
      }
      .lbg-media-tile-add .plus {
        font-size: 18px; line-height: 1; font-weight: 400; color: var(--hm-c2, #00f5ff);
        text-shadow: 0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 60%, transparent);
      }
      .lbg-media-del {
        position: absolute; top: 4px; right: 4px; z-index: 3;
        width: 18px; height: 18px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.28);
        background: rgba(12, 14, 24, 0.72); color: #fff; font-size: 11px; line-height: 1;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transform: scale(0.85);
        transition: opacity 0.15s ease, transform 0.15s ease, background 0.15s ease;
      }
      .lbg-media-tile:hover .lbg-media-del { opacity: 1; transform: scale(1); }
      .lbg-media-del:hover { background: rgba(255, 42, 133, 0.88); border-color: #ff2a85; }
      .lbg-media-badge {
        position: absolute; left: 4px; bottom: 4px; z-index: 2;
        padding: 1px 5px; border-radius: 5px;
        background: rgba(10, 12, 22, 0.72); border: 1px solid rgba(255, 255, 255, 0.18);
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; color: #7ef9ff;
        pointer-events: none;
      }
      .lbg-media-check {
        position: absolute; left: 5px; top: 5px; z-index: 2;
        width: 8px; height: 8px; border-radius: 50%;
        background: #00f5ff; box-shadow: 0 0 8px #00f5ff, 0 0 0 2px rgba(10, 14, 26, 0.75);
        pointer-events: none;
      }
      .lbg-btn-sm {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 55%, rgba(0, 0, 0, 0.12) 100%);
        color: #f8fbff; border-radius: 10px; padding: 5px 9px; font-size: 11px; font-weight: 600; cursor: pointer;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.20);
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
      }
      .lbg-btn-sm:hover {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.08) 100%);
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.34));
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.30), 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.32);
        transform: translateY(-1.5px);
      }
      .lbg-btn-sm:active { transform: scale(0.92); }
      .lbg-btn-sm.active-pill { border-color: #46f5c0; background: linear-gradient(135deg, rgba(70, 245, 192, 0.28), rgba(0, 224, 255, 0.22)); color: #fff; box-shadow: 0 0 14px rgba(70, 245, 192, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.30); }
      .lbg-btn-sm.upd-ready {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.38), rgba(0, 245, 255, 0.32));
        box-shadow: 0 0 12px rgba(255, 42, 133, 0.42);
        color: #fff;
        font-weight: 600;
      }

      /* Hide duplicate standalone usage-monitor topbar capsule when integrated HUD is enabled */
      html.ag-lbg-enabled.ag-lbg-hide-ext-um #ag-usage-monitor-capsule,
      html.ag-lbg-enabled.ag-lbg-hide-ext-um [data-ag-overlay-host="1"],
      html.ag-lbg-enabled.ag-lbg-hide-ext-um .wm-zone-satellite {
        display: none !important;
      }

      /* Integrated Liquid Glass Usage Monitor Topbar HUD (v8) */
      #ag-lbg-usage-hud {
        position: fixed;
        top: 5px;
        right: 252px;
        z-index: 2147482850;
        display: none;
        align-items: center;
        gap: 8px;
        height: 26px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: linear-gradient(125deg, rgba(14, 20, 36, 0.68), rgba(26, 14, 38, 0.64));
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        color: rgba(236, 244, 255, 0.92);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        -webkit-app-region: no-drag;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }
      html.ag-lbg-enabled.ag-lbg-usage-hud #ag-lbg-usage-hud {
        display: inline-flex;
        backdrop-filter: blur(14px) saturate(1.7);
        -webkit-backdrop-filter: blur(14px) saturate(1.7);
      }
      #ag-lbg-usage-hud:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.42), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
      }
      #ag-lbg-usage-hud * { text-shadow: none !important; box-sizing: border-box; }
      .lbg-uh-item { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
      .lbg-uh-sep { width: 1px; height: 11px; background: rgba(255, 255, 255, 0.16); }
      .lbg-uh-dot { width: 6px; height: 6px; border-radius: 50%; background: #64748b; }
      .lbg-uh-dot.run { background: #34d399; box-shadow: 0 0 8px #34d399; animation: agLbgPulseDot 1.4s ease-in-out infinite; }
      .lbg-uh-dot.wait { background: #fbbf24; box-shadow: 0 0 8px #fbbf24; }
      @keyframes agLbgPulseDot {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.8); }
      }
      .lbg-uh-upd {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 1px 7px; border-radius: 999px;
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.8), rgba(0, 224, 255, 0.72));
        color: #fff; font-size: 10px; font-weight: 700;
        border: none; cursor: pointer;
      }

      /* Integrated Usage Hover Popover (backdrop-filter ONLY when open!) */
      #ag-lbg-usage-popover {
        position: fixed;
        top: 38px;
        right: 240px;
        z-index: 2147483050;
        width: 392px;
        border-radius: 16px;
        border: 1px solid rgba(110, 220, 255, 0.28);
        background: linear-gradient(135deg, rgba(13, 18, 32, 0.92), rgba(24, 14, 38, 0.94));
        box-shadow: 0 20px 54px rgba(0, 0, 0, 0.62), 0 0 24px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        color: #eef2ff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11.5px;
        padding: 12px 14px;
        display: none;
        box-sizing: border-box;
      }
      html.ag-lbg-enabled.ag-lbg-usage-hud #ag-lbg-usage-popover.open { display: block; backdrop-filter: blur(16px) saturate(1.65); -webkit-backdrop-filter: blur(16px) saturate(1.65); }
      #ag-lbg-usage-popover * { text-shadow: none !important; box-sizing: border-box; }
      .lbg-up-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
      .lbg-up-model { font-size: 12px; font-weight: 700; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-up-badge {
        font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px;
        background: rgba(56, 189, 248, 0.18); border: 1px solid rgba(56, 189, 248, 0.35); color: #7ef9ff; white-space: nowrap;
      }
      .lbg-up-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
      .lbg-up-tile {
        padding: 7px 6px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .lbg-up-tile .k { font-size: 9.5px; color: rgba(226, 232, 240, 0.62); display: block; }
      .lbg-up-tile .v { font-size: 13px; font-weight: 700; color: #fff; display: block; margin-top: 2px; }
      .lbg-up-bar-wrap { margin-bottom: 9px; }
      .lbg-up-bar-head { display: flex; justify-content: space-between; font-size: 10.5px; color: rgba(238, 242, 255, 0.8); margin-bottom: 3px; }
      .lbg-up-bar { width: 100%; height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
      .lbg-up-bar-fill { height: 100%; border-radius: 999px; transition: width 0.35s ease; }
      .lbg-up-note {
        padding: 6px 8px; border-radius: 9px; font-size: 10.5px; line-height: 1.4;
        background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.32); color: #fde68a;
        margin-top: 6px;
      }
      .lbg-upd-box {
        padding: 9px 10px; border-radius: 11px; margin-bottom: 8px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.14);
        font-size: 11px; line-height: 1.45;
      }
      .lbg-ost-deck {
        padding: 9px 10px; border-radius: 13px; margin-bottom: 9px;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.01) 50%, rgba(0, 0, 0, 0.08) 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.18), rgba(0, 224, 255, 0.14));
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.18));
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
      }
      .lbg-ost-bar {
        display: flex; align-items: center; gap: 5px; margin-bottom: 6px; flex-wrap: nowrap;
      }
      .lbg-ost-subbar {
        display: flex; align-items: center; gap: 5px; margin-bottom: 7px; flex-wrap: wrap;
      }
      .lbg-ost-subbar .lbg-btn-sm { font-size: 10px; padding: 3px 7px; }
      .lbg-ost-bind-btn {
        margin-left: auto; max-width: 175px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-ost-title { flex: 1; min-width: 0; font-size: 11.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-ost-list {
        display: flex; flex-direction: column; gap: 4px; max-height: 210px; overflow-y: auto; margin-bottom: 8px;
      }
      .lbg-ost-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 5px 7px; border-radius: 8px; background: rgba(255, 255, 255, 0.04);
        border: 1px solid transparent; cursor: pointer; font-size: 11px;
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      .lbg-ost-row:hover { background: rgba(255, 255, 255, 0.1); }
      .lbg-ost-row.paused { border-color: rgba(0, 245, 255, 0.42); background: rgba(0, 245, 255, 0.10); color: rgba(255, 255, 255, 0.94); }
      .lbg-ost-row.active { border-color: #ff2a85; background: rgba(255, 42, 133, 0.2); color: #fff; }
      .lbg-ost-fav-btn {
        width: 20px; height: 20px; padding: 0; border-radius: 6px; flex-shrink: 0;
        border: 1px solid transparent; background: transparent; cursor: pointer;
        color: rgba(203, 213, 225, 0.42); font-size: 12px; line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        transition: color 0.15s ease, transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
      }
      .lbg-ost-fav-btn:hover { color: #fde047; background: rgba(250, 204, 21, 0.14); transform: scale(1.12); }
      .lbg-ost-fav-btn.is-fav {
        color: #facc15; text-shadow: 0 0 8px rgba(250, 204, 21, 0.65);
      }
      .lbg-ost-mask-chip {
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; letter-spacing: 0.04em;
        padding: 1px 5px; border-radius: 999px; flex-shrink: 0; text-transform: uppercase;
        background: rgba(192, 132, 252, 0.18); border: 1px solid rgba(192, 132, 252, 0.48); color: #e9d5ff;
      }
      .lbg-slot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .lbg-slot-card {
        display: flex; flex-direction: column; gap: 5px; padding: 8px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.14);
      }
      .lbg-slot-card.active { border-color: #00f5ff; background: rgba(0, 224, 255, 0.14); }
      .lbg-slot-head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 11px; }
      .lbg-slot-btns { display: flex; gap: 4px; }
      .lbg-slot-btns button { flex: 1; }
      .lbg-slot-btns .lbg-slot-peek {
        flex: 0 0 auto;
        padding: 0 7px;
        border-color: rgba(0, 245, 255, 0.34);
        color: #9ff8ff;
        cursor: ew-resize;
      }
      .lbg-slot-btns .lbg-slot-peek:hover {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 245, 255, 0.24));
        color: #ffffff;
      }
      #ag-lbg-toast {
        position: fixed; top: 42px; right: 18px; z-index: 2147483100;
        transform: translateY(-8px) scale(0.96);
        padding: 6px 13px; border-radius: 10px;
        background: rgba(14, 17, 26, 0.88);
        border: 1px solid rgba(255, 42, 133, 0.55);
        color: #fff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 11.5px; font-weight: 650; letter-spacing: 0.02em;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(0, 245, 255, 0.22);
        pointer-events: none; opacity: 0; transition: opacity 0.2s ease, transform 0.2s ease;
      }
      #ag-lbg-toast.show { opacity: 1; transform: translateY(0) scale(1); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }

      /* === 1. DRAG-AND-DROP MAGNETIC GLOW ON BUBBLE, MINI-PLAYER & OST DECK === */
      #ag-liquid-bg-fab.dragover,
      #ag-lbg-mini-player.dragover,
      .lbg-ost-deck.dragover {
        border-color: #00f5ff !important;
        box-shadow:
          0 0 24px rgba(0, 245, 255, 0.58),
          0 0 38px rgba(255, 42, 133, 0.42),
          inset 0 0 16px rgba(0, 245, 255, 0.24) !important;
        transform: scale(1.06) !important;
      }

      /* === 2. LIVING 24-BAND AUDIO-REACTIVE BOTTOM EDGE SPECTRUM (Only visible while OST plays!) === */
      #ag-lbg-audio-edge {
        position: fixed; left: 0; right: 0; bottom: 0; height: 22px; z-index: 2147482790;
        pointer-events: none; display: flex; align-items: flex-end; justify-content: space-between; gap: 3px;
        padding: 0 10px;
        opacity: 0; transition: opacity 0.45s ease;
      }
      #ag-lbg-audio-edge.active { opacity: 0.78; }
      #ag-lbg-audio-edge::before {
        content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
        background: linear-gradient(90deg, transparent, #ff2a85, #c026d3, #00f5ff, #ffe600, transparent);
        box-shadow: 0 0 calc(8px + var(--lbg-bass, 0) * 16px) rgba(0, 245, 255, 0.55);
      }
      .lbg-ae-bar {
        flex: 1; height: 20px; border-radius: 99px 99px 0 0;
        transform-origin: bottom center; transform: scaleY(0.08);
        background: linear-gradient(180deg, rgba(255, 230, 0, 0.85) 0%, rgba(0, 245, 255, 0.78) 45%, rgba(255, 42, 133, 0.72) 100%);
        opacity: 0.55; will-change: transform;
        transition: transform 0.055s linear;
      }

      /* === 3. CODE-COPY NEON GLASS FLASH + ULTRA-THIN CHAT SCROLL PROGRESS LASER === */
      html.ag-lbg-enabled .md-code-surface.ag-lbg-copy-flash,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"].ag-lbg-copy-flash {
        border-color: #7ef9ff !important;
        box-shadow:
          0 0 26px rgba(0, 245, 255, 0.52),
          0 0 42px rgba(255, 42, 133, 0.34),
          inset 0 0 24px rgba(126, 249, 255, 0.22) !important;
        transition: border-color 0.14s ease, box-shadow 0.14s ease !important;
      }
      #ag-lbg-scroll-progress {
        position: fixed; top: 0; left: 0; width: 0; height: 2px; z-index: 2147482780;
        pointer-events: none; opacity: 0;
        transition: opacity 0.25s ease, left 0.18s ease, width 0.18s ease, top 0.18s ease;
      }
      #ag-lbg-scroll-progress.visible { opacity: 0.92; }
      #ag-lbg-scroll-progress-bar {
        width: 100%; height: 100%;
        transform-origin: left center; transform: scaleX(0);
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 38%, #00f5ff 80%, #ffe600 100%);
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.65), 0 0 16px rgba(255, 42, 133, 0.45);
        will-change: transform;
      }

      /* === 4. MIAMI CYCLE AUTO TIME-OF-DAY ATMOSPHERE LAYER (Pure GPU radial tint!) === */
      #ag-lbg-cycle-tint {
        display: none;
        position: absolute; inset: 0; pointer-events: none;
        opacity: 0; transition: opacity 1.1s ease, background 1.4s ease;
      }
      html.ag-lbg-enabled.ag-lbg-miami-cycle #ag-lbg-cycle-tint { display: block; opacity: 1; }

      /* === 5. COMPOSER ENTER SEND-PULSE (180ms glass rim wave) === */
      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-send-pulse {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 85%, #fff) !important;
        box-shadow:
          0 0 28px color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, transparent),
          0 0 42px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent),
          inset 0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 20%, transparent) !important;
        transition: box-shadow 0.18s ease, border-color 0.18s ease !important;
      }

      /* === 6. CUSTOM THIN NEON MIAMI SCROLLBARS (Chat, Sidebar & Code Blocks) === */
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar {
        width: 5px;
        height: 5px;
      }
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar-track,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar-track,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar-track {
        background: transparent;
      }
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar-thumb,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar-thumb,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 62%, transparent), color-mix(in srgb, var(--hm-c1, #ff2a85) 62%, transparent));
      }
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar-thumb:hover,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar-thumb:hover,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
      }
      html.ag-lbg-enabled [data-testid="overlay-scrollbar-thumb"] {
        background: linear-gradient(180deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, transparent), color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, transparent)) !important;
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent) !important;
      }

      /* === 7. NATIVE SIDEBAR ROW TEXT MASK & ICON TINT (pure CSS, zero extra widgets) === */
      /* Prevent sidebar conversation title text from bleeding underneath right-side hover action icons (archive/unpin/menu) while keeping pure transparent glass! */
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:hover .truncate,
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:hover [class*="truncate"] {
        -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 76px), transparent calc(100% - 48px));
        mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 76px), transparent calc(100% - 48px));
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"] svg {
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        flex-shrink: 0 !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:is(:hover, [aria-current="page"], [data-active="true"], [data-selected="true"]) svg {
        filter: drop-shadow(0 0 4px color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, transparent)) !important;
      }

      /* === 9. AFK NIGHT DRIFT + 50 BLESSINGS ANSWERING MACHINE + CODE GLASS GLINT + BEAT RIM PULSE === */
      html.ag-lbg-enabled.ag-lbg-afk-drift #ag-lbg-base {
        filter: saturate(1.18) brightness(0.88);
        transition: filter 1.2s ease;
      }
      html.ag-lbg-enabled.ag-lbg-afk-drift #ag-liquid-bg-studio:not(:hover),
      html.ag-lbg-enabled.ag-lbg-afk-drift #ag-lbg-mini-player:not(:hover) {
        opacity: 0.72;
        transition: opacity 0.9s ease;
      }
      #ag-liquid-bg-fab.hm-fab-sassy {
        animation: agLbgFabSassy 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      @keyframes agLbgFabSassy {
        0% { transform: rotate(0deg) scale(1); }
        30% { transform: rotate(-9deg) scale(1.07); }
        65% { transform: rotate(6deg) scale(1.03); }
        100% { transform: rotate(0deg) scale(1); }
      }
      #ag-lbg-answering {
        position: fixed; right: 22px; bottom: 82px; z-index: 2147482755;
        max-width: 310px; padding: 9px 13px; border-radius: 14px;
        background: linear-gradient(140deg, rgba(16, 18, 36, 0.74), rgba(34, 12, 46, 0.78));
        border: 1px solid rgba(255, 42, 133, 0.44);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.52), 0 0 22px rgba(255, 42, 133, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.24);
        color: #f4f7ff; cursor: pointer;
        opacity: 0; pointer-events: none; transform: translate3d(20px, 8px, 0) scale(0.95);
        transition: opacity 0.28s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-answering.visible {
        opacity: 1; pointer-events: auto; transform: translate3d(0, 0, 0) scale(1);
        backdrop-filter: blur(22px) saturate(1.9);
        -webkit-backdrop-filter: blur(22px) saturate(1.9);
      }
      .lbg-am-head {
        display: flex; align-items: center; gap: 6px; margin-bottom: 4px;
        font-family: "Consolas", monospace; font-size: 9.5px; font-weight: 800; letter-spacing: 0.1em;
        color: #ff66b2;
      }
      .lbg-am-rec {
        width: 7px; height: 7px; border-radius: 50%; background: #ff2a55;
        box-shadow: 0 0 10px #ff2a55;
      }
      #ag-lbg-answering.visible .lbg-am-rec {
        animation: agLbgCursorBlink 1s steps(2) infinite;
      }
      .lbg-am-body {
        font-size: 11.5px; line-height: 1.42; color: rgba(242, 246, 255, 0.92);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.65);
      }
      /* Code Glass Glint via ::after overlay so frosted glass background-image is NEVER wiped! */
      html.ag-lbg-enabled.ag-lbg-code-glint .md-code-surface,
      html.ag-lbg-enabled.ag-lbg-code-glint [data-ag-lbg-code="1"] {
        position: relative;
      }
      html.ag-lbg-enabled.ag-lbg-code-glint .md-code-surface::after,
      html.ag-lbg-enabled.ag-lbg-code-glint [data-ag-lbg-code="1"]::after,
      html.ag-lbg-enabled.ag-lbg-code-glint .files-changed-header::after,
      html.ag-lbg-enabled.ag-lbg-code-glint [data-testid="changed-files-card-header"]::after {
        content: '';
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 1;
        background: radial-gradient(240px circle at var(--lbg-cx, -999px) var(--lbg-cy, -999px), rgba(126, 249, 255, 0.11), rgba(255, 42, 133, 0.04) 45%, transparent 72%);
      }
      html.ag-lbg-enabled #ag-lbg-scroll-progress {
        filter: brightness(calc(1 + var(--lbg-beat, 0) * 0.28));
      }
      /* === 10. v3.2.0 FLAGSHIP OVERRIDES (placed LAST in stylesheet so nothing overrides Dynamic Island, Minimal Sidebar, Crystal Composer & Review!) === */
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-testid="conversation-row-sidebar"]:not(:hover):not([aria-current="page"]):not([data-active="true"]):not([data-selected="true"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }
      /* === 10.1 DYNAMIC ISLAND v3.8.0 — SMART COLLISION GLIDE, LIVE ACTIVITIES & KINETIC TEXT MORPH === */
      @keyframes agLbgIslandGlideR {
        0% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
        34% { transform: scaleX(1.085) scaleY(0.925) skewX(-3.2deg); }
        74% { transform: scaleX(0.975) scaleY(1.025) skewX(0.9deg); }
        100% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
      }
      @keyframes agLbgIslandGlideL {
        0% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
        34% { transform: scaleX(1.085) scaleY(0.925) skewX(3.2deg); }
        74% { transform: scaleX(0.975) scaleY(1.025) skewX(-0.9deg); }
        100% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
      }
      @keyframes agLbgIslandGlideV {
        0% { transform: scale(1); }
        35% { transform: scaleX(0.94) scaleY(1.09); }
        75% { transform: scaleX(1.025) scaleY(0.975); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandLaunch {
        0% { transform: scale(1); }
        28% { transform: scaleX(1.09) scaleY(0.90) translateY(1px); }
        62% { transform: scaleX(0.96) scaleY(1.06) translateY(-2.5px); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandClear {
        0% { transform: scale(1); }
        30% { transform: scale(1.075) translateY(-1.5px); }
        68% { transform: scale(0.985) translateY(0.5px); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandError {
        0%, 100% { transform: translateX(0) scale(1); }
        18% { transform: translateX(-6px) scale(1.02); }
        38% { transform: translateX(6px) scale(1.02); }
        58% { transform: translateX(-4px); }
        78% { transform: translateX(3px); }
      }
      @keyframes agLbgIslandMusicBloom {
        0% { transform: scale(1); }
        36% { transform: scale(1.065); }
        72% { transform: scale(0.988); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandComboPop {
        0% { transform: scale(1); }
        35% { transform: scale(1.09) translateY(-2px); }
        70% { transform: scale(0.97); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandVhs {
        0%, 100% { transform: translateX(0) skewX(0deg); filter: none; }
        25% { transform: translateX(-3px) skewX(-6deg); filter: drop-shadow(-2px 0 0 #00f5ff) drop-shadow(2px 0 0 #ff2a85); }
        55% { transform: translateX(3px) skewX(5deg); filter: drop-shadow(2px 0 0 #ffe600) drop-shadow(-2px 0 0 #ff2a85); }
        80% { transform: translateX(-1px) skewX(-2deg); filter: none; }
      }
      @keyframes agLbgIslandCoinFlip {
        0% { transform: perspective(220px) rotateY(0deg) scale(1); }
        45% { transform: perspective(220px) rotateY(190deg) scale(1.22); }
        100% { transform: perspective(220px) rotateY(360deg) scale(1); }
      }
      @keyframes agLbgIslandShock {
        0% { opacity: 0.92; transform: scale(0.88); }
        100% { opacity: 0; transform: scale(1.24, 1.65); }
      }
      @keyframes agLbgIslandRimFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }
      @keyframes agLbgIslandTextUp {
        0% { opacity: 0; transform: translateY(7px) scale(0.95); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgIslandTextDown {
        0% { opacity: 0; transform: translateY(-7px) scale(0.95); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgIslandSheenSweep {
        0% { transform: translateX(-140%) skewX(-24deg); opacity: 0; }
        25% { opacity: 0.9; }
        100% { transform: translateX(260%) skewX(-24deg); opacity: 0; }
      }
      @keyframes agLbgNeuralWave {
        0%, 100% { transform: scaleY(0.24); opacity: 0.62; }
        50% { transform: scaleY(1.05); opacity: 1; }
      }
      @keyframes agLbgIdleWave {
        0%, 100% { transform: scaleY(0.26); opacity: 0.44; }
        50% { transform: scaleY(0.56); opacity: 0.78; }
      }
      @keyframes agLbgOrbRadar {
        0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--lbg-act-c, #ff2a85) 85%, transparent), 0 0 11px var(--lbg-act-c, #ff2a85); transform: scale(1); }
        60% { box-shadow: 0 0 0 6px transparent, 0 0 15px var(--lbg-act-c, #ff2a85); transform: scale(1.16); }
        100% { box-shadow: 0 0 0 0 transparent, 0 0 10px var(--lbg-act-c, #ff2a85); transform: scale(1); }
      }
      @keyframes agLbgBadgeIn {
        0% { opacity: 0; transform: translateX(-6px) scale(0.84); filter: blur(2px); }
        100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
      }
      #ag-liquid-bg-fab.island-mode {
        position: fixed !important;
        top: var(--lbg-island-y, 5px);
        left: var(--lbg-island-cx, 50%);
        right: auto;
        bottom: auto;
        height: 28px !important;
        min-width: 176px !important;
        max-width: min(460px, 82vw);
        width: auto !important;
        padding: 2px 11px 2px 5px !important;
        gap: 8px !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255, 255, 255, 0.28) !important;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.19) 0%, rgba(255, 255, 255, 0.04) 48%, rgba(12, 10, 24, 0.18) 100%),
          linear-gradient(135deg, rgba(22, 15, 38, 0.66), rgba(36, 17, 48, 0.60)) !important;
        backdrop-filter: blur(20px) saturate(1.95) !important;
        -webkit-backdrop-filter: blur(20px) saturate(1.95) !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.36),
          0 0 18px rgba(255, 42, 133, 0.15),
          inset 0 1px 0 rgba(255, 255, 255, 0.44),
          inset 0 -1px 0 rgba(255, 255, 255, 0.10) !important;
        /* Independent CSS translate keeps center locked + adds magnetic micro-pull on hover */
        translate: calc(-50% + var(--lbg-im-pull-x, 0px)) var(--lbg-im-pull-y, 0px) !important;
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035));
        transition:
          left 0.56s cubic-bezier(0.22, 1.16, 0.36, 1),
          top 0.46s cubic-bezier(0.22, 1.16, 0.36, 1),
          translate 0.22s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.28s cubic-bezier(0.22, 1.22, 0.36, 1),
          min-width 0.36s cubic-bezier(0.22, 1.15, 0.36, 1),
          padding 0.30s cubic-bezier(0.22, 1, 0.36, 1),
          border-color 0.28s ease,
          box-shadow 0.30s ease,
          background 0.32s ease !important;
        cursor: grab !important;
        -webkit-app-region: no-drag !important;
        z-index: 2147483050 !important;
      }
      #ag-liquid-bg-fab.island-mode:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 64%, rgba(255, 255, 255, 0.36)) !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.46),
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.54) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-menu-open {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 78%, #ffffff) !important;
        transform: scale(1.035);
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.50),
          0 0 26px color-mix(in srgb, var(--hm-c2, #00f5ff) 36%, transparent),
          0 0 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.56) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-moved {
        translate: var(--lbg-im-pull-x, 0px) var(--lbg-im-pull-y, 0px) !important;
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035));
      }
      #ag-liquid-bg-fab.island-mode.dragging {
        cursor: grabbing !important;
        translate: 0 0 !important;
        transform: scale(1.04);
        transition: transform 0.12s ease, box-shadow 0.15s ease !important;
      }
      /* Smart Auto-Slim mode when top bar has dense editor tabs */
      #ag-liquid-bg-fab.island-mode.island-slim:not(:hover):not(.island-toast):not(.island-menu-open) {
        min-width: 104px !important;
        padding: 2px 9px 2px 4px !important;
        gap: 6px !important;
      }
      #ag-liquid-bg-fab.island-mode.island-slim:not(:hover):not(.island-toast):not(.island-menu-open) .hm-fab-meta {
        max-width: 54px !important;
      }
      #ag-liquid-bg-fab.island-mode.island-slim:not(:hover):not(.island-toast):not(.island-menu-open) .hm-fab-wave i:nth-child(n+6) {
        display: none;
      }
      /* Smart Sub-Header Floating Dock when top bar is 100% saturated */
      #ag-liquid-bg-fab.island-mode.island-docked-sub {
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 48%, rgba(10, 10, 22, 0.24) 100%),
          linear-gradient(135deg, rgba(16, 14, 34, 0.58), rgba(28, 14, 42, 0.54)) !important;
        box-shadow:
          0 12px 30px rgba(0, 0, 0, 0.44),
          0 0 20px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.44) !important;
      }
      /* Cursor spotlight & directional motion-sheen layers inside Island pill */
      #ag-liquid-bg-fab .hm-fab-spot,
      #ag-liquid-bg-fab .hm-fab-rim,
      #ag-liquid-bg-fab .hm-fab-shock,
      #ag-liquid-bg-fab .hm-fab-mission-rail {
        display: none;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-rail {
        display: block;
        position: absolute;
        left: 13px;
        right: 13px;
        bottom: 1.5px;
        height: 2px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.12);
        overflow: hidden;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.24s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-rail.active {
        opacity: 0.96;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-fill {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        transform-origin: left center;
        transform: scaleX(0);
        will-change: transform;
        background: linear-gradient(90deg, var(--hm-c2, #00f5ff) 0%, var(--lbg-act-c, #ff2a85) 65%, #ffe066 100%);
        box-shadow: 0 0 8px var(--lbg-act-c, #00f5ff);
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 0.24s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-rail.is-clear .hm-fab-mission-fill {
        background: linear-gradient(90deg, #10b981, #34d399, #a7f3d0);
        box-shadow: 0 0 10px #34d399;
      }
      #ag-liquid-bg-fab.island-mode.island-err-glitch {
        animation: agLbgIslandVhs 0.24s steps(3) !important;
        border-color: #ff1e42 !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.52), -2px 0 14px rgba(0, 245, 255, 0.55), 2px 0 18px rgba(255, 30, 66, 0.72) !important;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-spot {
        display: block;
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; overflow: hidden;
        background: radial-gradient(110px circle at var(--ix, 50%) var(--iy, 50%), color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, rgba(255, 255, 255, 0.22)), transparent 68%);
        opacity: 0; transition: opacity 0.22s ease;
      }
      #ag-liquid-bg-fab.island-mode:hover .hm-fab-spot { opacity: 1; }
      #ag-liquid-bg-fab.island-mode .hm-fab-rim {
        display: block;
        position: absolute; inset: -1px; border-radius: inherit; padding: 1.4px; pointer-events: none;
        background: linear-gradient(90deg, transparent 8%, var(--lbg-act-c, var(--hm-c2, #00f5ff)) 32%, #ffffff 50%, var(--hm-c1, #ff2a85) 68%, transparent 92%);
        background-size: 220% 100%;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor; mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); mask-composite: exclude;
        opacity: 0; transition: opacity 0.30s ease;
      }
      html.ag-lbg-agent-live #ag-liquid-bg-fab.island-mode .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.ost-live .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-evt-launch .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-evt-clear .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-evt-music .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-rim {
        opacity: 0.92;
        animation: agLbgIslandRimFlow 3.2s linear infinite;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-shock {
        display: block;
        position: absolute; inset: -2px; border-radius: inherit; pointer-events: none;
        border: 1.5px solid var(--lbg-act-c, var(--hm-c2, #00f5ff));
        box-shadow: 0 0 18px var(--lbg-act-c, var(--hm-c2, #00f5ff));
        opacity: 0;
      }
      #ag-liquid-bg-fab.island-mode.island-shock-go .hm-fab-shock {
        animation: agLbgIslandShock 0.56s cubic-bezier(0.18, 0.9, 0.32, 1) forwards;
      }
      #ag-liquid-bg-fab.island-mode.island-glide-right {
        animation: agLbgIslandGlideR 0.54s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-liquid-bg-fab.island-mode.island-glide-left {
        animation: agLbgIslandGlideL 0.54s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-liquid-bg-fab.island-mode.island-glide-v {
        animation: agLbgIslandGlideV 0.48s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-liquid-bg-fab.island-mode.island-glide-right .hm-fab-sheen::after,
      #ag-liquid-bg-fab.island-mode.island-glide-left .hm-fab-sheen::after,
      #ag-liquid-bg-fab.island-mode.island-evt-clear .hm-fab-sheen::after,
      #ag-liquid-bg-fab.island-mode.island-evt-launch .hm-fab-sheen::after {
        animation: agLbgIslandSheenSweep 0.58s cubic-bezier(0.22, 1, 0.36, 1);
      }
      /* All-occasion Dynamic Island Event States */
      #ag-liquid-bg-fab.island-mode.island-evt-launch {
        animation: agLbgIslandLaunch 0.44s cubic-bezier(0.22, 1.24, 0.36, 1);
        border-color: rgba(0, 245, 255, 0.78) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-clear {
        animation: agLbgIslandClear 0.56s cubic-bezier(0.22, 1.22, 0.36, 1);
        border-color: rgba(52, 211, 153, 0.85) !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.46), 0 0 28px rgba(52, 211, 153, 0.45), 0 0 16px rgba(255, 214, 102, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.56) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-error {
        animation: agLbgIslandError 0.44s cubic-bezier(0.36, 0.07, 0.19, 0.97);
        border-color: rgba(255, 42, 133, 0.92) !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.48), 0 0 28px rgba(255, 42, 133, 0.52), inset 0 1px 0 rgba(255, 200, 214, 0.48) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-mask .hm-fab-mask {
        animation: agLbgIslandCoinFlip 0.58s cubic-bezier(0.22, 1.18, 0.36, 1) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-music {
        animation: agLbgIslandMusicBloom 0.50s cubic-bezier(0.22, 1.2, 0.36, 1);
        border-color: rgba(192, 132, 252, 0.80) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-combo {
        animation: agLbgIslandComboPop 0.42s cubic-bezier(0.22, 1.28, 0.36, 1);
        border-color: rgba(255, 214, 102, 0.85) !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44), 0 0 24px rgba(255, 190, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.54) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-copy {
        border-color: rgba(52, 211, 153, 0.78) !important;
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.42), 0 0 22px rgba(0, 245, 255, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.52) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-vhs {
        animation: agLbgIslandVhs 0.34s steps(3);
      }
      #ag-liquid-bg-fab.island-mode.island-evt-focus {
        border-color: rgba(56, 189, 248, 0.82) !important;
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.44), 0 0 24px rgba(56, 189, 248, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.50) !important;
      }
      #ag-liquid-bg-fab.island-mode::before { opacity: 0.36 !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-avatar {
        width: 22px !important; height: 22px !important;
        transition: transform 0.24s cubic-bezier(0.22, 1.3, 0.36, 1), border-color 0.22s ease;
      }
      #ag-liquid-bg-fab.island-mode:hover .hm-fab-avatar { transform: scale(1.09); }
      #ag-liquid-bg-fab.island-mode .hm-fab-mask { width: 17px !important; height: 17px !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-dot,
      #ag-liquid-bg-fab.island-mode .hm-fab-sub,
      #ag-liquid-bg-fab.island-mode .hm-fab-quick { display: none !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-meta {
        display: flex !important; flex-direction: row !important; align-items: center !important; gap: 6px !important;
        max-width: 220px !important; overflow: hidden;
        transition: max-width 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-user {
        font-size: 12px !important; font-weight: 700 !important; letter-spacing: 0.01em !important;
        color: #f8fbff !important; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55) !important;
        max-width: 112px;
      }
      #ag-liquid-bg-fab .hm-fab-act-badge { display: none; }
      #ag-liquid-bg-fab.island-mode .hm-fab-act-badge.show {
        display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0;
        height: 16px; padding: 0 6px; border-radius: 99px;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 8.5px; font-weight: 900; letter-spacing: 0.06em; text-transform: uppercase;
        color: #ffffff;
        background: color-mix(in srgb, var(--lbg-act-c, #00f5ff) 28%, rgba(10, 12, 24, 0.65));
        border: 1px solid color-mix(in srgb, var(--lbg-act-c, #00f5ff) 75%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 0 10px color-mix(in srgb, var(--lbg-act-c, #00f5ff) 38%, transparent);
        animation: agLbgBadgeIn 0.24s cubic-bezier(0.22, 1.24, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-act-badge.morph {
        animation: agLbgIslandTextUp 0.24s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-user.morph-up {
        animation: agLbgIslandTextUp 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-user.morph-down {
        animation: agLbgIslandTextDown 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-wave {
        display: inline-flex !important; align-items: center; gap: 2px; height: 14px; margin-left: 2px;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-wave i {
        display: block; width: 2px; height: 13px; border-radius: 99px;
        background: var(--c, #00f5ff);
        box-shadow: 0 0 6px var(--c, #00f5ff);
        transform: scaleY(var(--h, 0.5));
        transition: transform 0.08s linear, background 0.25s ease, box-shadow 0.25s ease;
        opacity: 0.90;
      }
      /* Subtle organic idle breath when OST is off and agent is idle */
      #ag-liquid-bg-fab.island-mode:not(.ost-live) .hm-fab-wave i {
        animation: agLbgIdleWave 3.2s ease-in-out infinite;
        animation-delay: calc(var(--wi, 0) * 0.22s);
      }
      /* Energetic neural spectrum while agent is actively working (and OST off) */
      html.ag-lbg-agent-live #ag-liquid-bg-fab.island-mode:not(.ost-live) .hm-fab-wave i {
        background: var(--lbg-act-c, var(--c, #00f5ff));
        box-shadow: 0 0 8px var(--lbg-act-c, var(--c, #00f5ff));
        animation: agLbgNeuralWave 0.72s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        animation-delay: calc(var(--wi, 0) * 0.075s);
      }
      #ag-liquid-bg-fab.island-mode.ost-live .hm-fab-wave i {
        animation: none;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb {
        display: block !important; width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
        background: #34d399;
        box-shadow: 0 0 9px rgba(52, 211, 153, 0.9), inset 0 1px 2px rgba(255, 255, 255, 0.55);
        transition: background 0.24s ease, box-shadow 0.24s ease, transform 0.24s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb.busy {
        background: var(--lbg-act-c, #ff2a85);
        animation: agLbgOrbRadar 1.25s ease-out infinite;
      }
      #ag-liquid-bg-fab .hm-fab-toast-wrap { display: none; }
      #ag-liquid-bg-fab.island-mode.island-toast {
        max-width: min(440px, 76vw) !important;
        border-color: color-mix(in srgb, var(--lbg-toast-c, var(--hm-c2, #00f5ff)) 72%, rgba(255, 255, 255, 0.34)) !important;
        box-shadow:
          0 8px 26px rgba(0, 0, 0, 0.44),
          0 0 24px color-mix(in srgb, var(--lbg-toast-c, var(--hm-c2, #00f5ff)) 38%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.48) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-meta,
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-wave {
        display: none !important;
      }
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-toast-wrap {
        display: inline-flex !important; align-items: center; gap: 6px;
        max-width: min(370px, 64vw); overflow: hidden;
        animation: agLbgIslandToastIn 0.28s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode.island-toast.island-toast-out .hm-fab-toast-wrap {
        animation: agLbgIslandToastOut 0.22s cubic-bezier(0.4, 0, 1, 1) forwards;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-toast-ico {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        width: 14px; height: 14px; border-radius: 50%;
        color: var(--lbg-toast-c, #7ef9ff);
        filter: drop-shadow(0 0 6px var(--lbg-toast-c, #00f5ff));
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-toast {
        display: inline-block !important;
        max-width: min(340px, 58vw);
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 11.5px; font-weight: 700; letter-spacing: 0.015em;
        color: #f8fbff;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7), 0 0 10px color-mix(in srgb, var(--lbg-toast-c, var(--hm-c2, #00f5ff)) 40%, transparent);
      }
      @keyframes agLbgIslandToastIn {
        0% { opacity: 0; transform: translateY(6px) scale(0.94); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgIslandToastOut {
        0% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        100% { opacity: 0; transform: translateY(-6px) scale(0.95); filter: blur(3px); }
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb.focus {
        background: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
      }
      /* === 11. DYNAMIC ISLAND ACCOUNT VAULT POPOVER & KINETIC IN-MENU ANIMATIONS (v3.8.0) === */
      @keyframes lbgImSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes lbgImEdgeFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }
      @keyframes lbgImCardIn {
        0% { opacity: 0; transform: translateY(8px) scale(0.972); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImMorphUp {
        0% { opacity: 0; transform: translateY(7px) scale(0.94); filter: blur(2.5px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImMorphDown {
        0% { opacity: 0; transform: translateY(-7px) scale(0.94); filter: blur(2.5px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImSortFlip {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.18); }
        100% { transform: rotate(360deg) scale(1); }
      }
      @keyframes lbgImMaskPop {
        0% { transform: scale(0.90); }
        55% { transform: scale(1.08) translateY(-2px); }
        100% { transform: scale(1) translateY(0); }
      }
      @keyframes lbgImAliasIn {
        0% { opacity: 0; transform: translateY(-4px) scale(0.96); filter: blur(2px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImArmedPulse {
        0%, 100% { box-shadow: 0 0 10px rgba(244, 63, 94, 0.45); }
        50% { box-shadow: 0 0 18px rgba(255, 42, 133, 0.85), 0 0 0 3px rgba(255, 42, 133, 0.18); }
      }
      @keyframes lbgImRipple {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0.62; }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
      }
      @keyframes lbgImShimmer {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(260%); }
      }
      @keyframes lbgImFoil {
        0%, 62% { transform: translateX(-140%) skewX(-24deg); opacity: 0; }
        72% { opacity: 0.85; }
        100% { transform: translateX(240%) skewX(-24deg); opacity: 0; }
      }
      @keyframes lbgImLiveDot {
        0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.72); }
        55% { transform: scale(1.16); box-shadow: 0 0 0 5px rgba(52, 211, 153, 0); }
      }
      @keyframes lbgImBestGlow {
        0%, 100% { box-shadow: 0 4px 16px rgba(16, 185, 129, 0.14), inset 0 1px 0 rgba(110, 231, 183, 0.24); }
        50% { box-shadow: 0 6px 22px rgba(16, 185, 129, 0.28), 0 0 14px rgba(52, 211, 153, 0.18), inset 0 1px 0 rgba(110, 231, 183, 0.40); }
      }
      @keyframes lbgImUrgent {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.62; text-shadow: 0 0 8px rgba(255, 42, 133, 0.72); }
      }
      @keyframes lbgImScan {
        0% { transform: translateY(-25%); opacity: 0; }
        15% { opacity: 0.95; }
        85% { opacity: 0.95; }
        100% { transform: translateY(440%); opacity: 0; }
      }
      @keyframes lbgImValFlash {
        0% { color: #ffffff; text-shadow: 0 0 12px #00f5ff, 0 0 20px rgba(255, 42, 133, 0.6); }
        100% { text-shadow: none; }
      }
      @keyframes lbgImMaskPulse {
        0% { box-shadow: 0 24px 56px rgba(0, 0, 0, 0.56), 0 0 0 1px var(--pulse-c1, #ff2a85), 0 0 38px var(--pulse-c2, rgba(0, 245, 255, 0.45)), inset 0 1px 0 rgba(255, 255, 255, 0.55); }
        100% { box-shadow: 0 24px 56px rgba(0, 0, 0, 0.56), 0 0 28px rgba(255, 42, 133, 0.16), 0 0 18px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.44); }
      }
      #ag-lbg-island-menu {
        position: fixed; z-index: 2147483060; width: min(374px, calc(100vw - 20px));
        padding: 11px 12px 12px 12px; border-radius: 22px; overflow: hidden;
        transform-origin: top center;
        background:
          radial-gradient(120% 55% at 50% 0%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 100%),
          linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 42%, rgba(8, 10, 20, 0.18) 100%),
          linear-gradient(145deg, rgba(16, 16, 36, 0.72), rgba(34, 12, 48, 0.76));
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.56),
          0 0 28px rgba(255, 42, 133, 0.16),
          0 0 18px rgba(0, 245, 255, 0.14),
          inset 0 1px 0 rgba(255, 255, 255, 0.46);
        color: #f6f9ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(-12px) scale(0.93);
        transition:
          width 0.36s cubic-bezier(0.22, 1.16, 0.36, 1),
          opacity 0.20s ease,
          visibility 0s linear 0.22s,
          transform 0.36s cubic-bezier(0.22, 1.24, 0.36, 1),
          box-shadow 0.28s ease;
      }
      #ag-lbg-island-menu:not(.open),
      #ag-lbg-island-menu:not(.open)::before,
      #ag-lbg-island-menu:not(.open)::after,
      #ag-lbg-island-menu:not(.open) *,
      #ag-lbg-island-menu:not(.open) *::before,
      #ag-lbg-island-menu:not(.open) *::after {
        animation-play-state: paused !important;
      }
      #ag-lbg-island-menu.hub-wide {
        width: min(432px, calc(100vw - 20px));
      }
      #ag-lbg-island-menu.tracking {
        transition:
          width 0.36s cubic-bezier(0.22, 1.16, 0.36, 1),
          left 0.48s cubic-bezier(0.22, 1.16, 0.36, 1),
          top 0.42s cubic-bezier(0.22, 1.16, 0.36, 1),
          opacity 0.20s ease,
          transform 0.36s cubic-bezier(0.22, 1.24, 0.36, 1),
          box-shadow 0.28s ease;
      }
      @keyframes lbgHubSlideL {
        0% { opacity: 0; transform: translateX(16px) scale(0.985); filter: blur(3px); }
        100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgHubSlideR {
        0% { opacity: 0; transform: translateX(-16px) scale(0.985); filter: blur(3px); }
        100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
      }
      .lbg-hub-nav {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        margin-bottom: 8px;
      }
      .lbg-hub-tabs {
        position: relative; display: inline-flex; align-items: center; gap: 2px;
        padding: 3px; border-radius: 999px; flex: 1 1 auto; min-width: 0;
        background: rgba(8, 10, 24, 0.46);
        border: 1px solid rgba(255, 255, 255, 0.13);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.42);
      }
      .lbg-hub-tab-glider {
        position: absolute; top: 3px; bottom: 3px; left: 0; border-radius: 999px;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.42), rgba(0, 245, 255, 0.34));
        border: 1px solid rgba(0, 245, 255, 0.52);
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.36);
        pointer-events: none; z-index: 0;
        transition: transform 0.34s cubic-bezier(0.22, 1.18, 0.36, 1), width 0.34s cubic-bezier(0.22, 1.18, 0.36, 1);
      }
      .lbg-hub-tab {
        position: relative; z-index: 1; flex: 1 1 0; height: 24px; padding: 0 4px;
        border: none; background: transparent; border-radius: 999px; cursor: pointer;
        color: rgba(214, 228, 255, 0.68); font-size: 10px; font-weight: 800; letter-spacing: 0.03em;
        white-space: nowrap;
        display: inline-flex; align-items: center; justify-content: center; gap: 3px;
        transition: color 0.18s ease, transform 0.14s ease;
      }
      .lbg-hub-tab:hover { color: #ffffff; }
      .lbg-hub-tab:active { transform: scale(0.94); }
      .lbg-hub-tab.active {
        color: #ffffff;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.55);
      }
      .lbg-hub-sys {
        display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0;
      }
      .lbg-hub-sbtn {
        height: 24px; min-width: 24px; padding: 0 6px; border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.07);
        color: rgba(232, 242, 255, 0.84); font-size: 9.5px; font-weight: 800; letter-spacing: 0.03em;
        display: inline-flex; align-items: center; justify-content: center; gap: 3px; cursor: pointer;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s cubic-bezier(0.22, 1.25, 0.36, 1), color 0.15s ease, box-shadow 0.16s ease;
      }
      .lbg-hub-sbtn:hover {
        background: rgba(0, 245, 255, 0.18); border-color: rgba(0, 245, 255, 0.62); color: #ffffff; transform: translateY(-1px);
      }
      .lbg-hub-sbtn:active { transform: scale(0.92); }
      .lbg-hub-sbtn.on {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.34), rgba(0, 245, 255, 0.24));
        border-color: rgba(52, 211, 153, 0.78); color: #d1fae5;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.26);
      }
      .lbg-hub-sbtn.focus-on {
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.36), rgba(99, 102, 241, 0.28));
        border-color: rgba(56, 189, 248, 0.82); color: #e0f2fe;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.28);
      }
      .lbg-hub-sbtn.upd-ready {
        background: linear-gradient(135deg, rgba(255, 190, 11, 0.34), rgba(255, 42, 133, 0.30));
        border-color: rgba(255, 214, 102, 0.82); color: #fff8dc;
      }
      .lbg-hub-viewport {
        max-height: min(68vh, 520px); overflow-y: auto; overflow-x: hidden;
        padding-right: 2px;
      }
      .lbg-hub-viewport::-webkit-scrollbar { width: 4px; }
      .lbg-hub-viewport::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.22); border-radius: 99px; }
      .lbg-hub-pane.slide-l { animation: lbgHubSlideL 0.26s cubic-bezier(0.22, 1.15, 0.36, 1) both; }
      .lbg-hub-pane.slide-r { animation: lbgHubSlideR 0.26s cubic-bezier(0.22, 1.15, 0.36, 1) both; }
      /* iOS / VisionOS Grouped Glass Cards & Tactile Toggle Switches inside Unified Island Hub */
      .lbg-ios-card {
        border-radius: 15px; padding: 9px 10px; margin-bottom: 9px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.068) 0%, rgba(255, 255, 255, 0.025) 100%);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }
      .lbg-ios-card:last-child { margin-bottom: 0; }
      .lbg-ios-card-head {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        width: 100%; border: none; background: transparent; padding: 1px 2px 6px 2px;
        color: rgba(186, 230, 253, 0.88); font-size: 9.5px; font-weight: 900;
        letter-spacing: 0.11em; text-transform: uppercase; cursor: pointer; text-align: left;
      }
      .lbg-ios-card-head.static { cursor: default; }
      .lbg-ios-card-head .chev {
        display: inline-flex; opacity: 0.65; transition: transform 0.24s cubic-bezier(0.22, 1.2, 0.36, 1);
      }
      .lbg-ios-card.collapsed .lbg-ios-card-head { padding-bottom: 1px; }
      .lbg-ios-card.collapsed .lbg-ios-card-head .chev { transform: rotate(-90deg); }
      .lbg-ios-card-body {
        display: grid; grid-template-rows: 1fr;
        transition: grid-template-rows 0.26s cubic-bezier(0.22, 1.15, 0.36, 1), opacity 0.20s ease;
      }
      .lbg-ios-card.collapsed .lbg-ios-card-body { grid-template-rows: 0fr; opacity: 0; }
      .lbg-ios-card-inner { overflow: hidden; }
      .lbg-ios-rows { display: flex; flex-direction: column; gap: 2px; }
      .lbg-ios-row {
        width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 6px 7px; border-radius: 10px; border: 1px solid transparent;
        background: transparent; color: #f1f6ff; text-align: left; cursor: pointer;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.14s ease;
      }
      .lbg-ios-row:hover {
        background: rgba(255, 255, 255, 0.065);
        border-color: rgba(255, 255, 255, 0.09);
      }
      .lbg-ios-row:active { transform: scale(0.99); }
      .lbg-ios-meta { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
      .lbg-ios-name { font-size: 11.5px; font-weight: 650; color: #f6f9ff; line-height: 1.2; }
      .lbg-ios-sub {
        font-size: 9.5px; color: rgba(203, 218, 246, 0.56); line-height: 1.2;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-ios-track {
        position: relative; width: 34px; height: 19px; border-radius: 999px; flex-shrink: 0;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.42);
        transition: background 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
      }
      .lbg-ios-knob {
        position: absolute; top: 1.5px; left: 1.5px; width: 14px; height: 14px; border-radius: 999px;
        background: #ffffff;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);
        transition: transform 0.26s cubic-bezier(0.22, 1.32, 0.36, 1), width 0.16s ease;
      }
      .lbg-ios-row:active .lbg-ios-knob { width: 17px; }
      .lbg-ios-row.on .lbg-ios-track {
        background: linear-gradient(135deg, #ff2a85, #00e5ff);
        border-color: rgba(0, 245, 255, 0.72);
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-ios-row.on .lbg-ios-knob { transform: translateX(15px); }
      .lbg-ios-row.on:active .lbg-ios-knob { transform: translateX(12px); }
      .lbg-ios-actions-bar {
        display: flex; flex-wrap: wrap; gap: 5px; margin-top: 7px;
      }
      .lbg-ios-pill-btn {
        height: 25px; padding: 0 10px; border-radius: 999px; cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.10), rgba(0, 245, 255, 0.06));
        color: #e4f7ff; font-size: 10.5px; font-weight: 700;
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s cubic-bezier(0.22, 1.25, 0.36, 1), box-shadow 0.16s ease;
      }
      .lbg-ios-pill-btn:hover {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.26), rgba(0, 245, 255, 0.22));
        border-color: rgba(0, 245, 255, 0.72); color: #ffffff; transform: translateY(-1px);
      }
      .lbg-ios-pill-btn:active { transform: scale(0.94); }
      .lbg-ios-pill-btn.accent {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.34), rgba(0, 245, 255, 0.28));
        border-color: rgba(0, 245, 255, 0.78); color: #ffffff;
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.24);
      }
      #ag-lbg-island-menu .lbg-seg { margin-bottom: 8px; }
      #ag-lbg-island-menu .lbg-slider { margin-bottom: 7px; }
      #ag-lbg-island-menu .lbg-slider:last-child { margin-bottom: 0; }
      #ag-lbg-island-menu .lbg-upd-box {
        font-size: 10.5px; padding: 7px 9px; border-radius: 10px; margin-bottom: 7px;
        background: rgba(8, 12, 26, 0.45); border: 1px solid rgba(255, 255, 255, 0.10);
        color: rgba(226, 238, 255, 0.86); line-height: 1.35;
      }
      #ag-lbg-island-menu::before {
        content: '';
        position: absolute; top: 0; left: 14px; right: 14px; height: 2px; border-radius: 99px;
        background: linear-gradient(90deg, transparent, #ff2a85 18%, #ffbe0b 38%, #00f5ff 58%, #c084fc 78%, transparent);
        background-size: 200% 100%;
        animation: lbgImEdgeFlow 6.5s linear infinite;
        opacity: 0.92; pointer-events: none; z-index: 3;
      }
      #ag-lbg-island-menu::after {
        content: '';
        position: absolute; left: 0; right: 0; top: 0; height: 22%;
        background: linear-gradient(180deg, transparent, rgba(0, 245, 255, 0.18) 45%, rgba(255, 42, 133, 0.18) 55%, transparent);
        opacity: 0; pointer-events: none; z-index: 4;
      }
      #ag-lbg-island-menu.scanning::after {
        animation: lbgImScan 1.15s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      #ag-lbg-island-menu.mask-pulse {
        animation: lbgImMaskPulse 0.65s ease-out;
      }
      #ag-lbg-island-menu.open {
        opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1);
        transition-delay: 0s;
        backdrop-filter: blur(28px) saturate(2.15);
        -webkit-backdrop-filter: blur(28px) saturate(2.15);
      }
      .lbg-im-morph-up { display: inline-block; animation: lbgImMorphUp 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both; }
      .lbg-im-morph-down { display: inline-block; animation: lbgImMorphDown 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both; }
      .lbg-im-sort-flip svg { animation: lbgImSortFlip 0.42s cubic-bezier(0.22, 1.2, 0.36, 1); }
      .lbg-im-cipher {
        color: #8af9ff !important;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.65);
        font-family: "Consolas", monospace;
        letter-spacing: 0.02em;
      }
      .lbg-im-email.copied {
        color: #6ee7b7 !important;
        background: rgba(16, 185, 129, 0.20) !important;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.28);
        font-weight: 700;
      }
      .lbg-im-mbtn.pop-act { animation: lbgImMaskPop 0.34s cubic-bezier(0.22, 1.28, 0.36, 1); }
      .lbg-im-masks-left img.flip { animation: agLbgIslandCoinFlip 0.50s cubic-bezier(0.22, 1.18, 0.36, 1); }
      .lbg-im-quickbar {
        display: flex; align-items: center; gap: 5px;
        margin-top: 9px; padding-top: 8px;
        border-top: 1px solid rgba(255, 255, 255, 0.10);
      }
      .lbg-im-qchip {
        flex: 0 0 auto; height: 26px; padding: 0 9px; border-radius: 99px;
        border: 1px solid rgba(255, 255, 255, 0.15);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
        color: rgba(232, 242, 255, 0.86); font-size: 10px; font-weight: 750; letter-spacing: 0.02em;
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        cursor: pointer; min-width: 0; overflow: hidden;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s cubic-bezier(0.22, 1.25, 0.36, 1), box-shadow 0.18s ease, color 0.16s ease;
      }
      .lbg-im-qchip.grow { flex: 1 1 auto; justify-content: flex-start; padding: 0 9px; }
      .lbg-im-qchip.icon-sq { width: 26px; padding: 0; }
      .lbg-im-qchip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-im-qchip:hover {
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.20), rgba(255, 42, 133, 0.16));
        border-color: rgba(0, 245, 255, 0.62); color: #ffffff; transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), 0 0 12px rgba(0, 245, 255, 0.22);
      }
      .lbg-im-qchip:active { transform: scale(0.93); }
      .lbg-im-qchip.on {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.30), rgba(0, 245, 255, 0.24));
        border-color: rgba(0, 245, 255, 0.78); color: #ffffff;
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-im-qchip.focus-on {
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.32), rgba(99, 102, 241, 0.26));
        border-color: rgba(56, 189, 248, 0.80); color: #e0f2fe;
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.30);
      }
      .lbg-im-status-strip {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        margin: -3px 2px 8px 2px; padding: 4px 8px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.08);
        font-family: "Consolas", monospace; font-size: 9.5px; font-weight: 700; letter-spacing: 0.03em;
        color: rgba(216, 232, 255, 0.78);
      }
      .lbg-im-status-left { display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
      .lbg-im-status-dot {
        width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        background: var(--lbg-act-c, #34d399); box-shadow: 0 0 8px var(--lbg-act-c, #34d399);
      }
      .lbg-im-status-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-im-status-right { color: rgba(165, 243, 252, 0.75); flex-shrink: 0; }
      .lbg-im-alias-form { animation: lbgImAliasIn 0.24s cubic-bezier(0.22, 1.2, 0.36, 1) both; }
      .lbg-im-del { transition: opacity 0.14s ease, background 0.18s ease, border-color 0.18s ease, transform 0.18s cubic-bezier(0.22, 1.25, 0.36, 1), padding 0.22s cubic-bezier(0.22, 1.2, 0.36, 1), min-width 0.22s cubic-bezier(0.22, 1.2, 0.36, 1) !important; }
      .lbg-im-del.armed { animation: lbgImArmedPulse 1.2s ease-in-out infinite; }
      .lbg-im-head {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 10px; padding: 0 2px;
      }
      .lbg-im-title {
        font-size: 11px; font-weight: 900; font-style: italic; letter-spacing: 0.13em;
        color: #fff2ff;
        text-shadow: -1px -0.5px 0 rgba(0, 245, 255, 0.65), 1.5px 1.5px 0 rgba(217, 70, 239, 0.72);
      }
      .lbg-im-actions { display: inline-flex; gap: 4px; align-items: center; }
      .lbg-im-save {
        border: 1px solid rgba(255, 255, 255, 0.20);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.11), rgba(0, 245, 255, 0.07));
        color: #b5f8ff; border-radius: 999px; height: 24px; padding: 0 9px; font-size: 10px; font-weight: 700; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24);
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s cubic-bezier(0.22, 1.3, 0.36, 1), box-shadow 0.16s ease, color 0.15s ease;
      }
      .lbg-im-save svg { display: block; flex-shrink: 0; }
      .lbg-im-save.icon-only { padding: 0; width: 25px; }
      .lbg-im-save.active-ctl {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 245, 255, 0.24));
        border-color: rgba(0, 245, 255, 0.74); color: #fff;
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-im-save.spinning svg { animation: lbgImSpin 0.8s linear infinite; }
      .lbg-im-save:hover {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 245, 255, 0.24));
        border-color: rgba(0, 245, 255, 0.78); color: #fff; transform: translateY(-1px);
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.38);
      }
      .lbg-im-save:active { transform: scale(0.93); }
      .lbg-im-list {
        display: flex; flex-direction: column; gap: 8px; max-height: 360px; overflow-y: auto; padding: 2px 2px 2px 0;
      }
      .lbg-im-list::-webkit-scrollbar { width: 4px; }
      .lbg-im-list::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.22); border-radius: 99px; }
      .lbg-im-card {
        position: relative; overflow: hidden;
        display: flex; align-items: stretch; gap: 10px;
        padding: 10px 11px; border-radius: 15px;
        --spot-c: rgba(0, 245, 255, 0.20);
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.095), rgba(255, 255, 255, 0.025));
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
        cursor: pointer; will-change: transform;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.20s cubic-bezier(0.22, 1.2, 0.36, 1), box-shadow 0.20s ease;
      }
      .lbg-im-card.stagger-in {
        animation: lbgImCardIn 0.30s cubic-bezier(0.22, 1.15, 0.36, 1) calc(var(--idx, 0) * 38ms) both;
      }
      .lbg-im-card::before {
        content: '';
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
        background: radial-gradient(210px circle at var(--mx, 50%) var(--my, 50%), var(--spot-c), transparent 68%);
        opacity: 0; transition: opacity 0.22s ease;
      }
      .lbg-im-card:hover::before { opacity: 1; }
      .lbg-im-card.tier-ultra { --spot-c: rgba(255, 198, 52, 0.24); }
      .lbg-im-card.tier-pro { --spot-c: rgba(0, 245, 255, 0.22); }
      .lbg-im-card.tier-teams { --spot-c: rgba(167, 139, 250, 0.22); }
      .lbg-im-card.best-pick:not(.active) {
        --spot-c: rgba(52, 211, 153, 0.24);
        border-color: rgba(52, 211, 153, 0.48);
        animation: lbgImBestGlow 3.2s ease-in-out infinite;
      }
      .lbg-im-card.best-pick.stagger-in:not(.active) {
        animation: lbgImCardIn 0.30s cubic-bezier(0.22, 1.15, 0.36, 1) calc(var(--idx, 0) * 38ms) both, lbgImBestGlow 3.2s ease-in-out 0.35s infinite;
      }
      .lbg-im-card:hover {
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.145), rgba(0, 245, 255, 0.08));
        border-color: rgba(0, 245, 255, 0.58);
        transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-1.5px);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), 0 0 16px rgba(0, 245, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.30);
      }
      .lbg-im-card:not(.active):active {
        transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(0.982);
        transition-duration: 0.08s;
      }
      .lbg-im-card.active {
        --spot-c: rgba(255, 42, 133, 0.24);
        padding-left: 13px;
        background: linear-gradient(130deg, rgba(255, 42, 133, 0.22), rgba(140, 40, 255, 0.15) 52%, rgba(0, 245, 255, 0.15));
        border-color: rgba(255, 42, 133, 0.66);
        box-shadow: 0 6px 22px rgba(255, 42, 133, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.32);
        cursor: default;
      }
      .lbg-im-card.active:hover {
        border-color: rgba(255, 42, 133, 0.80);
        transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
      }
      .lbg-im-active-rail {
        position: absolute; left: 0; top: 9px; bottom: 9px; width: 3px; border-radius: 0 99px 99px 0;
        background: linear-gradient(180deg, #ff2a85, #ffbe0b 52%, #00f5ff);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.78);
        pointer-events: none; z-index: 2;
      }
      .lbg-im-ripple {
        position: absolute; border-radius: 50%; pointer-events: none; z-index: 1;
        width: 240px; height: 240px;
        background: radial-gradient(circle, rgba(0, 245, 255, 0.45) 0%, rgba(255, 42, 133, 0.22) 45%, transparent 72%);
        animation: lbgImRipple 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .lbg-im-avatar {
        position: relative; width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0; align-self: flex-start;
        margin-top: 1px; overflow: hidden; z-index: 1;
        display: flex; align-items: center; justify-content: center;
        font-size: 12px; font-weight: 850; letter-spacing: 0.02em; color: #fff;
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.38), rgba(140, 40, 255, 0.44));
        border: 1.5px solid rgba(255, 255, 255, 0.26);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.36);
        transition: transform 0.22s cubic-bezier(0.22, 1.3, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
      }
      .lbg-im-card:hover .lbg-im-avatar { transform: scale(1.06); }
      .lbg-im-avatar.ultra {
        background: linear-gradient(135deg, rgba(255, 190, 11, 0.52), rgba(255, 42, 133, 0.54));
        border-color: rgba(255, 214, 102, 0.78);
        box-shadow: 0 0 12px rgba(255, 190, 11, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.45);
      }
      .lbg-im-avatar.pro {
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.40), rgba(59, 130, 246, 0.52));
        border-color: rgba(56, 189, 248, 0.70);
      }
      .lbg-im-avatar.teams {
        background: linear-gradient(135deg, rgba(167, 139, 250, 0.46), rgba(217, 70, 239, 0.48));
        border-color: rgba(196, 181, 253, 0.70);
      }
      .lbg-im-avatar-fb { position: relative; z-index: 1; text-shadow: 0 1px 4px rgba(0,0,0,0.6); user-select: none; }
      .lbg-im-avatar img {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 50%;
        z-index: 2; opacity: 0; transition: opacity 0.22s ease;
      }
      .lbg-im-avatar img.loaded { opacity: 1; }
      .lbg-im-body { position: relative; z-index: 1; flex: 1; min-width: 0; }
      .lbg-im-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 2px; }
      .lbg-im-ident { display: flex; align-items: center; gap: 5px; min-width: 0; flex: 1; }
      .lbg-im-name { font-size: 12.5px; font-weight: 780; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 1px 6px rgba(0,0,0,0.6); }
      .lbg-im-subname { font-size: 9.5px; color: rgba(210, 224, 248, 0.52); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex-shrink: 1; }
      .lbg-im-right { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .lbg-im-tier {
        position: relative; overflow: hidden;
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; letter-spacing: 0.05em;
        padding: 1.5px 6px; border-radius: 99px; flex-shrink: 0; line-height: 1.25;
      }
      .lbg-im-tier.ultra {
        background: linear-gradient(135deg, rgba(255, 190, 11, 0.30), rgba(255, 42, 133, 0.30));
        border: 1px solid rgba(255, 210, 92, 0.78); color: #ffeb99;
        box-shadow: 0 0 12px rgba(255, 190, 11, 0.28);
      }
      .lbg-im-tier.ultra::after {
        content: '';
        position: absolute; top: -2px; bottom: -2px; width: 18px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
        animation: lbgImFoil 3.8s ease-in-out infinite;
        pointer-events: none;
      }
      .lbg-im-tier.pro {
        background: rgba(0, 245, 255, 0.16); border: 1px solid rgba(56, 189, 248, 0.64); color: #8af9ff;
      }
      .lbg-im-tier.teams {
        background: rgba(167, 139, 250, 0.20); border: 1px solid rgba(167, 139, 250, 0.62); color: #ddd6fe;
      }
      .lbg-im-tier.free {
        background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.22); color: rgba(226, 232, 240, 0.72);
      }
      .lbg-im-tier.dropped {
        background: rgba(244, 63, 94, 0.24); border: 1px solid rgba(251, 113, 133, 0.72); color: #fecdd3;
      }
      .lbg-im-badge {
        display: inline-flex; align-items: center; gap: 4px;
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; padding: 1.5px 6.5px; border-radius: 99px; flex-shrink: 0;
        background: rgba(52, 211, 153, 0.18); border: 1px solid rgba(52, 211, 153, 0.58); color: #6ee7b7;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.24);
      }
      .lbg-im-live-dot {
        width: 5px; height: 5px; border-radius: 50%; background: #34d399; flex-shrink: 0;
        animation: lbgImLiveDot 2.1s ease-out infinite;
      }
      .lbg-im-badge.best {
        background: rgba(16, 185, 129, 0.20); border-color: rgba(52, 211, 153, 0.68); color: #6ee7b7;
      }
      .lbg-im-badge.pending {
        background: rgba(251, 191, 36, 0.16); border-color: rgba(251, 191, 36, 0.48); color: #fde68a;
        box-shadow: none;
      }
      .lbg-im-badge.expired {
        background: rgba(244, 63, 94, 0.22); border-color: rgba(251, 113, 133, 0.68); color: #fda4af;
        box-shadow: none;
      }
      .lbg-im-time { font-size: 9.5px; color: rgba(210, 224, 248, 0.58); flex-shrink: 0; }
      .lbg-im-meta-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 7px; min-height: 18px;
      }
      .lbg-im-email {
        font-size: 10.5px; color: rgba(220, 232, 255, 0.70); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        cursor: copy; border-radius: 5px; padding: 0 3px; margin-left: -3px;
        transition: color 0.14s ease, background 0.14s ease;
      }
      .lbg-im-email:hover { color: #9ff8ff; background: rgba(0, 245, 255, 0.12); }
      .lbg-im-card-tools { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .lbg-im-go-pill {
        display: inline-flex; align-items: center; gap: 3px;
        height: 18px; padding: 0 7px; border-radius: 99px;
        font-size: 9px; font-weight: 800; letter-spacing: 0.03em; color: #05131a;
        background: linear-gradient(135deg, #67e8f9, #34d399);
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.42);
        opacity: 0; transform: translateX(6px) scale(0.92); pointer-events: none;
        transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.22, 1.25, 0.36, 1);
      }
      .lbg-im-card:not(.active):hover .lbg-im-go-pill { opacity: 1; transform: translateX(0) scale(1); }
      .lbg-im-card.del-armed .lbg-im-go-pill { display: none; }
      .lbg-im-edit {
        height: 18px; width: 18px; padding: 0; border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(14, 16, 28, 0.62);
        color: rgba(220, 232, 255, 0.80); line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transition: opacity 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.14s ease;
      }
      .lbg-im-card:hover .lbg-im-edit, .lbg-im-edit:focus-visible { opacity: 1; }
      .lbg-im-edit:hover { border-color: #00f5ff; color: #fff; transform: scale(1.08); }
      .lbg-im-alias-form {
        display: flex; align-items: center; gap: 4px; margin: 3px 0 6px 0;
      }
      .lbg-im-alias-input {
        flex: 1; min-width: 0; height: 24px; padding: 0 8px; border-radius: 8px;
        border: 1px solid rgba(0, 245, 255, 0.55); background: rgba(8, 12, 24, 0.86);
        color: #fff; font-size: 11px; outline: none;
      }
      .lbg-im-alias-btn {
        height: 24px; padding: 0 8px; border-radius: 8px; font-size: 10px; font-weight: 700; cursor: pointer;
        border: 1px solid rgba(0, 245, 255, 0.55); background: rgba(0, 245, 255, 0.16); color: #9ff8ff;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .lbg-im-alias-btn.cancel {
        border-color: rgba(255, 255, 255, 0.22); background: rgba(255, 255, 255, 0.08); color: #ddd;
      }
      .lbg-im-qgroups { display: flex; flex-direction: column; gap: 6px; }
      .lbg-im-quotas {
        display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 12px; font-size: 10px; font-weight: 700;
      }
      .lbg-im-quotas.with-tag { grid-template-columns: 28px 1fr 1fr; gap: 8px; }
      .lbg-im-qtag {
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; letter-spacing: 0.04em;
        min-width: 26px; text-align: center; padding: 2px 4px; border-radius: 6px;
        background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.34); color: #9ff8ff;
      }
      .lbg-im-qtag.cla {
        background: rgba(217, 70, 239, 0.16); border-color: rgba(217, 70, 239, 0.38); color: #f5d0fe;
      }
      .lbg-im-q { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
      .lbg-im-qrow { display: flex; align-items: center; justify-content: space-between; gap: 4px; white-space: nowrap; }
      .lbg-im-qlbl { opacity: 0.56; font-weight: 650; font-size: 9.5px; letter-spacing: 0.02em; }
      .lbg-im-qval { font-variant-numeric: tabular-nums; transition: color 0.2s ease; }
      .lbg-im-qval.ok { color: #7ef9ff; }
      .lbg-im-qval.mid { color: #fde68a; }
      .lbg-im-qval.low { color: #fda4af; }
      .lbg-im-qval.ready { color: #6ee7b7; }
      .lbg-im-qval.urgent { animation: lbgImUrgent 2.2s ease-in-out infinite; }
      .lbg-im-qval.flash { animation: lbgImValFlash 0.72s ease-out; }
      .lbg-im-qbar { position: relative; width: 100%; height: 4px; }
      .lbg-im-qtrack {
        position: relative; width: 100%; height: 4px; border-radius: 99px;
        background: rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.42);
        overflow: hidden;
      }
      .lbg-im-qtrack > i {
        position: relative; display: block; height: 100%; border-radius: inherit; overflow: hidden;
        transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-im-qtrack > i::before {
        content: '';
        position: absolute; inset: 0; width: 42%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
        animation: lbgImShimmer 2.8s ease-in-out infinite;
      }
      .lbg-im-qbar.ok .lbg-im-qtrack > i { background: linear-gradient(90deg, #0ea5e9, #38bdf8 55%, #a5f3fc); box-shadow: 0 0 8px rgba(56, 189, 248, 0.65); }
      .lbg-im-qbar.mid .lbg-im-qtrack > i { background: linear-gradient(90deg, #f59e0b, #fbbf24 55%, #fef08a); box-shadow: 0 0 8px rgba(251, 191, 36, 0.55); }
      .lbg-im-qbar.low .lbg-im-qtrack > i { background: linear-gradient(90deg, #e11d48, #ff2a85 55%, #fda4af); box-shadow: 0 0 8px rgba(255, 42, 133, 0.65); }
      .lbg-im-qbar.ready .lbg-im-qtrack > i { background: linear-gradient(90deg, #10b981, #34d399 55%, #a7f3d0); box-shadow: 0 0 8px rgba(52, 211, 153, 0.68); }
      .lbg-im-qspark {
        position: absolute; top: 50%; width: 5px; height: 5px; border-radius: 50%;
        transform: translate(-50%, -50%); pointer-events: none;
        background: #ffffff;
      }
      .lbg-im-qbar.ok .lbg-im-qspark { box-shadow: 0 0 6px 1px #7ef9ff; }
      .lbg-im-qbar.mid .lbg-im-qspark { box-shadow: 0 0 6px 1px #fde68a; }
      .lbg-im-qbar.low .lbg-im-qspark { box-shadow: 0 0 6px 1px #ff2a85; }
      .lbg-im-qbar.ready .lbg-im-qspark { box-shadow: 0 0 6px 1px #6ee7b7; }
      .lbg-im-del {
        height: 18px; min-width: 18px; padding: 0 4px; border-radius: 99px;
        border: 1px solid rgba(255, 255, 255, 0.20); background: rgba(14, 16, 28, 0.68);
        color: rgba(255, 255, 255, 0.84); font-size: 9.5px; font-weight: 700; line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transition: opacity 0.14s ease, background 0.14s ease, border-color 0.14s ease, transform 0.14s ease;
      }
      .lbg-im-card:not(.active):hover .lbg-im-del, .lbg-im-del.armed { opacity: 1; }
      .lbg-im-del:hover { background: rgba(255, 42, 133, 0.48); border-color: #ff2a85; color: #fff; transform: scale(1.06); }
      .lbg-im-del.armed {
        background: linear-gradient(135deg, #e11d48, #ff2a85); border-color: #fda4af; color: #fff;
        font-size: 8.5px; padding: 0 7px; letter-spacing: 0.03em;
        box-shadow: 0 0 12px rgba(244, 63, 94, 0.52);
      }
      #ag-lbg-blank-guard {
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 2147483150;
        padding: 14px 20px; border-radius: 16px; display: flex; align-items: center; gap: 12px;
        background: linear-gradient(140deg, rgba(16, 20, 38, 0.82), rgba(34, 14, 48, 0.84));
        backdrop-filter: blur(20px) saturate(1.8); border: 1px solid rgba(255, 42, 133, 0.45);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.62); color: #fff; font-size: 13px; font-weight: 600;
      }
      #ag-lbg-blank-guard button {
        border: 1px solid #00f5ff; background: linear-gradient(135deg, rgba(255, 42, 133, 0.55), rgba(0, 245, 255, 0.45));
        color: #fff; border-radius: 10px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      /* === 9. SHIFT TAB: POMODORO TIMER + PROMPT HISTORY RING === */
      .lbg-pomo-hero {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 10px 12px; border-radius: 13px; margin-bottom: 8px;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.14), rgba(0, 245, 255, 0.12));
        border: 1px solid rgba(255, 255, 255, 0.15);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
      }
      .lbg-pomo-hero.is-break {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.18), rgba(0, 245, 255, 0.14));
        border-color: rgba(52, 211, 153, 0.48);
      }
      .lbg-pomo-hero.is-running {
        border-color: rgba(0, 245, 255, 0.56);
        box-shadow: 0 0 16px rgba(0, 245, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24);
      }
      .lbg-pomo-left { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .lbg-pomo-phase {
        font-family: "Consolas", "Cascadia Mono", monospace; font-size: 9.5px; font-weight: 900;
        letter-spacing: 0.1em; text-transform: uppercase; color: #7ef9ff;
      }
      .lbg-pomo-hero.is-break .lbg-pomo-phase { color: #6ee7b7; }
      .lbg-pomo-clock {
        font-family: "Consolas", "Cascadia Mono", monospace; font-size: 26px; font-weight: 900;
        line-height: 1.05; letter-spacing: 0.04em; color: #ffffff; font-variant-numeric: tabular-nums;
        text-shadow: 0 0 14px rgba(0, 245, 255, 0.35);
      }
      .lbg-pomo-meta { font-size: 10px; color: rgba(214, 228, 255, 0.68); }
      .lbg-pomo-ctrls { display: flex; flex-direction: column; gap: 5px; align-items: flex-end; }
      .lbg-pomo-btn-row { display: flex; gap: 5px; }
      .lbg-pomo-progress {
        width: 100%; height: 4px; border-radius: 99px; background: rgba(255, 255, 255, 0.11);
        overflow: hidden; margin-bottom: 8px;
      }
      .lbg-pomo-progress > i {
        display: block; height: 100%; border-radius: inherit;
        background: linear-gradient(90deg, #ff2a85, #ffbe0b 52%, #00f5ff);
        transition: width 0.5s linear;
      }
      .lbg-pomo-hero.is-break + .lbg-pomo-progress > i {
        background: linear-gradient(90deg, #10b981, #34d399 55%, #67e8f9);
      }
      .lbg-ph-search-row { display: flex; align-items: center; gap: 6px; margin-bottom: 7px; }
      .lbg-ph-search {
        flex: 1; min-width: 0; height: 27px; padding: 0 9px; border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(8, 11, 24, 0.64);
        color: #f4f8ff; font-size: 11px; outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease;
      }
      .lbg-ph-search:focus { border-color: #00f5ff; box-shadow: 0 0 10px rgba(0, 245, 255, 0.24); }
      .lbg-ph-list {
        display: flex; flex-direction: column; gap: 5px; max-height: 250px; overflow-y: auto; padding-right: 2px;
      }
      .lbg-ph-empty {
        padding: 12px 8px; text-align: center; font-size: 11px; color: rgba(214, 228, 255, 0.58);
      }
      .lbg-ph-item {
        display: flex; flex-direction: column; gap: 4px; padding: 7px 9px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.10);
        cursor: pointer; transition: background 0.15s ease, border-color 0.15s ease, transform 0.14s ease;
      }
      .lbg-ph-item:hover {
        background: rgba(0, 245, 255, 0.10); border-color: rgba(0, 245, 255, 0.45); transform: translateY(-1px);
      }
      .lbg-ph-item.pinned {
        border-color: rgba(250, 204, 21, 0.45); background: rgba(250, 204, 21, 0.08);
      }
      .lbg-ph-text {
        font-size: 11.2px; line-height: 1.38; color: #f1f5f9;
        display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
        word-break: break-word;
      }
      .lbg-ph-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        font-size: 9.5px; color: rgba(203, 213, 225, 0.58);
      }
      .lbg-ph-tools { display: inline-flex; align-items: center; gap: 4px; }
      .lbg-ph-btn {
        height: 19px; padding: 0 6px; border-radius: 6px; font-size: 9.5px; font-weight: 700;
        border: 1px solid rgba(255, 255, 255, 0.15); background: rgba(14, 18, 34, 0.65);
        color: rgba(226, 238, 255, 0.84); cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
      }
      .lbg-ph-btn:hover { border-color: #00f5ff; color: #fff; background: rgba(0, 245, 255, 0.18); }
      .lbg-ph-btn.pin.on { border-color: rgba(250, 204, 21, 0.72); color: #fde047; background: rgba(250, 204, 21, 0.16); }
      .lbg-ph-btn.del:hover { border-color: #ff2a85; background: rgba(255, 42, 133, 0.28); color: #fff; }

      /* === 13. v3.8.0 SLOT SPRING WIPE PREVIEW ("Before / After" Diagonal Curtain, Zero Disk I/O) === */
      #ag-lbg-slot-wipe {
        position: fixed;
        inset: 0;
        z-index: 2147483040;
        pointer-events: none;
        overflow: hidden;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      #ag-lbg-slot-wipe.open {
        opacity: 1;
      }
      #ag-lbg-slot-wipe .lbg-wipe-pane {
        position: absolute;
        inset: 0;
        overflow: hidden;
        clip-path: polygon(var(--wipe-top, 54%) 0%, 100% 0%, 100% 100%, var(--wipe-bot, 46%) 100%);
        will-change: clip-path;
      }
      #ag-lbg-slot-wipe.closing .lbg-wipe-pane {
        transition: clip-path 0.26s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-lbg-slot-wipe.closing {
        opacity: 0;
        transition: opacity 0.25s ease;
      }
      .lbg-wipe-base {
        position: absolute;
        inset: 0;
      }
      .lbg-wipe-media {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: scale(1.06) translateZ(0);
      }
      .lbg-wipe-orb {
        position: absolute;
        border-radius: 50%;
        opacity: 0.66;
      }
      .lbg-wipe-orb.o1 { width: 64vmax; height: 64vmax; top: -14%; left: -8%; }
      .lbg-wipe-orb.o2 { width: 60vmax; height: 60vmax; bottom: -16%; right: -10%; }
      .lbg-wipe-orb.o3 { width: 50vmax; height: 50vmax; top: 22%; left: 32%; }
      .lbg-wipe-scan {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.22) 0px, rgba(0, 0, 0, 0.22) 1px, transparent 1px, transparent 3px);
      }
      .lbg-wipe-scrim {
        position: absolute;
        inset: 0;
      }
      .lbg-wipe-tint {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(80% 70% at 85% 20%, color-mix(in srgb, var(--wipe-c1, #ff2a85) 26%, transparent), transparent 70%),
          radial-gradient(75% 70% at 35% 85%, color-mix(in srgb, var(--wipe-c2, #00f5ff) 24%, transparent), transparent 70%);
      }
      .lbg-wipe-laser {
        position: absolute;
        top: -8%;
        bottom: -8%;
        left: var(--wipe-pct, 50%);
        width: 2.5px;
        transform: translateX(-50%) rotate(4.6deg);
        background: linear-gradient(180deg, var(--wipe-c2, #00f5ff), #ffffff 50%, var(--wipe-c1, #ff2a85));
        box-shadow:
          0 0 14px var(--wipe-c2, #00f5ff),
          0 0 26px var(--wipe-c1, #ff2a85);
        will-change: left;
      }
      #ag-lbg-slot-wipe.closing .lbg-wipe-laser {
        transition: left 0.26s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      .lbg-wipe-badge {
        position: absolute;
        right: 26px;
        bottom: 28px;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 9px 14px;
        border-radius: 15px;
        background: linear-gradient(135deg, rgba(14, 18, 36, 0.86), rgba(34, 12, 48, 0.88));
        border: 1px solid color-mix(in srgb, var(--wipe-c1, #ff2a85) 65%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 20px color-mix(in srgb, var(--wipe-c2, #00f5ff) 28%, transparent);
        color: #f8fbff;
      }
      .lbg-wipe-badge img {
        width: 32px;
        height: 32px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(-1px 0 0 var(--wipe-c2, #00f5ff)) drop-shadow(1px 1px 0 var(--wipe-c1, #ff2a85));
      }
      .lbg-wipe-meta {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .lbg-wipe-slot {
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: 0.08em;
        color: #ffffff;
      }
      .lbg-wipe-sub {
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #8af9ff;
      }
      .lbg-wipe-curr-tag {
        position: absolute;
        left: 26px;
        bottom: 28px;
        padding: 6px 11px;
        border-radius: 99px;
        background: rgba(12, 16, 28, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.22);
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 9.5px;
        font-weight: 800;
        letter-spacing: 0.1em;
        color: rgba(232, 242, 255, 0.86);
      }
    `;
    document.head.appendChild(style);
  }

