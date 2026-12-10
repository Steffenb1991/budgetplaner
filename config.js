/* Zentrale App-Konfiguration. Wird von der App (index.html) und vom Service Worker (sw.js) gelesen.
   Nach einer Änderung von NAME/SHORT_NAME einmal ausführen:  node tools/sync-config.mjs  (aktualisiert manifest.webmanifest und sw.js)
   Für ein Update: VERSION erhöhen (z. B. 1.0.1), Skript ausführen, Ordner neu hochladen. */
self.APP_CONFIG = {
  NAME: 'Level Up Finanzen',
  SHORT_NAME: 'Level Up',
  VERSION: '1.0.0',
  THEME_COLOR: '#2346ff',
  BACKGROUND_COLOR: '#2346ff'
};
