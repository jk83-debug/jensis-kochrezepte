# Jensis Kochrezepte – Die BESTEN die WO gibt

Rezeptquelle für das Online-Kochbuch und die Android-App „Jensis Kochrezepte“.
Die App lädt neue Rezepte von hier (GitHub Pages) nach – ohne neue APK.

Gepflegt mit Claude. Rezepte von Freunden und Familie sind willkommen: einfach Jens schicken.

## Aufbau

- `index.html`, `rezepte.js`, `daten.js`, `bilder/` – das Kochbuch (gleicher Stand wie das Online-Kochbuch bei Claude)
- `version.json` – Stand-Nummer und sha256 jeder Datei; die App (ab 2.2) lädt beim Start nur geänderte Dateien
- `tools/version.py` – erzeugt `version.json` nach jeder Änderung

Im Browser: https://jk83-debug.github.io/jensis-kochrezepte/
