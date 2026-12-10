# Test-Checkliste

Am besten auf einem echten iPhone und einem Android-Gerät über die Netlify-Adresse, ergänzend am Rechner über `http://localhost:8000`.

## Daten übernehmen
- [ ] In der alten Claude-Version Backup **mit Belegfotos** erstellen.
- [ ] Neue App: Backup wiederherstellen („Alles ersetzen“). Buchungen, Missionen, Vermögen, Rang/XP, Badges und Belegfotos sind da.
- [ ] Rang und XP stimmen mit der alten Version überein.

## Buchungen (A)
- [ ] Buchung anlegen, auf Start antippen, Betrag/Typ/Kategorie/Datum/Notiz/Tags ändern, speichern.
- [ ] „Rückgängig“ im Toast stellt den alten Stand wieder her.
- [ ] Buchung löschen und rückgängig machen.
- [ ] Beleg ansehen, ersetzen, entfernen. Importierte Buchung bleibt „importiert“.
- [ ] Datum in Vormonat verschieben: Budget, Monats-Boss und Auswertung ziehen mit.

## Kategorien (B)
- [ ] Kategorie mit Buchungen löschen und in eine andere verschieben. Budgets/Auswertung/Bosse stimmen.
- [ ] Kategorie ohne Buchungen löschen. Letzte Kategorie eines Typs lässt sich nicht löschen.

## Fixkosten & Einnahmen (C)
- [ ] Gehalt ab diesem Monat ändern: Rang → XP-Verlauf zeigt für alte Monate dieselben Sparquoten.
- [ ] Jährliche Fixkosten anlegen: zählen nur im Fälligkeitsmonat (Auswertung, Prognose), Start zeigt „… pro Jahr · … /Monat zurücklegen“.
- [ ] Abo beenden: vergangene Monate unverändert. Abo-Hydra „Gekündigt“ setzt ein Enddatum.

## App-Sperre (D)
- [ ] PIN einschalten (zweimal eingeben), App neu öffnen: Sperrbildschirm, kein Inhalt sichtbar.
- [ ] Hintergrund-Timeout „Sofort“ und „1 Min.“ ausprobieren.
- [ ] 5× falsche PIN → 30 s Wartezeit, danach länger.
- [ ] Face ID / Fingerabdruck einrichten und entsperren.
- [ ] „PIN vergessen“ nur mit Testdaten: löscht alles, danach Backup wiederherstellen.

## Speicher (E)
- [ ] 30+ Belege speichern, ohne Speicherfehler. Einstellungen → Speicher zeigt Anzahl und Größe.
- [ ] App neu laden: alles noch da.

## Offline & PWA (F, G)
- [ ] Belegscan mit echten Kassenbons (Betrag, Datum, Händler, Kategorie). Vorschau prüfen.
- [ ] Einmal online scannen, dann **Flugmodus**: Beleg-Scan funktioniert offline.
- [ ] Flugmodus: App startet und funktioniert komplett (Eintragen, Auswertung, Bericht als PDF, Backup).
- [ ] Installation auf iPhone (Teilen → Zum Home-Bildschirm) und Android (Installieren). Icon und Name stimmen.
- [ ] Version in config.js erhöhen, `node tools/sync-config.mjs`, neu hochladen: Hinweis „Neue Version verfügbar“, nach „Jetzt neu laden“ läuft die neue Version.
- [ ] Dark Mode, Sounds, Animationen, Rechner, Prognose, Tags, CSV-Import/-Export wie vorher.
