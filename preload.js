const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('usApi', {
  // App & Config
  getConfig: () => ipcRenderer.invoke('app:getConfig'),
  saveConfig: (patch) => ipcRenderer.invoke('app:saveConfig', patch),
  selectDataFolder: () => ipcRenderer.invoke('app:selectDataFolder'),
  openDataFolder: () => ipcRenderer.invoke('app:openDataFolder'),
  getAppInfo: () => ipcRenderer.invoke('app:getInfo'),
  getLoginItem: () => ipcRenderer.invoke('app:getLoginItem'),
  setLoginItem: (enabled) => ipcRenderer.invoke('app:setLoginItem', Boolean(enabled)),
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),
  getFolderStats: () => ipcRenderer.invoke('data:getFolderStats'),
  exportBackupZip: () => ipcRenderer.invoke('data:exportBackupZip'),
  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  toggleMaximizeWindow: () => ipcRenderer.invoke('window:toggleMaximize'),
  closeWindow: () => ipcRenderer.invoke('window:close'),
  showWindow: () => ipcRenderer.invoke('window:show'),
  isWindowMaximized: () => ipcRenderer.invoke('window:isMaximized'),
  setWindowFullscreen: (flag) => ipcRenderer.invoke('window:setFullscreen', Boolean(flag)),
  isWindowFullscreen: () => ipcRenderer.invoke('window:isFullscreen'),
  getPathForFile: (file) => (webUtils?.getPathForFile ? webUtils.getPathForFile(file) : ''),
  onWindowMaximized: (callback) => {
    const handler = (_event, isMax) => callback(Boolean(isMax));
    ipcRenderer.on('window:maximized', handler);
    return () => ipcRenderer.removeListener('window:maximized', handler);
  },

  // Data Snapshot & Sync
  loadAllData: () => ipcRenderer.invoke('data:loadAll'),

  // People & Moods & Meta
  savePerson: (role, data) => ipcRenderer.invoke('data:savePerson', role, data),
  saveMood: (role, data) => ipcRenderer.invoke('data:saveMood', role, data),
  saveAnniversary: (data) => ipcRenderer.invoke('data:saveAnniversary', data),
  saveSharedTheme: (data) => ipcRenderer.invoke('data:saveTheme', data),

  // Chat (append-only & conflict-safe reactions)
  sendChatMessage: (payload) => ipcRenderer.invoke('chat:send', payload),
  deleteChatMessage: (id) => ipcRenderer.invoke('chat:delete', id),
  pickChatMedia: () => ipcRenderer.invoke('chat:pickMedia'),
  toggleChatReaction: (payload) => ipcRenderer.invoke('chat:toggleReaction', payload),

  // Memories & Media
  pickMediaFile: () => ipcRenderer.invoke('memories:pickMedia'),
  saveMemory: (payload) => ipcRenderer.invoke('memories:save', payload),
  deleteMemory: (id) => ipcRenderer.invoke('memories:delete', id),

  // Our Gallery & Theme Wallpaper
  pickGalleryPhotos: () => ipcRenderer.invoke('gallery:pickPhotos'),
  pickThemeBackground: () => ipcRenderer.invoke('theme:pickBackgroundImage'),
  saveGalleryItem: (payload) => ipcRenderer.invoke('gallery:save', payload),
  deleteGalleryItem: (id) => ipcRenderer.invoke('gallery:delete', id),

  // Doodles
  saveDoodle: (payload) => ipcRenderer.invoke('doodles:save', payload),
  deleteDoodle: (id) => ipcRenderer.invoke('doodles:delete', id),

  // Bucket List
  saveBucketItem: (payload) => ipcRenderer.invoke('bucket:save', payload),
  deleteBucketItem: (id) => ipcRenderer.invoke('bucket:delete', id),

  // Special Dates
  saveDateItem: (payload) => ipcRenderer.invoke('dates:save', payload),
  deleteDateItem: (id) => ipcRenderer.invoke('dates:delete', id),

  // Watch Together, Music & Mini Games
  pickWatchVideo: () => ipcRenderer.invoke('watch:pickVideo'),
  pickWatchSubtitle: () => ipcRenderer.invoke('watch:pickSubtitle'),
  listDisplaySources: () => ipcRenderer.invoke('watch:listDisplaySources'),
  setDisplaySource: (sourceId) => ipcRenderer.invoke('watch:setDisplaySource', sourceId),
  registerDroppedVideo: (filePath) => ipcRenderer.invoke('watch:registerVideoPath', filePath),
  saveMediaBuffer: (opts) => ipcRenderer.invoke('media:saveBuffer', opts),
  importMediaPath: (filePath) => ipcRenderer.invoke('media:importPath', filePath),
  saveMediaCopy: (relMedia, name) => ipcRenderer.invoke('media:saveCopy', relMedia, name),
  savePinnedMeta: (patch) => ipcRenderer.invoke('meta:savePinned', patch),
  saveEnvelope: (payload) => ipcRenderer.invoke('envelopes:save', payload),
  deleteEnvelope: (id) => ipcRenderer.invoke('envelopes:delete', id),
  saveLoveCard: (payload) => ipcRenderer.invoke('lovecards:save', payload),
  deleteLoveCard: (id) => ipcRenderer.invoke('lovecards:delete', id),
  saveMusicItem: (payload) => ipcRenderer.invoke('music:save', payload),
  pickAudioFiles: () => ipcRenderer.invoke('music:pickAudioFiles'),
  deleteMusicItem: (id) => ipcRenderer.invoke('music:delete', id),
  fetchMusicTitle: (url) => ipcRenderer.invoke('music:fetchTitle', url),
  saveGameState: (gameKey, stateObj) => ipcRenderer.invoke('games:save', gameKey, stateObj),

  // Tailscale & Direct HTTP Call Signaling + Zero-App Couple Room + Native Sync
  getTailscaleStatus: () => ipcRenderer.invoke('call:tailscaleStatus'),
  wakeTailscale: () => ipcRenderer.invoke('call:wakeTailscale'),
  getLanPeers: () => ipcRenderer.invoke('call:lanPeers'),
  getRoomState: () => ipcRenderer.invoke('call:roomState'),
  pingPartner: (ip, port) => ipcRenderer.invoke('call:pingPartner', ip, port),
  sendSignal: (ip, port, payload) => ipcRenderer.invoke('call:sendSignal', ip, port, payload),
  getSignalingState: () => ipcRenderer.invoke('call:serverState'),
  setCallPopout: (enabled) => ipcRenderer.invoke('call:setPopout', Boolean(enabled)),
  getSyncManifest: () => ipcRenderer.invoke('sync:getManifest'),
  exportSyncItems: (relPaths) => ipcRenderer.invoke('sync:exportItems', relPaths),
  applyIncomingSyncItems: (files) => ipcRenderer.invoke('sync:applyIncoming', files),
  httpSyncNow: (ip, port) => ipcRenderer.invoke('sync:httpSyncNow', ip, port),
  getUpdateStatus: (ip, port) => ipcRenderer.invoke('update:getStatus', ip, port),
  publishAppUpdate: () => ipcRenderer.invoke('update:publishLocal'),
  prepareAppUpdate: (ip, port) => ipcRenderer.invoke('update:prepare', ip, port),
  restartToInstallUpdate: () => ipcRenderer.invoke('update:restartAndInstall'),
  applyAppUpdate: (ip, port) => ipcRenderer.invoke('update:applyNow', ip, port),
  rollbackUiPatch: () => ipcRenderer.invoke('update:rollbackPatch'),

  // Events from main process
  onSignal: (callback) => {
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('call:signal', handler);
    return () => ipcRenderer.removeListener('call:signal', handler);
  },
  onRoomUpdate: (callback) => {
    const handler = (_event, info) => callback(info);
    ipcRenderer.on('call:roomUpdate', handler);
    return () => ipcRenderer.removeListener('call:roomUpdate', handler);
  },
  onDataChanged: (callback) => {
    const handler = (_event, info) => callback(info);
    ipcRenderer.on('data:changed', handler);
    return () => ipcRenderer.removeListener('data:changed', handler);
  },
  onUpdateProgress: (callback) => {
    const handler = (_event, info) => callback(info);
    ipcRenderer.on('update:progress', handler);
    return () => ipcRenderer.removeListener('update:progress', handler);
  }
});
