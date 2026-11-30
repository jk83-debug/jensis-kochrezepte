// Rezeptsammlung – neue Rezepte einfach unten anfügen
window.REZEPTE = [
  {
    id: "dinkel-quarkbroetchen",
    tags: ["ofen", "vegetarisch"],
    titel: "Schnelle Dinkel-Quarkbrötchen",
    kategorie: "Brot & Brötchen",
    beschreibung: "Außen goldbraun, innen fluffig und in wenigen Minuten vorbereitet – ganz ohne Hefe und Gehzeit. Lieber etwas kleinere Brötchen, gewürzt mit Kräutersalz der Provence. Perfekt zum Frühstück, Abendbrot oder einfach zwischendurch.",
    bild: "bilder/dinkel-quarkbroetchen.jpg",
    hinzugefuegt: "2026-10-30",
    portionen: 10,
    portionEinheit: "Brötchen",
    arbeitszeit: "10 Min.",
    backzeit: "ca. 20 Min.",
    ofen: "180 °C",
    zutaten: [
      { menge: 300, einheit: "g", name: "Dinkelmehl (Type 630), alternativ Weizenmehl" },
      { menge: 500, einheit: "g", name: "Quark (Magerquark oder 20 % Fett)" },
      { menge: 1, einheit: "Päckchen", name: "Backpulver" },
      { menge: 1, einheit: "TL", name: "Kräutersalz der Provence (alternativ normales Salz)" },
      { menge: 2, einheit: "EL", name: "Körner zum Bestreuen, z. B. Sesam oder Kürbiskerne (optional)" }
    ],
    schritte: [
      { titel: "Ofen vorheizen", text: "Den Backofen auf 180 °C vorheizen und ein Backblech mit Backpapier auslegen." },
      { titel: "Teig kneten", text: "Mehl, Backpulver und Salz in einer Schüssel mischen. Den Quark dazugeben und alles mit den Knethaken des Handrührgeräts oder mit den Händen zu einem glatten Teig verkneten. Ist der Teig zu klebrig, noch etwas Mehl dazugeben." },
      { titel: "Brötchen formen", text: "Den Teig in 10 gleich große Stücke teilen und mit leicht bemehlten oder feuchten Händen zu eher kleinen Brötchen formen. Aufs Blech setzen, oben kreuzweise einschneiden, mit etwas Wasser bestreichen und nach Belieben mit Körnern bestreuen." },
      { titel: "Backen", text: "Die Brötchen auf mittlerer Schiene etwa 20 Minuten backen, bis sie goldbraun sind. Klingt es hohl, wenn man unten draufklopft, sind sie fertig." },
      { titel: "Abkühlen lassen", text: "Kurz auf einem Gitter abkühlen lassen. Am besten schmecken sie lauwarm." }
    ],
    tipps: [
      "Das Kräutersalz der Provence enthält oft Lavendel. Wer den Duft mag, gibt eine kleine Prise getrocknete Lavendelblüten dazu.",
      "Der Teig klebt anfangs etwas – das ist normal, einfach etwas Mehl nachgeben.",
      "Für mehr Geschmack 1 Ei, Kräuter, geriebenen Käse oder Körner direkt in den Teig geben.",
            "Als Brotlaib gebacken braucht der Teig etwa 40 bis 45 Minuten.",
      "Die Brötchen lassen sich gut einfrieren und kurz aufbacken."
    ]
  },
  {
    id: "ofen-kuerbissuppe",
    tags: ["ofen", "pfanne-topf", "vegetarisch"],
    titel: "Ofen-Kürbissuppe mit körnigem Frischkäse",
    kategorie: "Suppen & Eintöpfe",
    beschreibung: "Das Gemüse wird im Ofen geröstet und dann mit körnigem Frischkäse cremig püriert – herbstlich, aromatisch und mit extra Eiweiß.",
    bild: "bilder/ofen-kuerbissuppe.jpg",
    hinzugefuegt: "2026-10-30",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "15 Min.",
    backzeit: "ca. 20 + 30 Min.",
    ofen: "ca. 200 °C",
    zutaten: [
      { menge: 1, einheit: "", name: "Hokkaido-Kürbis" },
      { menge: 3, einheit: "", name: "Karotten (ca.)" },
      { menge: 1, einheit: "", name: "große Zwiebel" },
      { menge: 1, einheit: "", name: "Apfel" },
      { menge: 1, einheit: "Stück", name: "Ingwer (ca. 2–3 cm)" },
      { menge: 1, einheit: "Becher", name: "körniger Frischkäse (ca. 200 g)" },
      { menge: null, einheit: "nach Geschmack", name: "Mediterrane Gewürzmischung" },
      { menge: null, einheit: "etwas", name: "Olivenöl" },
      { menge: null, einheit: "nach Bedarf", name: "heiße Gemüsebrühe (ca. 500–750 ml)" },
      { menge: null, einheit: "optional", name: "Tomaten oder anderes Gemüse nach Wahl" }
    ],
    schritte: [
      { titel: "Kürbis vorgaren", text: "Den Backofen vorheizen (ca. 200 °C). Den ganzen Hokkaido-Kürbis zunächst für etwa 20 Minuten in den Ofen geben, damit er etwas weicher wird und sich leichter schneiden lässt. Anschließend entkernen und in kleine Stücke schneiden – die Schale kann beim Hokkaido einfach dranbleiben." },
      { titel: "Gemüse vorbereiten und würzen", text: "Karotten, Zwiebel, Apfel und Ingwer klein schneiden. Zusammen mit dem Kürbis auf einem Backblech oder in einer großen Auflaufform verteilen. Alles großzügig mit der mediterranen Gewürzmischung würzen und mit etwas Olivenöl beträufeln. Nach Wunsch Tomaten oder anderes Gemüse dazugeben." },
      { titel: "Rösten", text: "Das Gemüse für etwa 30 Minuten im Ofen rösten, bis es weich ist und schöne Röstaromen bekommen hat. Die genaue Zeit hängt davon ab, welches Gemüse du verwendest und ob der Kürbis vorher schon im Ofen war." },
      { titel: "Pürieren", text: "Alles in einen Mixer geben. Für die Extraportion Protein einen ganzen Becher körnigen Frischkäse und zunächst etwas heiße Gemüsebrühe dazugeben. Alles cremig pürieren und nach und nach weitere Brühe hinzufügen, bis die Suppe die gewünschte Konsistenz hat." },
      { titel: "Abschmecken und servieren", text: "Nach Geschmack nachwürzen und heiß servieren." }
    ],
    tipps: [
      "Der körnige Frischkäse macht die Suppe cremig und sorgt für extra Eiweiß.",
      "Lecker als Topping: geröstete Kürbiskerne, ein Klecks Frischkäse und etwas Olivenöl.",
      "Hält sich im Kühlschrank 2–3 Tage und lässt sich gut einfrieren."
    ]
  },
  {
    id: "haferflocken-quark-broetchen",
    tags: ["ofen", "vegetarisch"],
    titel: "Haferflocken-Quark-Brötchen mit Karotte",
    kategorie: "Brot & Brötchen",
    beschreibung: "Low-Carb-Brötchen ohne Mehl: Haferflocken, Skyr oder Quark und geraspelte Karotte machen sie schön saftig und dank viel Eiweiß lange satt. Ideal zum Frühstück.",
    bild: "bilder/haferflocken-quark-broetchen.jpg",
    hinzugefuegt: "2026-10-30",
    portionen: 4,
    portionEinheit: "Brötchen",
    arbeitszeit: "15 Min.",
    backzeit: "25–30 Min.",
    ofen: "180 °C Ober-/Unterhitze",
    zutaten: [
      { menge: 1, einheit: "", name: "Ei (Größe M)" },
      { menge: 120, einheit: "g", name: "Haferflocken (zart)" },
      { menge: 100, einheit: "g", name: "geraspelte Karotte" },
      { menge: 270, einheit: "g", name: "Skyr oder Magerquark" },
      { menge: 1, einheit: "Messerspitze", name: "Salz" },
      { menge: 2, einheit: "TL", name: "Backpulver" },
      { menge: null, einheit: "optional", name: "Sesam, Sonnenblumen- oder Kürbiskerne zum Bestreuen" }
    ],
    schritte: [
      { titel: "Ofen vorheizen", text: "Den Backofen auf 180 °C Ober-/Unterhitze vorheizen und ein Backblech mit Backpapier auslegen." },
      { titel: "Teig anrühren", text: "Die Karotte schälen und fein raspeln. Mit Ei, Haferflocken, Skyr bzw. Quark, Salz und Backpulver zu einem Teig vermengen. Der Teig ist recht klebrig – das ist so gewollt." },
      { titel: "Brötchen formen", text: "Aus dem Teig 4 Brötchen formen (am besten mit feuchten Händen) und auf das Blech setzen. Die Oberfläche mit einem Sägemesser leicht einschneiden und nach Wunsch mit Sesam oder Kernen bestreuen." },
      { titel: "Backen", text: "Die Brötchen ca. 25–30 Minuten backen, bis sie goldbraun sind." },
      { titel: "Abkühlen lassen", text: "Vor dem Essen etwas abkühlen lassen." }
    ],
    tipps: [
      "Nährwerte pro Brötchen: ca. 180 kcal, 23 g Kohlenhydrate, 13 g Eiweiß.",
      "Quark bzw. Skyr und Karotte machen die Brötchen saftig und dank viel Eiweiß lange sättigend.",
      "Mit feuchten Händen lässt sich der klebrige Teig leichter formen."
    ]
  },
  {
    id: "fitness-pizza-skyr",
    tags: ["ofen"],
    titel: "Fitness-Pizza mit Skyr",
    kategorie: "Hauptgerichte",
    beschreibung: "Eiweißreiche Blechpizza mit schnellem Skyr-Teig ohne Hefe – in 30 Minuten auf dem Tisch, belegt mit Salami, Schinken, Pilzen, Mais und Jalapeños.",
    bild: "bilder/fitness-pizza-skyr.jpg",
    hinzugefuegt: "2026-10-30",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "15 Min.",
    backzeit: "ca. 15 Min.",
    ofen: "220 °C Umluft",
    zutaten: [
      { gruppe: "Für den Teig" },
      { menge: 300, einheit: "g", name: "Dinkelmehl (alternativ Weizenmehl)" },
      { menge: 1, einheit: "Päckchen", name: "Backpulver" },
      { menge: 1, einheit: "TL", name: "Salz" },
      { menge: 270, einheit: "g", name: "Skyr" },
      { gruppe: "Zum Belegen" },
      { menge: 150, einheit: "g", name: "passierte Tomaten" },
      { menge: 1, einheit: "TL", name: "Thymian" },
      { menge: 1, einheit: "TL", name: "Oregano" },
      { menge: 0.5, einheit: "TL", name: "Salz" },
      { menge: 100, einheit: "g", name: "fettarmer Reibekäse" },
      { menge: 60, einheit: "g", name: "Salami in Scheiben" },
      { menge: 80, einheit: "g", name: "gekochter Schinken" },
      { menge: 150, einheit: "g", name: "Champignons" },
      { menge: 1, einheit: "kleine Dose", name: "Mais (ca. 140 g)" },
      { menge: 2, einheit: "EL", name: "Jalapeños (aus dem Glas)" },
      { menge: 1, einheit: "", name: "Zwiebel" },
      { gruppe: "Außerdem" },
      { menge: 2, einheit: "EL", name: "Mehl für Arbeitsfläche und Blech" },
      { menge: null, einheit: "etwas", name: "Trennspray oder Öl fürs Blech" }
    ],
    schritte: [
      { titel: "Ofen vorheizen", text: "Den Backofen auf 220 °C Umluft vorheizen." },
      { titel: "Teig kneten", text: "Dinkelmehl, Backpulver und Salz in einer Schüssel mischen. Den Skyr dazugeben und alles mit den Händen zu einem glatten Teig verkneten." },
      { titel: "Teig ausrollen", text: "Die Arbeitsfläche bemehlen und den Teig darauf rechteckig und möglichst dünn ausrollen. Ein Backblech einfetten, mit Mehl bestreuen und den Teig darauflegen." },
      { titel: "Sauce und Käse", text: "Passierte Tomaten mit Thymian, Oregano und Salz verrühren und dünn auf dem Teig verstreichen, dabei einen Rand frei lassen. Den Reibekäse darauf verteilen." },
      { titel: "Belegen", text: "Die Zwiebel schälen, halbieren und in Streifen schneiden. Champignons in Scheiben, Schinken in Stücke schneiden. Mais und Jalapeños gut abtropfen lassen. Salami, Schinken, Pilze, Mais, Zwiebeln und Jalapeños auf der Pizza verteilen." },
      { titel: "Backen", text: "Die Pizza ca. 15 Minuten backen, bis sie goldbraun ist. Kurz ruhen lassen, dann schneiden." }
    ],
    tipps: [
      "Je dünner der Teig, desto knuspriger der Boden. Nur wenig Sauce nehmen und Mais und Jalapeños gut abtropfen lassen, sonst wird der Boden weich.",
      "Statt Einfetten und Mehl geht auch Backpapier.",
      "Vegetarisch: Salami und Schinken weglassen und dafür mehr Gemüse nehmen, z. B. Paprika oder Spinat. Wer es schärfer mag, nimmt mehr Jalapeños.",
      "Den Teig direkt verarbeiten. Die fertige Pizza lässt sich einfrieren und aufbacken. Dazu passt ein frischer Salat."
    ]
  },
  {
    id: "one-pot-haehnchen-pasta",
    tags: ["pfanne-topf"],
    titel: "Cremige One-Pot-Hähnchen-Pasta",
    kategorie: "Hauptgerichte",
    beschreibung: "Hähnchen, Spinat und Cherrytomaten in cremiger Tomaten-Sahne-Soße – die Maccheroni garen direkt mit in der Pfanne. Zum Schluss mit Grana Padano bestreut.",
    bild: "bilder/one-pot-haehnchen-pasta.jpg",
    hinzugefuegt: "2026-10-30",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "20 Min.",
    kochzeit: "ca. 30 Min.",
    zutaten: [
      { menge: 500, einheit: "g", name: "Hähnchenbrustfilet" },
      { menge: 3, einheit: "", name: "Knoblauchzehen" },
      { menge: 100, einheit: "g", name: "Spinat" },
      { menge: 200, einheit: "g", name: "Cherrytomaten" },
      { menge: 500, einheit: "g", name: "Maccheroni" },
      { menge: 1.5, einheit: "TL", name: "italienische Kräuter" },
      { menge: 1, einheit: "TL", name: "Salz" },
      { menge: 1, einheit: "Prise", name: "Pfeffer" },
      { menge: 2, einheit: "EL", name: "Mehl" },
      { menge: 400, einheit: "ml", name: "Hühnerbrühe" },
      { menge: 700, einheit: "g", name: "passierte Tomaten" },
      { menge: 200, einheit: "g", name: "Schlagsahne" },
      { menge: 60, einheit: "g", name: "Butter zum Braten" },
      { menge: 100, einheit: "g", name: "Grana Padano" }
    ],
    schritte: [
      { titel: "Vorbereiten", text: "Knoblauch schälen und hacken. Spinat und Tomaten waschen und trocknen. Die Hähnchenbrust trocken tupfen und in mundgerechte Würfel schneiden." },
      { titel: "Fleisch anbraten", text: "Die Butter in einer ausreichend großen Pfanne erhitzen und die Hähnchenwürfel bei mittlerer Hitze rundherum goldbraun anbraten." },
      { titel: "Gemüse dazugeben", text: "Den Knoblauch kurz mit anschwitzen. Den Spinat dazugeben und zusammenfallen lassen, dann die Tomaten unterheben und kurz mitbraten." },
      { titel: "Würzen", text: "Alles mit Salz, Pfeffer und italienischen Kräutern würzen, gut verrühren und kurz mitrösten." },
      { titel: "Soße ansetzen", text: "Das Mehl gleichmäßig über die Pfanne streuen und unterrühren. Die Hühnerbrühe langsam unter ständigem Rühren dazugießen, damit keine Klümpchen entstehen. Dann passierte Tomaten und Sahne dazugeben und alles aufkochen lassen." },
      { titel: "Nudeln garen", text: "Sobald es kocht, die Maccheroni dazugeben, gut durchrühren und alles ca. 30 Minuten köcheln lassen. Dabei gelegentlich umrühren." },
      { titel: "Servieren", text: "Wenn die Nudeln gar sind und die Flüssigkeit fast komplett aufgenommen ist, den Grana Padano reiben und die Pasta damit bestreut servieren." }
    ],
    tipps: [
      "Nährwerte pro Portion: ca. 1046 kcal, 124 g Kohlenhydrate, 59 g Eiweiß, 36 g Fett.",
      "Eine große, tiefe Pfanne oder ein Bräter verwenden – die Nudeln brauchen Platz zum Garen.",
      "Wird die Soße zu dick, bevor die Nudeln gar sind, einfach einen Schluck Brühe oder Wasser nachgießen."
    ]
  },
  {
    id: "kuerbis-flammkuchen-quark-skyr",
    tags: ["ofen", "vegetarisch"],
    titel: "Kürbis-Flammkuchen mit Quark-Skyr-Teig",
    kategorie: "Hauptgerichte",
    beschreibung: "Knuspriger Dinkel-Flammkuchen ohne Hefe: Der Teig aus Quark oder Skyr ist in Minuten geknetet, belegt wird mit Schmand, Zwiebelringen, Hokkaido-Kürbis und würzigem Käse. Vegetarisch.",
    bild: "bilder/kuerbis-flammkuchen-quark-skyr.jpg",
    hinzugefuegt: "2026-10-30",
    portionen: 6,
    portionEinheit: "Fladen",
    arbeitszeit: "25 Min.",
    backzeit: "12–15 Min. pro Blech",
    ofen: "200 °C Umluft (210 °C Ober-/Unterhitze)",
    zutaten: [
      { gruppe: "Für den Teig" },
      { menge: 190, einheit: "g", name: "Magerquark oder Skyr" },
      { menge: 1, einheit: "", name: "Ei (Größe L)" },
      { menge: 6, einheit: "EL", name: "Olivenöl" },
      { menge: 0.5, einheit: "TL", name: "Salz" },
      { menge: 1.5, einheit: "TL", name: "Backpulver" },
      { menge: 230, einheit: "g", name: "Dinkelmehl (Type 630 oder 1050)" },
      { menge: 110, einheit: "g", name: "Dinkelvollkornmehl" },
      { menge: null, einheit: "bei Bedarf", name: "1–2 EL Wasser" },
      { gruppe: "Für den Belag" },
      { menge: 1, einheit: "Becher", name: "Schmand (200 g)" },
      { menge: 0.5, einheit: "TL", name: "Salz" },
      { menge: 1, einheit: "Prise", name: "Pfeffer aus der Mühle" },
      { menge: 1, einheit: "", name: "kleine Zwiebel" },
      { menge: 1, einheit: "Stück", name: "Hokkaido-Kürbis" },
      { menge: 80, einheit: "g", name: "geriebener Käse (nach Bedarf)" },
      { gruppe: "Außerdem" },
      { menge: null, einheit: "etwas", name: "Mehl zum Ausrollen" }
    ],
    schritte: [
      { titel: "Teig kneten", text: "Quark bzw. Skyr, Ei, Olivenöl, Salz, Backpulver und beide Mehlsorten erst mit den Knethaken des Handrührgeräts, dann mit den Händen zügig zu einem glatten Teig verkneten. Ist er zu trocken, 1–2 EL Wasser dazugeben, klebt er, etwas Mehl." },
      { titel: "Ruhen lassen", text: "Den Teig abgedeckt ca. 15 Minuten im Kühlschrank ruhen lassen." },
      { titel: "Belag vorbereiten", text: "In der Zwischenzeit die Zwiebel schälen, halbieren und in dünne Ringe schneiden. Den Hokkaido von den Kernen befreien und ein Stück davon in dünne Scheiben schneiden – die Schale kann dranbleiben. Den Schmand mit Salz und Pfeffer verrühren." },
      { titel: "Ofen vorheizen", text: "Den Backofen auf 200 °C Umluft (210 °C Ober-/Unterhitze) vorheizen und zwei Backbleche mit Backpapier auslegen." },
      { titel: "Fladen formen", text: "Den Teig in 6 Portionen teilen und jede auf leicht bemehlter Fläche so dünn wie möglich zu einem ovalen Fladen ausrollen. Mit etwas Abstand auf die Bleche legen." },
      { titel: "Belegen", text: "Die Schmandmasse dünn auf den Fladen verteilen, etwas Reibekäse darüberstreuen und mit Zwiebelringen und Kürbisscheiben belegen." },
      { titel: "Backen", text: "Die Flammkuchen ca. 12–15 Minuten knusprig braun backen. Kurz abkühlen lassen, in Stücke schneiden und servieren." }
    ],
    tipps: [
      "Quark und Skyr lassen sich 1:1 austauschen – Skyr bringt etwas mehr Eiweiß.",
      "Je dünner der Teig ausgerollt ist, desto knuspriger wird der Boden. Ohne Hefe wird er eher knusprig-mürbe als luftig.",
      "Durch den Teig ohne Hefe sparst du die Gehzeit: Statt 1½ Stunden ist der Flammkuchen in etwa 45 Minuten fertig.",
      "Grundlage: Quark-Öl-Teig nach Küchengötter („Flammkuchen mit Kürbis und Sauerrahm“), auf 6 Portionen und Dinkelvollkorn-Anteil angepasst."
    ]
  },
  {
    id: "langos-heissluftfritteuse",
    tags: ["heissluftfritteuse"],
    titel: "Langos aus der Heißluftfritteuse",
    kategorie: "Snacks",
    beschreibung: "Eiweißreiche Langos mit Quark-Dinkel-Teig, knusprig aus der Heißluftfritteuse statt aus dem Fett. Belegt mit cremiger Joghurt-Skyr-Soße, Käse, Schinken und Zwiebeln.",
    bild: "bilder/langos-heissluftfritteuse.jpg",
    hinzugefuegt: "2026-11-03",
    portionen: 6,
    portionEinheit: "Langos",
    arbeitszeit: "20 Min.",
    backzeit: "ca. 6 Min. bei 200 °C (Heißluftfritteuse)",
    zutaten: [
      { gruppe: "Für den Teig" },
      { menge: 275, einheit: "g", name: "Dinkelmehl (Type 630)" },
      { menge: 500, einheit: "g", name: "Magerquark" },
      { menge: 1, einheit: "Päckchen", name: "Backpulver" },
      { menge: 1, einheit: "Prise", name: "Salz" },
      { gruppe: "Für den Belag" },
      { menge: 85, einheit: "g", name: "Käse, gerieben" },
      { menge: null, einheit: "nach Geschmack", name: "rote Zwiebeln" },
      { menge: 35, einheit: "g", name: "Schinkenwürfel" },
      { menge: null, einheit: "nach Geschmack", name: "Lauchzwiebeln" },
      { gruppe: "Für die Soße" },
      { menge: 100, einheit: "g", name: "Joghurt (0,1 % Fett)" },
      { menge: 170, einheit: "g", name: "Skyr natur" },
      { menge: 1, einheit: "TL", name: "Knoblauchpulver" },
      { menge: null, einheit: "nach Geschmack", name: "Schnittlauch" },
      { menge: null, einheit: "nach Geschmack", name: "Salz und Pfeffer" }
    ],
    schritte: [
      { titel: "Teig kneten", text: "Dinkelmehl, Magerquark, Backpulver und Salz in einer Schüssel mit der Hand zu einem glatten Teig verkneten." },
      { titel: "Langos formen", text: "Den Teig in sechs gleich große Portionen teilen, leicht ausrollen und dann mit der Hand zu flachen Fladen formen." },
      { titel: "Backen", text: "Die Langos in der Heißluftfritteuse bei 200 °C etwa 6 Minuten backen. Nach der Hälfte der Zeit wenden." },
      { titel: "Soße anrühren", text: "Joghurt, Skyr und Knoblauchpulver verrühren, Schnittlauch dazugeben und mit Salz und Pfeffer abschmecken." },
      { titel: "Belegen", text: "Die Soße auf den Langos verteilen und nach Wunsch mit Käse, Schinkenwürfeln, roten Zwiebeln und Lauchzwiebeln belegen." }
    ],
    tipps: [
      "Nährwerte pro Portion laut Original: ca. 270 kcal, 26 g Eiweiß, 37,3 g Kohlenhydrate, 1,4 g Fett.",
      "Der Teig braucht keine Gehzeit und wird gleich verarbeitet.",
      "Bei den Zutaten ohne Menge (Zwiebeln, Lauchzwiebeln, Schnittlauch) einfach nach Geschmack dosieren."
    ]
  },
  {
    id: "frikadellen",
    tags: ["pfanne-topf"],
    titel: "Frikadellen",
    kategorie: "Hauptgerichte",
    beschreibung: "Klassische Frikadellen wie bei Oma: außen knusprig, innen saftig – mit eingeweichtem Brötchen, Zwiebel, Senf und Petersilie. Warm mit Kartoffelsalat oder kalt aufs Brot.",
    bild: "bilder/frikadellen.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "20 Min.",
    kochzeit: "ca. 15 Min.",
    zutaten: [
      { menge: 1, einheit: "", name: "Brötchen vom Vortag" },
      { menge: 500, einheit: "g", name: "gemischtes Hackfleisch (Rind und Schwein)" },
      { menge: 1, einheit: "", name: "große Zwiebel" },
      { menge: 1, einheit: "", name: "Ei" },
      { menge: 1, einheit: "EL", name: "mittelscharfer Senf" },
      { menge: 2, einheit: "EL", name: "gehackte Petersilie" },
      { menge: 1, einheit: "TL", name: "Salz" },
      { menge: 0.5, einheit: "TL", name: "Pfeffer" },
      { menge: 1, einheit: "TL", name: "Paprikapulver edelsüß" },
      { menge: null, einheit: "etwas", name: "Paniermehl (falls die Masse zu weich ist)" },
      { menge: 3, einheit: "EL", name: "Öl oder Butterschmalz zum Braten" }
    ],
    schritte: [
      { titel: "Brötchen einweichen", text: "Das Brötchen in Stücke reißen und etwa 10 Minuten in lauwarmem Wasser einweichen. Danach kräftig ausdrücken." },
      { titel: "Zwiebel vorbereiten", text: "Die Zwiebel sehr fein würfeln. Wer es milder mag, dünstet sie vorher kurz in etwas Öl glasig an und lässt sie abkühlen." },
      { titel: "Masse kneten", text: "Hackfleisch, ausgedrücktes Brötchen, Zwiebel, Ei, Senf, Petersilie, Salz, Pfeffer und Paprikapulver in eine Schüssel geben und mit den Händen gut verkneten. Ist die Masse zu weich, etwas Paniermehl dazugeben." },
      { titel: "Formen", text: "Mit feuchten Händen 8 gleich große Frikadellen formen und leicht flach drücken." },
      { titel: "Braten", text: "Öl in einer großen Pfanne erhitzen. Die Frikadellen bei mittlerer Hitze von jeder Seite etwa 6 Minuten braten, bis sie rundum braun und durchgegart sind. Kurz auf Küchenpapier abtropfen lassen." }
    ],
    tipps: [
      "Die Frikadellen sind durch, wenn beim Einstechen klarer Saft austritt und sie innen nicht mehr rosa sind.",
      "Statt Brötchen gehen auch 3 EL Haferflocken oder Paniermehl.",
      "Kalt schmecken sie am nächsten Tag fast noch besser – ideal fürs Brot oder als Snack.",
      "Passt gut zu Kartoffelsalat, Bratkartoffeln oder Kartoffelpüree."
    ]
  },
  {
    id: "chili-con-carne",
    tags: ["pfanne-topf"],
    titel: "Chili con carne",
    kategorie: "Suppen & Eintöpfe",
    beschreibung: "Würziger Klassiker aus einem Topf: Hackfleisch, Bohnen, Mais und Paprika in einer kräftigen Tomatensoße. Lässt sich gut vorkochen und schmeckt aufgewärmt noch besser.",
    bild: "bilder/chili-con-carne.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "20 Min.",
    kochzeit: "ca. 40 Min.",
    zutaten: [
      { menge: 2, einheit: "EL", name: "Öl" },
      { menge: 500, einheit: "g", name: "Rinderhackfleisch" },
      { menge: 2, einheit: "", name: "Zwiebeln" },
      { menge: 2, einheit: "", name: "Knoblauchzehen" },
      { menge: 1, einheit: "", name: "rote Paprika" },
      { menge: 2, einheit: "EL", name: "Tomatenmark" },
      { menge: 800, einheit: "g", name: "gehackte Tomaten (Dose)" },
      { menge: 200, einheit: "ml", name: "Rinder- oder Gemüsebrühe" },
      { menge: 1, einheit: "Dose", name: "Kidneybohnen (ca. 250 g abgetropft)" },
      { menge: 1, einheit: "Dose", name: "Mais (ca. 140 g abgetropft)" },
      { menge: 2, einheit: "TL", name: "Paprikapulver edelsüß" },
      { menge: 1, einheit: "TL", name: "Kreuzkümmel (gemahlen)" },
      { menge: 1, einheit: "TL", name: "Chilipulver (nach Schärfe anpassen)" },
      { menge: 1, einheit: "TL", name: "getrockneter Oregano" },
      { menge: null, einheit: "nach Geschmack", name: "Salz, Pfeffer und 1 Prise Zucker" },
      { menge: 20, einheit: "g", name: "Zartbitterschokolade (mind. 70 % Kakao)", optional: true, hinweis: "Mit dunkler Schokolade schmeckt das Chili noch besser – runder und tiefer im Geschmack, ohne süß zu werden." },
      { gruppe: "Zum Servieren" },
      { menge: null, einheit: "nach Geschmack", name: "Schmand oder saure Sahne, Reis oder Brot" }
    ],
    schritte: [
      { titel: "Gemüse schneiden", text: "Zwiebeln und Knoblauch fein würfeln. Die Paprika entkernen und in kleine Würfel schneiden." },
      { titel: "Hack anbraten", text: "Öl in einem großen Topf erhitzen und das Hackfleisch darin etwa 5 Minuten krümelig und braun anbraten. Zwiebeln, Knoblauch und Paprika dazugeben und 3 Minuten mitbraten." },
      { titel: "Würzen", text: "Tomatenmark, Paprikapulver, Kreuzkümmel, Chilipulver und Oregano unterrühren und kurz mitrösten, bis es duftet." },
      { titel: "Köcheln", text: "Mit den gehackten Tomaten und der Brühe ablöschen, aufkochen und bei kleiner Hitze mit Deckel etwa 25 Minuten köcheln lassen. Zwischendurch umrühren." },
      { titel: "Bohnen und Mais", text: "Kidneybohnen und Mais in einem Sieb abspülen, abtropfen lassen und unterrühren. Weitere 10 Minuten ohne Deckel köcheln, bis das Chili schön sämig ist." },
      { titel: "Abschmecken", text: "Wer mag, jetzt die Zartbitterschokolade (optional) in Stücken unterrühren und bei kleiner Hitze schmelzen lassen. Mit Salz, Pfeffer und einer Prise Zucker abschmecken. Mit einem Klecks Schmand und Reis oder Brot servieren." }
    ],
    tipps: [
      "Dunkle Schokolade: Bei den Zutaten unter „Optional“ das Häkchen „mit verwenden“ setzen – Mengen, Nährwerte und Einkaufsliste rechnen dann mit. Statt Schokolade geht auch 1 TL Backkakao.",
      "Am nächsten Tag aufgewärmt schmeckt es noch kräftiger.",
      "Lässt sich portionsweise gut einfrieren."
    ]
  },
  {
    id: "pfannkuchen",
    tags: ["pfanne-topf", "vegetarisch"],
    titel: "Pfannkuchen",
    kategorie: "Desserts",
    beschreibung: "Einfache, goldgelbe Pfannkuchen aus wenigen Zutaten. Süß mit Zucker, Apfelmus oder Marmelade – oder herzhaft mit Käse und Schinken gefüllt.",
    bild: "bilder/pfannkuchen.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 8,
    portionEinheit: "Pfannkuchen",
    arbeitszeit: "10 Min.",
    kochzeit: "ca. 20 Min. (plus 10 Min. Ruhezeit)",
    zutaten: [
      { menge: 250, einheit: "g", name: "Weizenmehl (Type 405)" },
      { menge: 500, einheit: "ml", name: "Milch" },
      { menge: 3, einheit: "", name: "Eier" },
      { menge: 1, einheit: "Prise", name: "Salz" },
      { menge: 1, einheit: "EL", name: "Zucker (für süße Pfannkuchen, sonst weglassen)" },
      { menge: null, einheit: "etwas", name: "Butter oder Öl für die Pfanne" },
      { gruppe: "Zum Servieren" },
      { menge: null, einheit: "nach Geschmack", name: "Zucker und Zimt, Apfelmus, Marmelade oder Nuss-Nougat-Creme" }
    ],
    schritte: [
      { titel: "Teig rühren", text: "Mehl, Salz und Zucker in eine Schüssel geben. Erst die Hälfte der Milch dazugeben und mit dem Schneebesen glatt rühren, dann die restliche Milch und die Eier unterrühren, bis ein klümpchenfreier, flüssiger Teig entsteht." },
      { titel: "Ruhen lassen", text: "Den Teig etwa 10 Minuten quellen lassen. So werden die Pfannkuchen geschmeidiger." },
      { titel: "Ausbacken", text: "Eine beschichtete Pfanne bei mittlerer Hitze erhitzen und mit wenig Butter auspinseln. Eine kleine Kelle Teig hineingeben und durch Schwenken dünn verteilen. Etwa 2 Minuten backen, bis die Unterseite goldbraun ist und sich der Rand löst." },
      { titel: "Wenden", text: "Den Pfannkuchen wenden und die zweite Seite etwa 1 Minute backen. Auf einem Teller im Ofen bei 80 °C warm halten, bis alle fertig sind." },
      { titel: "Servieren", text: "Nach Wunsch mit Zucker und Zimt bestreuen, mit Apfelmus oder Marmelade bestreichen und aufrollen." }
    ],
    tipps: [
      "Einen Schuss Mineralwasser statt etwas Milch macht die Pfannkuchen besonders locker.",
      "Herzhafte Variante: Zucker weglassen, nach dem Wenden mit geriebenem Käse und Schinken belegen und zusammenklappen.",
      "Die erste Pfannkuchen gelingt oft nicht perfekt – die Pfanne muss erst die richtige Temperatur haben."
    ]
  },
  {
    id: "karottenlasagne",
    tags: ["ofen", "pfanne-topf", "vegetarisch"],
    titel: "Karottenlasagne",
    kategorie: "Hauptgerichte",
    beschreibung: "Vegetarische Lasagne mit einer fruchtigen Soße aus fein gehackten Karotten, Tomaten, Frischkäse und Basilikum, zwischen Lasagneplatten geschichtet und mit Käse goldbraun überbacken.",
    bild: "bilder/karottenlasagne.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "30 Min.",
    backzeit: "ca. 40 Min.",
    ofen: "180 °C Ober-/Unterhitze",
    zutaten: [
      { gruppe: "Für die Soße" },
      { menge: 1, einheit: "EL", name: "Öl" },
      { menge: 600, einheit: "g", name: "Karotten" },
      { menge: 1, einheit: "", name: "Zwiebel" },
      { menge: 2, einheit: "", name: "Knoblauchzehen" },
      { menge: 200, einheit: "ml", name: "Gemüsebrühe" },
      { menge: 500, einheit: "g", name: "passierte Tomaten" },
      { menge: 1, einheit: "TL", name: "Zucker" },
      { menge: 1, einheit: "TL", name: "italienische Kräuter" },
      { menge: null, einheit: "nach Geschmack", name: "Salz und Pfeffer" },
      { menge: 200, einheit: "g", name: "Frischkäse" },
      { menge: 1, einheit: "Bund", name: "Basilikum" },
      { gruppe: "Zum Schichten" },
      { menge: 200, einheit: "g", name: "passierte Tomaten (für unten und oben)" },
      { menge: 250, einheit: "g", name: "Lasagneplatten (ohne Vorkochen)" },
      { menge: 150, einheit: "g", name: "Streukäse" }
    ],
    schritte: [
      { titel: "Karotten hacken", text: "Den Backofen auf 180 °C Ober-/Unterhitze vorheizen. Die Karotten schälen und klein hacken (von Hand oder im Zerkleinerer). Zwiebel und Knoblauch fein würfeln." },
      { titel: "Andünsten", text: "Das Öl in einem Topf erhitzen. Karotten, Zwiebel und Knoblauch darin bei mittlerer Hitze etwa 5 Minuten andünsten, bis die Zwiebel glasig ist." },
      { titel: "Soße aufkochen", text: "Gemüsebrühe, passierte Tomaten (500 g), Zucker, Kräuter, Salz und Pfeffer dazugeben. Alles aufkochen und etwa 6 Minuten köcheln lassen." },
      { titel: "Frischkäse und Basilikum", text: "Den Frischkäse einrühren. Die Basilikumblätter grob zupfen (ein paar zum Garnieren zurücklegen), dazugeben und alles etwa 2 Minuten mitkochen. Mit Salz und Pfeffer abschmecken." },
      { titel: "Schichten", text: "Den Boden einer Auflaufform (ca. 20 × 30 cm) mit etwa der Hälfte der übrigen passierten Tomaten bedecken. Darauf eine Lage Lasagneplatten legen, dann Soße darauf verteilen. So weiter schichten, bis die Soße aufgebraucht ist. Die letzte Soßenschicht mit den restlichen passierten Tomaten bedecken, darauf eine letzte Lage Lasagneplatten legen und den Streukäse darüberstreuen." },
      { titel: "Überbacken", text: "Die Lasagne auf mittlerer Schiene etwa 40 Minuten goldbraun überbacken. Vor dem Anschneiden kurz ruhen lassen und mit Basilikum garnieren." }
    ],
    tipps: [
      "Den Streukäse bis an den Rand verteilen, damit die obersten Lasagneplatten nicht trocken und hart werden.",
      "Mit Frischkäse light sparst du Kalorien, die Soße bleibt trotzdem cremig.",
      "Mit der Gabel prüfen: Lassen sich die Platten leicht durchstechen, ist die Lasagne fertig."
    ]
  },
  {
    id: "asia-bratnudeln",
    tags: ["pfanne-topf"],
    titel: "Asia-Bratnudeln",
    kategorie: "Hauptgerichte",
    beschreibung: "Gebratene Mie-Nudeln mit Hähnchen und knackigem Gemüse in einer würzigen Soja-Soße – schnell aus dem Wok oder der großen Pfanne, besser als vom Imbiss.",
    bild: "bilder/asia-bratnudeln.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "20 Min.",
    kochzeit: "ca. 15 Min.",
    zutaten: [
      { menge: 250, einheit: "g", name: "Mie-Nudeln" },
      { menge: 400, einheit: "g", name: "Hähnchenbrustfilet" },
      { menge: 2, einheit: "", name: "Karotten" },
      { menge: 1, einheit: "", name: "rote Paprika" },
      { menge: 150, einheit: "g", name: "Weißkohl oder Pak Choi" },
      { menge: 4, einheit: "", name: "Frühlingszwiebeln" },
      { menge: 2, einheit: "", name: "Knoblauchzehen" },
      { menge: 1, einheit: "Stück", name: "Ingwer (ca. 2 cm)" },
      { menge: 3, einheit: "EL", name: "Öl (z. B. Erdnuss- oder Rapsöl)" },
      { gruppe: "Für die Soße" },
      { menge: 5, einheit: "EL", name: "Sojasoße" },
      { menge: 2, einheit: "EL", name: "süße Chilisoße" },
      { menge: 1, einheit: "EL", name: "Austernsoße (optional)" },
      { menge: 1, einheit: "TL", name: "Sesamöl" },
      { menge: 1, einheit: "TL", name: "Honig oder Zucker" },
      { gruppe: "Zum Bestreuen" },
      { menge: 1, einheit: "EL", name: "Sesam" }
    ],
    schritte: [
      { titel: "Nudeln vorbereiten", text: "Die Mie-Nudeln nach Packungsangabe kochen oder einweichen (meist 4 Minuten), abgießen, kalt abschrecken und mit einem Spritzer Öl vermengen, damit sie nicht zusammenkleben." },
      { titel: "Schnippeln", text: "Hähnchen in dünne Streifen schneiden. Karotten und Paprika in feine Streifen, Kohl in Streifen, Frühlingszwiebeln in Ringe schneiden. Knoblauch und Ingwer fein hacken. Alle Zutaten für die Soße verrühren." },
      { titel: "Hähnchen braten", text: "2 EL Öl im Wok oder in einer großen Pfanne stark erhitzen. Das Hähnchen darin etwa 4 Minuten rundum anbraten, herausnehmen." },
      { titel: "Gemüse braten", text: "Restliches Öl erhitzen. Knoblauch und Ingwer kurz anbraten, dann Karotten, Paprika und Kohl dazugeben und bei hoher Hitze etwa 3 Minuten unter Rühren bissfest braten." },
      { titel: "Alles vermengen", text: "Nudeln, Hähnchen und die Soße dazugeben und alles weitere 2 Minuten unter ständigem Wenden braten, bis die Nudeln die Soße aufgenommen haben." },
      { titel: "Servieren", text: "Mit Frühlingszwiebeln und Sesam bestreuen und sofort servieren." }
    ],
    tipps: [
      "Statt Hähnchen passen auch Garnelen, Rindfleischstreifen oder Rührei.",
      "Wer es schärfer mag, gibt frische Chili oder Sriracha dazu.",
      "Die Pfanne muss richtig heiß sein, sonst wird das Gemüse matschig statt knackig."
    ]
  },
  {
    id: "asia-glasnudelsalat",
    tags: ["pfanne-topf", "vegetarisch"],
    titel: "Asia-Glasnudelsalat",
    kategorie: "Salate",
    beschreibung: "Frischer, leichter Glasnudelsalat mit knackigem Gemüse, Kräutern und einem Dressing aus Limette, Soja und süßer Chilisoße. Perfekt als Beilage zum Grillen oder als leichtes Hauptgericht.",
    bild: "bilder/asia-glasnudelsalat.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "20 Min.",
    kochzeit: "ca. 5 Min. (plus 20 Min. Ziehzeit)",
    zutaten: [
      { menge: 200, einheit: "g", name: "Glasnudeln" },
      { menge: 1, einheit: "", name: "Salatgurke" },
      { menge: 2, einheit: "", name: "Karotten" },
      { menge: 1, einheit: "", name: "rote Paprika" },
      { menge: 3, einheit: "", name: "Frühlingszwiebeln" },
      { menge: 1, einheit: "Bund", name: "Koriander oder glatte Petersilie" },
      { menge: 50, einheit: "g", name: "geröstete Erdnüsse" },
      { gruppe: "Für das Dressing" },
      { menge: 2, einheit: "", name: "Limetten (Saft)" },
      { menge: 4, einheit: "EL", name: "Sojasoße" },
      { menge: 3, einheit: "EL", name: "süße Chilisoße" },
      { menge: 1, einheit: "EL", name: "Sesamöl" },
      { menge: 1, einheit: "EL", name: "Reisessig (oder milder Essig)" },
      { menge: 1, einheit: "", name: "Knoblauchzehe" },
      { menge: 1, einheit: "TL", name: "frisch geriebener Ingwer" }
    ],
    schritte: [
      { titel: "Glasnudeln einweichen", text: "Die Glasnudeln in eine Schüssel geben, mit kochendem Wasser übergießen und etwa 5 Minuten ziehen lassen. Abgießen, kalt abspülen, gut abtropfen lassen und mit einer Schere etwas kleiner schneiden." },
      { titel: "Gemüse schneiden", text: "Gurke, Karotten und Paprika in feine Streifen schneiden oder raspeln. Frühlingszwiebeln in Ringe schneiden, Koriander grob hacken." },
      { titel: "Dressing rühren", text: "Knoblauch fein reiben. Limettensaft, Sojasoße, süße Chilisoße, Sesamöl, Essig, Knoblauch und Ingwer verrühren." },
      { titel: "Vermengen", text: "Glasnudeln, Gemüse und Kräuter mit dem Dressing gründlich mischen und mindestens 20 Minuten im Kühlschrank durchziehen lassen." },
      { titel: "Servieren", text: "Die Erdnüsse grob hacken und kurz vor dem Servieren darüberstreuen, damit sie knackig bleiben. Nochmals mit Limettensaft oder Sojasoße abschmecken." }
    ],
    tipps: [
      "Mit gebratenen Hähnchenstreifen oder Garnelen wird der Salat zum Hauptgericht.",
      "Der Salat hält sich abgedeckt 1–2 Tage im Kühlschrank – Erdnüsse erst frisch dazugeben.",
      "Für etwas Schärfe eine fein gehackte rote Chili ins Dressing geben."
    ]
  },
  {
    id: "huehnersuppe",
    tags: ["pfanne-topf"],
    titel: "Hühnersuppe",
    kategorie: "Suppen & Eintöpfe",
    beschreibung: "Klassische Hühnersuppe mit kräftiger Brühe aus Hähnchenschenkeln, viel Suppengemüse und Nudeln. Wärmt von innen – gerade an kalten Tagen oder wenn eine Erkältung im Anmarsch ist.",
    bild: "bilder/huehnersuppe.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "25 Min.",
    kochzeit: "ca. 75 Min.",
    zutaten: [
      { menge: 1, einheit: "kg", name: "Hähnchenschenkel (mit Haut und Knochen)" },
      { menge: 2, einheit: "l", name: "kaltes Wasser" },
      { menge: 1, einheit: "", name: "Zwiebel" },
      { menge: 1, einheit: "Bund", name: "Suppengrün (Karotten, Sellerie, Lauch, Petersilie)" },
      { menge: 2, einheit: "", name: "Lorbeerblätter" },
      { menge: 5, einheit: "", name: "Pfefferkörner" },
      { menge: 2, einheit: "TL", name: "Salz" },
      { menge: 2, einheit: "", name: "zusätzliche Karotten" },
      { menge: 150, einheit: "g", name: "Suppennudeln (z. B. Fadennudeln)" },
      { menge: null, einheit: "nach Geschmack", name: "frisch gehackte Petersilie, Salz und Pfeffer" }
    ],
    schritte: [
      { titel: "Brühe ansetzen", text: "Die Hähnchenschenkel mit dem kalten Wasser in einen großen Topf geben. Die Zwiebel ungeschält halbieren. Vom Suppengrün etwa die Hälfte grob schneiden und mit Zwiebel, Lorbeer, Pfefferkörnern und Salz dazugeben." },
      { titel: "Köcheln", text: "Langsam aufkochen, den aufsteigenden Schaum abschöpfen und die Brühe bei kleiner Hitze halb zugedeckt etwa 60 Minuten leise köcheln lassen." },
      { titel: "Fleisch auslösen", text: "Die Schenkel herausnehmen und etwas abkühlen lassen. Die Brühe durch ein Sieb in einen zweiten Topf gießen. Haut und Knochen entfernen, das Fleisch in mundgerechte Stücke zupfen." },
      { titel: "Gemüse garen", text: "Das restliche Suppengrün und die zusätzlichen Karotten klein würfeln bzw. den Lauch in Ringe schneiden. In der Brühe etwa 10 Minuten garen." },
      { titel: "Nudeln dazu", text: "Die Suppennudeln in die Brühe geben und nach Packungsangabe garen (meist 5 Minuten). Das Hähnchenfleisch wieder hinzufügen und kurz erwärmen." },
      { titel: "Abschmecken", text: "Mit Salz und Pfeffer abschmecken und mit frischer Petersilie bestreut servieren." }
    ],
    tipps: [
      "Die Nudeln lieber separat kochen, wenn Suppe übrig bleiben soll – sonst saugen sie die Brühe auf.",
      "Ein Stück frischer Ingwer in der Brühe gibt eine angenehme Wärme.",
      "Die Brühe lässt sich gut einfrieren und als Grundlage für Soßen nutzen."
    ]
  },
  {
    id: "weisskohl-hackfleisch-pfanne",
    tags: ["pfanne-topf"],
    titel: "Weißkohl-Hackfleisch-Pfanne mit Paprika und saurer Sahne",
    kategorie: "Hauptgerichte",
    beschreibung: "Herzhafte Kohlpfanne aus einem Topf: Hackfleisch, rote und grüne Paprika und Weißkohl, orientalisch gewürzt und zum Schluss mit saurer Sahne cremig gemacht.",
    bild: "bilder/weisskohl-hackfleisch-pfanne.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "20 Min.",
    kochzeit: "ca. 30 Min.",
    zutaten: [
      { menge: 1, einheit: "", name: "große Zwiebel" },
      { menge: null, einheit: "etwas", name: "Öl zum Anbraten" },
      { menge: 500, einheit: "g", name: "Hackfleisch" },
      { menge: 1, einheit: "", name: "rote Paprika" },
      { menge: 1, einheit: "", name: "grüne Paprika" },
      { menge: 0.5, einheit: "", name: "Weißkohl (ca. 600–800 g, je nach Größe bis 1 ganzer)" },
      { menge: 400, einheit: "ml", name: "Gemüsebrühe (oder Umami-Wasser), bis alles leicht bedeckt ist" },
      { menge: 2, einheit: "EL", name: "orientalische Gewürzmischung, nach Geschmack" },
      { menge: 1, einheit: "Becher", name: "saure Sahne (200 g)" },
      { menge: null, einheit: "nach Geschmack", name: "Salz und Pfeffer" }
    ],
    schritte: [
      { titel: "Zwiebel anbraten", text: "Die Zwiebel klein schneiden und in einem großen Topf oder einer tiefen Pfanne mit etwas Öl glasig anbraten." },
      { titel: "Hack anbraten", text: "Das Hackfleisch dazugeben und etwa 5 Minuten krümelig anbraten. Großzügig mit der orientalischen Gewürzmischung würzen." },
      { titel: "Paprika dazu", text: "Beide Paprika entkernen, klein schneiden und unter das Hack rühren." },
      { titel: "Ablöschen", text: "Mit so viel Gemüsebrühe ablöschen, dass alles leicht bedeckt ist (etwa 400 ml)." },
      { titel: "Kohl garen", text: "Den Weißkohl vom Strunk befreien, klein schneiden und obenauf verteilen. Deckel drauf und bei mittlerer Hitze etwa 20 Minuten köcheln lassen, bis der Kohl weich ist. Zwischendurch umrühren." },
      { titel: "Saure Sahne", text: "Zum Schluss die saure Sahne unterrühren, nicht mehr kochen lassen und mit Salz, Pfeffer und Gewürz abschmecken." }
    ],
    tipps: [
      "Die Gewürzmischung im Original ist eine orientalische Mischung (Kreuzkümmel, Koriander, Zimt, Paprika). Alternativ selbst mischen: je 1 TL Kreuzkümmel und Paprikapulver, ½ TL Koriander, ¼ TL Zimt.",
      "Wer den Kohl knackiger mag, verkürzt die Garzeit auf 12–15 Minuten.",
      "Dazu passen Fladenbrot, Reis oder Kartoffeln – Low Carb schmeckt es auch pur."
    ]
  },
  {
    id: "zwiebel-kaese-brot",
    tags: ["ofen", "vegetarisch"],
    titel: "Zwiebel-Käse-Brot (Becher-Rezept)",
    kategorie: "Brot & Brötchen",
    beschreibung: "Schnelles Brot ohne Hefe und ohne Waage: Alles wird mit demselben Becher abgemessen, verrührt und in der Kastenform gebacken. Röstzwiebeln und Käse machen es herrlich herzhaft.",
    bild: "bilder/zwiebel-kaese-brot.jpg",
    hinzugefuegt: "2026-11-16",
    portionen: 1,
    portionEinheit: "Brot (ca. 12 Scheiben)",
    arbeitszeit: "10 Min.",
    backzeit: "ca. 40 Min.",
    ofen: "200 °C Ober-/Unterhitze",
    zutaten: [
      { menge: 1, einheit: "Becher", name: "Röstzwiebeln" },
      { menge: 2, einheit: "Becher", name: "Dinkel- oder Weizenmehl" },
      { menge: 1, einheit: "Becher", name: "geriebener Käse" },
      { menge: 1, einheit: "Päckchen", name: "Backpulver" },
      { menge: 1, einheit: "Becher", name: "Milch" },
      { menge: null, einheit: "nach Geschmack", name: "Allround-Gewürzmischung" },
      { menge: null, einheit: "etwas", name: "Butter oder Backpapier für die Form" }
    ],
    schritte: [
      { titel: "Vorbereiten", text: "Den Backofen auf 200 °C Ober-/Unterhitze vorheizen. Eine Kastenform (ca. 25 cm) einfetten oder mit Backpapier auslegen. Immer denselben Becher zum Abmessen verwenden, z. B. einen 200-g-Sahnebecher." },
      { titel: "Mischen", text: "Röstzwiebeln, Mehl, Käse und Backpulver in einer Schüssel vermischen." },
      { titel: "Teig rühren", text: "Milch und Gewürze dazugeben und alles zu einem gleichmäßigen, zähen Teig verrühren." },
      { titel: "Backen", text: "Den Teig in die Kastenform geben, glatt streichen und etwa 40 Minuten backen. Mit der Stäbchenprobe prüfen: Bleibt kein Teig am Holzstäbchen kleben, ist das Brot fertig." },
      { titel: "Abkühlen", text: "Das Brot etwa 10 Minuten in der Form abkühlen lassen, dann herausnehmen und vor dem Anschneiden etwas auskühlen lassen." }
    ],
    tipps: [
      "Als Becher eignet sich ein 200-g-Sahne- oder Schmandbecher – wichtig ist nur, dass für alles derselbe Becher genommen wird.",
      "Vor dem Backen etwas Käse und Röstzwiebeln obendrauf streuen, das gibt eine knusprige Kruste.",
      "Schmeckt lauwarm mit Butter, zu Suppen oder zum Grillen."
    ]
  },
  {
    id: "cheeseburger-kastenbrot",
    tags: ["ofen", "pfanne-topf"],
    titel: "Cheeseburger-Kastenbrot aus Pizzateig",
    kategorie: "Hauptgerichte",
    beschreibung: "Cheeseburger zum Aufschneiden: Pizzateig in der Kastenform, zweimal geschichtet mit Hackfleisch, Käse, sauren Gurken, Zwiebeln und selbst gerührter Burgersoße, goldbraun gebacken.",
    bild: "bilder/cheeseburger-kastenbrot.jpg",
    hinzugefuegt: "2026-11-26",
    portionen: 4,
    portionEinheit: "Portionen",
    arbeitszeit: "25 Min.",
    backzeit: "ca. 45 Min. + 10 Min. Ruhezeit",
    ofen: "180 °C Ober-/Unterhitze",
    zutaten: [
      { gruppe: "Für das Kastenbrot" },
      { menge: 1, einheit: "Rolle", name: "Pizzateig (Kühlregal, ca. 400 g)" },
      { menge: 500, einheit: "g", name: "Hackfleisch" },
      { menge: 250, einheit: "g", name: "geriebener Käse" },
      { menge: null, einheit: "nach Wunsch", name: "Saure Gurken, in Scheiben" },
      { menge: null, einheit: "nach Wunsch", name: "Zwiebeln, klein geschnitten" },
      { menge: null, einheit: "nach Geschmack", name: "Salz, Pfeffer und Paprikapulver" },
      { menge: null, einheit: "etwas", name: "Öl für die Form (oder Backpapier)" },
      { gruppe: "Für die Burgersoße" },
      { menge: 4, einheit: "EL", name: "Ketchup" },
      { menge: 2, einheit: "EL", name: "Senf" },
      { menge: 2, einheit: "Schuss", name: "Gurkenwasser" },
      { menge: 2, einheit: "Schuss", name: "Worcestersoße", optional: true, hinweis: "Gibt der Burgersoße mehr Würze und eine leicht rauchige Tiefe." }
    ],
    schritte: [
      { titel: "Vorbereiten", text: "Den Backofen auf 180 °C Ober-/Unterhitze vorheizen. Eine Kastenform (ca. 25–30 cm) einfetten oder mit Backpapier auslegen. Die sauren Gurken in Scheiben und die Zwiebeln klein schneiden." },
      { titel: "Hack anbraten", text: "Das Hackfleisch in einer Pfanne ohne zusätzliches Fett krümelig anbraten, etwa 8 Minuten, und mit Salz, Pfeffer und Paprikapulver kräftig würzen. Ausgetretenes Fett abgießen und das Hack kurz abtropfen lassen, damit der Teig später nicht durchweicht." },
      { titel: "Burgersoße rühren", text: "Ketchup, Senf, Gurkenwasser und (optional) Worcestersoße zu einer glatten Soße verrühren." },
      { titel: "Teig in die Form legen", text: "Den Pizzateig entrollen und so in die Kastenform legen, dass er den Boden bedeckt und etwa die Hälfte des Teigs seitlich über den Rand hängt." },
      { titel: "Erste Schicht", text: "Etwa ein Drittel vom Käse auf den Teigboden streuen, darauf die Hälfte vom Hack geben. Die Hälfte der Burgersoße darüber verteilen und mit sauren Gurken und Zwiebeln belegen." },
      { titel: "Zwischenschicht aus Teig", text: "Den überhängenden Teig über die Füllung klappen, sodass in der Mitte eine Teigschicht entsteht. Den restlichen Teig wieder über den Rand hängen lassen." },
      { titel: "Zweite Schicht und Deckel", text: "Noch einmal ein Drittel vom Käse, das restliche Hack, die restliche Soße sowie Gurken und Zwiebeln einschichten. Mit dem letzten Drittel Käse abschließen und den übrigen Teig als Deckel darüberklappen, die Ränder leicht andrücken." },
      { titel: "Backen und ruhen lassen", text: "Im vorgeheizten Ofen auf mittlerer Schiene etwa 45 Minuten backen, bis der Teig goldbraun ist. Vor dem Anschneiden etwa 10 Minuten in der Form ruhen lassen, dann lässt es sich sauber in Scheiben schneiden." }
    ],
    tipps: [
      "Für eine glänzende Kruste wie auf dem Foto den Teigdeckel vor dem Backen mit einem verquirlten Ei bestreichen und mit Sesam bestreuen.",
      "Als Richtwert für die Füllung: etwa 4–5 saure Gurken und 1 Zwiebel.",
      "Wird der Deckel zu schnell dunkel, die Form in den letzten 10–15 Minuten mit Alufolie abdecken.",
      "Reste schmecken auch kalt oder kurz im Ofen bzw. in der Heißluftfritteuse aufgewärmt."
    ]
  },
  {
    id: "high-protein-eier-wrap",
    tags: ["pfanne-topf"],
    titel: "Schnelles High-Protein-Sandwich (Eier-Wrap)",
    kategorie: "Frühstück",
    beschreibung: "Ein Protein-Wrap, direkt auf das Ei in der Pfanne gelegt und mit Käse, Putenbrust, Tomate und Salat gefüllt. In 10 Minuten fertig, macht lange satt und schmeckt warm wie kalt.",
    bild: "bilder/high-protein-eier-wrap.jpg",
    hinzugefuegt: "2026-11-30",
    portionen: 1,
    portionEinheit: "Portion",
    arbeitszeit: "5 Min.",
    kochzeit: "ca. 5 Min.",
    zutaten: [
      { menge: 1, einheit: "", name: "Protein-Wrap (ca. 40 g)" },
      { menge: 2, einheit: "", name: "Eier" },
      { menge: 40, einheit: "g", name: "Reibekäse light" },
      { menge: 50, einheit: "g", name: "Putenbrust-Aufschnitt" },
      { menge: 1, einheit: "", name: "Tomate" },
      { menge: 2, einheit: "", name: "Kopfsalatblätter" },
      { menge: 1, einheit: "Prise", name: "Salz" },
      { menge: null, einheit: "nach Geschmack", name: "Pfeffer und italienische Kräuter (z. B. Oregano, Basilikum)" },
      { menge: null, einheit: "etwas", name: "Öl oder Ölspray für die Pfanne" }
    ],
    schritte: [
      { titel: "Belag vorbereiten", text: "Die Tomate in Scheiben schneiden, die Salatblätter waschen und trocken tupfen." },
      { titel: "Eier würzen", text: "Die Eier in einer Schüssel verquirlen und mit Salz, Pfeffer und den Kräutern würzen." },
      { titel: "Ei stocken lassen", text: "Eine beschichtete Pfanne bei mittlerer Hitze mit wenig Öl oder Ölspray erhitzen. Die Eimasse hineingeben und den Wrap sofort auf das noch flüssige Ei legen, damit er daran festklebt. Etwa 2 Minuten stocken lassen." },
      { titel: "Wenden und Käse darauf", text: "Wenn das Ei fest ist, alles zusammen wenden, sodass die Eiseite oben liegt. Den Käse darauf verteilen und etwa 1 Minute schmelzen lassen." },
      { titel: "Belegen und zuklappen", text: "Den Wrap auf einen Teller geben und kurz abkühlen lassen. Eine Hälfte mit Putenbrust, Tomate und Salat belegen, die andere Hälfte darüberklappen und halbieren." }
    ],
    tipps: [
      "Statt Wrap gehen auch 2 Scheiben Vollkorntoast.",
      "Schmeckt warm oder kalt – gut eingewickelt ein idealer Snack für unterwegs.",
      "Dazu passen Gurkenscheiben, Cherrytomaten und ein Klecks körniger Frischkäse.",
      "Vegetarisch wird es, wenn du die Putenbrust weglässt oder durch Gurke ersetzt."
    ]
  },
  {
    id: "spekulatius-blaetterteigstangen",
    tags: ["ofen", "vegetarisch"],
    titel: "Spekulatius-Blätterteigstangen",
    kategorie: "Kuchen & Gebäck",
    beschreibung: "Knusprige Blätterteig-Twists mit Spekulatiuscreme und zerbröselten Keksen gefüllt – schnell gemacht und perfekt für die Adventszeit.",
    bild: "bilder/spekulatius-blaetterteigstangen.jpg",
    hinzugefuegt: "2026-11-30",
    portionen: 16,
    portionEinheit: "Stangen",
    arbeitszeit: "15 Min.",
    backzeit: "ca. 20 Min.",
    ofen: "180 °C Ober-/Unterhitze",
    zutaten: [
      { menge: 2, einheit: "Rollen", name: "Blätterteig (Kühlregal, je ca. 275 g)" },
      { menge: 120, einheit: "g", name: "Spekulatiuscreme für die Füllung" },
      { menge: 100, einheit: "g", name: "Spekulatiuskekse (z. B. Lotus)" },
      { menge: 1, einheit: "", name: "Eigelb" },
      { menge: 30, einheit: "g", name: "Spekulatiuscreme zum Bestreichen" }
    ],
    schritte: [
      { titel: "Vorbereiten", text: "Den Backofen auf 180 °C Ober-/Unterhitze vorheizen und ein Blech mit Backpapier auslegen. Die Kekse mit der Hand grob zerbröseln." },
      { titel: "Füllen", text: "Die erste Rolle Blätterteig ausrollen, gleichmäßig mit der Spekulatiuscreme für die Füllung bestreichen und die Keksbrösel darauf verteilen." },
      { titel: "Zudecken und bestreichen", text: "Die zweite Rolle Blätterteig darüberlegen und leicht andrücken. Das Eigelb verquirlen und die Oberfläche damit bestreichen." },
      { titel: "Schneiden und drehen", text: "Den Teig in etwa 16 Streifen schneiden, jeden Streifen ein paarmal eindrehen und mit etwas Abstand aufs Blech legen." },
      { titel: "Backen", text: "Im vorgeheizten Ofen etwa 20 Minuten goldbraun backen." },
      { titel: "Bestreichen", text: "Die restliche Spekulatiuscreme leicht erwärmen und die Stangen noch warm damit bestreichen. Vor dem Servieren kurz abkühlen lassen." }
    ],
    tipps: [
      "Statt Twists kannst du den Teig auch in Quadrate oder mit Ausstechern in Sterne schneiden – dann die Backzeit etwas verkürzen.",
      "Die Creme lässt sich leichter verstreichen, wenn sie kurz im warmen Wasserbad stand.",
      "Am besten am selben Tag essen, dann sind sie am knusprigsten."
    ]
  }
];
