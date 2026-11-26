#!/usr/bin/env python3
"""Erzeugt version.json für das Online-Update der App (FEAT-07).

Aufruf: python3 tools/version.py <ordner>   (Ordner mit index.html, rezepte.js, daten.js, bilder/)
Erhöht „stand“ um 1 gegenüber einer vorhandenen version.json im Ordner.
Die App lädt nur Dateien, deren sha256 sich gegenüber ihrem Stand geändert hat.
"""
import hashlib, json, os, sys, datetime

MIN_APP = 13  # versionCode, ab dem dieser Stand läuft (nur erhöhen, wenn index.html eine neue Android-Brücke braucht)
d = sys.argv[1]
vp = os.path.join(d, "version.json")
alt = json.load(open(vp)) if os.path.exists(vp) else {"stand": 0}
files = ["index.html", "rezepte.js", "daten.js"] + sorted("bilder/" + f for f in os.listdir(os.path.join(d, "bilder")) if not f.startswith("."))
sha = {f: hashlib.sha256(open(os.path.join(d, f), "rb").read()).hexdigest() for f in files}
if alt.get("dateien") == sha and "--force" not in sys.argv:
    print("unverändert, stand", alt["stand"]); sys.exit(0)
neu = {"stand": alt.get("stand", 0) + 1, "datum": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), "minApp": MIN_APP, "dateien": sha}
json.dump(neu, open(vp, "w"), indent=1, ensure_ascii=False)
print("stand", neu["stand"], "-", len(files), "Dateien")
