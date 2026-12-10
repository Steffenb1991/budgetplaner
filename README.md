# Level Up Finanzen

Spielerischer Finanzplaner als installierbare Web-App (PWA). Läuft komplett offline, alle Daten bleiben auf dem Gerät.
Ohne Build-Schritt: Die Dateien in diesem Ordner sind direkt die fertige App.

## Ordnerstruktur

```
index.html              Grundgerüst der Seite
styles.css              Design (inkl. Dark Mode)
app.js                  App-Logik
config.js               APP_NAME, Kurzname, Version, Farben (einzige Stelle zum Ändern)
manifest.webmanifest    Installationsdaten (wird aus config.js aktualisiert)
sw.js                   Service Worker (Offline-Cache, Update-Hinweis)
datenschutz.html        Platzhalter
impressum.html          Platzhalter
_headers                Cache-Regeln für Netlify
icons/                  icon.svg + icon-maskable.svg (Vorlagen) und die PNGs
fonts/                  Outfit (variable woff2, SIL Open Font License 1.1)
lib/jspdf/              jsPDF 2.5.2 (MIT)
lib/pdfjs/              pdf.js 3.11.174 inkl. Worker (Apache 2.0)
lib/tesseract/          Tesseract.js 7 inkl. Worker, Kern und deutschen Sprachdaten (Apache 2.0)
tools/sync-config.mjs   überträgt config.js ins Manifest und in sw.js
tools/make-icons.mjs    erzeugt die PNG-Icons aus den SVG-Vorlagen
TESTS.md                Test-Checkliste
```

## Lokal testen

Service Worker, Installation und Belegerkennung funktionieren nicht über `file://`. Starte im Projektordner einen kleinen Server:

```
python3 -m http.server 8000
```

(oder `npx serve .`) und öffne **http://localhost:8000**. `localhost` gilt für Browser als sicher, deshalb läuft dort alles wie online.

Auf dem Handy im selben WLAN testen: Die App braucht für Service Worker und Kamera **https**. Am einfachsten ist dafür ein Netlify-Deploy (siehe unten).

Hinweis: Jede Adresse (localhost, Netlify-Domain, …) hat ihren eigenen Speicher. Daten ziehst du mit einem Backup um.

## Deployment auf Netlify (Drag & Drop)

1. Auf https://app.netlify.com anmelden → **Add new site → Deploy manually**.
2. Den **ganzen Projektordner** (nicht nur index.html) in das Feld ziehen.
3. Fertig. Netlify liefert automatisch https. Unter *Site configuration → Change site name* kannst du die Adresse anpassen.

Update veröffentlichen: Version erhöhen (siehe unten), dann in Netlify unter **Deploys** den Ordner erneut hineinziehen.

## Installieren

**iPhone (Safari):** Seite öffnen → unten **Teilen** → **Zum Home-Bildschirm** → Hinzufügen. Die App zeigt dazu auch selbst einen Hinweis.

**Android (Chrome):** Seite öffnen → in der App auf **Installieren** tippen (oder Menü ⋮ → **App installieren**).

Nach dem ersten Öffnen funktioniert die App offline. Die Belegerkennung (ca. 5 MB) wird beim ersten Scan geladen, oder vorher unter Einstellungen → Belegerkennung → „offline verfügbar machen“.

## Daten aus der alten Claude-Version übernehmen

1. Alte Version (Claude-Artefakt) öffnen → Einstellungen → Backup erstellen → **Belegfotos mitsichern** einschalten.
2. Neue App öffnen → Einstellungen → Backup & Wiederherstellung → **Wiederherstellen** → Datei wählen → „Alles ersetzen“.

## APP_NAME und Version ändern

1. `config.js` öffnen und `NAME`, `SHORT_NAME` oder `VERSION` ändern.
2. Einmal ausführen (Node.js 18+): `node tools/sync-config.mjs`
   Das trägt Name und Farben ins Manifest ein und schreibt die Version in `sw.js`.
3. Ordner neu hochladen. Geöffnete Apps zeigen „Neue Version verfügbar – jetzt neu laden“.

**Bei jeder Änderung an Dateien die Version erhöhen**, sonst liefert der Service Worker weiter die alte Version aus dem Cache.

Der Name im Text des Sperrbildschirms, in PDFs und unter „Über die App“ kommt automatisch aus `config.js`. Den Text in `<title>` und `apple-mobile-web-app-title` in `index.html` bitte bei einer Umbenennung von Hand mitändern (iOS liest diese vor dem Start der App).

## Icons neu erzeugen

`icons/icon.svg` (normal) und `icons/icon-maskable.svg` (randlos, Motiv in der Sicherheitszone) bearbeiten, dann:

```
npm install sharp
node tools/make-icons.mjs
```

## Datenhaltung (für Entwickler)

- App-Stand `S` liegt in IndexedDB `lvlfin_data` (Store `state`, Schlüssel `main`), Belege als Blob im Store `receipts`. Zugriff nur über `store.*` in app.js.
- Fallback ohne IndexedDB: localStorage (`lvlfin`, `lvlfin_r_<id>`).
- Automatische Tagessicherungen: IndexedDB `lvlfin_bak`. App-Sperre: localStorage `lvlfin_lock` (bewusst nicht im Backup).
- Jede Datenänderung bekommt eine Migration in `migrate()` (aktuell Schema 2).
- Erweiterungspunkte für eine spätere Pro-Version: `SYNC.provider` (Cloud-Sync), `RECEIPT.engine` (KI-Belegscan), `window.FinanzappNative` (native Hülle: `saveFile`, `bio`).

## Später: Capacitor (App Stores)

Alle Pfade sind relativ, es gibt keine feste Domain und keine externen Aufrufe. Den Ordner als `webDir` in Capacitor eintragen.
In der nativen App ist der Service Worker überflüssig (Dateien liegen in der App), er stört aber nicht. Für Face ID/Fingerabdruck dann ein Biometrie-Plugin über `window.FinanzappNative.bio` anbinden, für Dateien `window.FinanzappNative.saveFile`.
