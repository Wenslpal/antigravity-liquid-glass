
/* __AG_LIQUID_BG_PRELOAD_START__ */
try {
  const __lbgElectron = require('electron');
  if (__lbgElectron && __lbgElectron.contextBridge && __lbgElectron.ipcRenderer) {
    try {
      __lbgElectron.contextBridge.exposeInMainWorld('__agLiquidBg', {
        getState: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:get-state'),
        saveConfig: (patch) => __lbgElectron.ipcRenderer.invoke('liquid-bg:save-config', patch),
        pickMedia: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:pick-media'),
        getPathForFile: (file) => {
          try {
            if (__lbgElectron.webUtils && typeof __lbgElectron.webUtils.getPathForFile === 'function') {
              return __lbgElectron.webUtils.getPathForFile(file) || '';
            }
          } catch {}
          return '';
        },
        importMediaPath: (filePath) => __lbgElectron.ipcRenderer.invoke('liquid-bg:import-media-path', filePath),
        importMediaBytes: (payload) => __lbgElectron.ipcRenderer.invoke('liquid-bg:import-media-bytes', payload),
        deleteMedia: (filename) => __lbgElectron.ipcRenderer.invoke('liquid-bg:delete-media', filename),
        getUsage: (opts) => __lbgElectron.ipcRenderer.invoke('liquid-bg:get-usage', opts),
        getAccounts: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:get-accounts'),
        saveCurrentAccount: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:save-current-account'),
        refreshAllAccounts: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:refresh-all-accounts'),
        updateAccountMeta: (id, patch) => __lbgElectron.ipcRenderer.invoke('liquid-bg:update-account-meta', id, patch),
        switchAccount: (id) => __lbgElectron.ipcRenderer.invoke('liquid-bg:switch-account', id),
        addNewAccount: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:add-new-account'),
        deleteAccount: (id) => __lbgElectron.ipcRenderer.invoke('liquid-bg:delete-account', id),
        getLiveThoughts: (opts) => __lbgElectron.ipcRenderer.invoke('liquid-bg:get-live-thoughts', opts),
        getWorkspaceRadar: (opts) => __lbgElectron.ipcRenderer.invoke('liquid-bg:get-workspace-radar', opts),
        loadEffortSlider: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:load-effort-slider'),
        executeEffortSlider: async (code) => {
          try {
            if (!__lbgElectron.webFrame || typeof __lbgElectron.webFrame.executeJavaScript !== 'function') {
              return { ok: false, error: 'webFrame unavailable' };
            }
            let src = typeof code === 'string' && code.length > 0 ? code : '';
            let version = '';
            if (!src) {
              const loaded = await __lbgElectron.ipcRenderer.invoke('liquid-bg:load-effort-slider');
              if (!loaded || !loaded.ok || typeof loaded.code !== 'string' || !loaded.code) {
                return { ok: false, version: (loaded && loaded.version) || '0.0.0' };
              }
              src = loaded.code;
              version = String(loaded.version || '');
            }
            await __lbgElectron.webFrame.executeJavaScript(src);
            return { ok: true, version };
          } catch (err) {
            return { ok: false, error: String(err && err.message ? err.message : err) };
          }
        },
        checkEffortUpdate: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:check-effort-update'),
        applyEffortUpdate: (opts) => __lbgElectron.ipcRenderer.invoke('liquid-bg:apply-effort-update', opts),
        checkUpdate: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:check-update'),
        applyUpdate: (opts) => __lbgElectron.ipcRenderer.invoke('liquid-bg:apply-update', opts),
        relaunchAndPatch: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:relaunch-and-patch'),
        focusWindow: () => __lbgElectron.ipcRenderer.invoke('liquid-bg:focus-window'),
        onStateChanged: (callback) => {
          if (typeof callback !== 'function') return () => {};
          const handler = (_ev, payload) => {
            try { callback(payload); } catch {}
          };
          __lbgElectron.ipcRenderer.on('liquid-bg:state-changed', handler);
          return () => {
            try { __lbgElectron.ipcRenderer.removeListener('liquid-bg:state-changed', handler); } catch {}
          };
        },
        onUpdateStatus: (callback) => {
          if (typeof callback !== 'function') return () => {};
          const handler = (_ev, payload) => {
            try { callback(payload); } catch {}
          };
          __lbgElectron.ipcRenderer.on('liquid-bg:update-status', handler);
          return () => {
            try { __lbgElectron.ipcRenderer.removeListener('liquid-bg:update-status', handler); } catch {}
          };
        },
        onEffortUpdateStatus: (callback) => {
          if (typeof callback !== 'function') return () => {};
          const handler = (_ev, payload) => {
            try { callback(payload); } catch {}
          };
          __lbgElectron.ipcRenderer.on('liquid-bg:effort-update-status', handler);
          return () => {
            try { __lbgElectron.ipcRenderer.removeListener('liquid-bg:effort-update-status', handler); } catch {}
          };
        },
        onThoughtsPushed: (callback) => {
          if (typeof callback !== 'function') return () => {};
          const handler = (_ev, payload) => {
            try { callback(payload); } catch {}
          };
          __lbgElectron.ipcRenderer.on('liquid-bg:thoughts-pushed', handler);
          return () => {
            try { __lbgElectron.ipcRenderer.removeListener('liquid-bg:thoughts-pushed', handler); } catch {}
          };
        },
      });
    } catch {}
  }

  const __lbgInjectClient = async () => {
    try {
      if (!__lbgElectron || !__lbgElectron.webFrame || typeof __lbgElectron.webFrame.executeJavaScript !== 'function') return;
      const code = await __lbgElectron.ipcRenderer.invoke('liquid-bg:load-client');
      if (typeof code === 'string' && code.length > 0) {
        void __lbgElectron.webFrame.executeJavaScript(code);
      }
    } catch (err) {
      console.error('[LiquidBG] preload inject error:', err);
    }
  };

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', () => { void __lbgInjectClient(); }, { once: true });
    } else {
      void __lbgInjectClient();
    }
  }
} catch (err) {
  console.error('[LiquidBG] preload bootstrap error:', err);
}
/* __AG_LIQUID_BG_PRELOAD_END__ */
