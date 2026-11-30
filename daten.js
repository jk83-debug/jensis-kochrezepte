// Zentrale Zutaten-Daten für Jensis Kochrezepte
// k: Suchmuster (regulärer Ausdruck, Groß/Klein egal). Bei mehreren Treffern gewinnt die Zutat,
//    die im Namen zuerst vorkommt (bei Gleichstand das längere Muster).
// n: Nährwerte je 100 g bzw. 100 ml: [kcal, Eiweiß, Kohlenhydrate, Fett]
// abt: Supermarkt-Abteilung für die Einkaufsliste
// Gewichte in g: el, tl (Löffel), st (1 Stück), becher, dose, bund, pck (Päckchen) – fehlt etwas, gelten Standardwerte
window.ABTEILUNGEN = ["Obst & Gemüse","Brot & Backwaren","Fleisch & Wurst","Kühlregal","Trockenwaren","Gewürze","Getränke","Sonstiges"];

window.ZUTATEN = [
  // Obst & Gemüse
  {k:["karotte","möhre"], n:[36,0.9,7,0.2], abt:"Obst & Gemüse", st:80},
  {k:["suppengrün"], n:[30,1.2,5,0.3], abt:"Obst & Gemüse", bund:400},
  {k:["hokkaido","kürbis\\b"], n:[49,1.7,10,0.2], abt:"Obst & Gemüse", st:1000},
  {k:["zwiebel"], n:[28,1.2,5,0.2], abt:"Obst & Gemüse", st:80},
  {k:["frühlingszwiebel","lauchzwiebel"], n:[32,1.8,5,0.3], abt:"Obst & Gemüse", st:15},
  {k:["knoblauchzehe","knoblauch\\b"], n:[140,6,28,0.5], abt:"Obst & Gemüse", st:4},
  {k:["ingwer"], n:[80,1.8,15,0.8], abt:"Obst & Gemüse", st:20, tl:3},
  {k:["apfel\\b","äpfel"], n:[52,0.3,12,0.2], abt:"Obst & Gemüse", st:150},
  {k:["paprika\\b"], n:[31,1,6,0.3], abt:"Obst & Gemüse", st:150},
  {k:["cherrytomate"], n:[18,0.9,3,0.2], abt:"Obst & Gemüse"},
  {k:["tomate\\b"], n:[18,0.9,3,0.2], abt:"Obst & Gemüse", st:100},
  {k:["kopfsalat","blattsalat"], n:[13,1.2,1.1,0.2], abt:"Obst & Gemüse", st:10},
  {k:["tomaten oder anderes gemüse"], n:null, abt:"Obst & Gemüse"},
  {k:["spinat"], n:[23,2.9,1.5,0.4], abt:"Obst & Gemüse"},
  {k:["champignon","pilze"], n:[22,3,0.6,0.3], abt:"Obst & Gemüse"},
  {k:["weißkohl","pak choi"], n:[25,1.4,4,0.2], abt:"Obst & Gemüse", st:1400},
  {k:["saure gurke","gewürzgurke","essiggurke"], n:[15,0.5,2,0.2], abt:"Trockenwaren", st:40},
  {k:["gurkenwasser"], n:[10,0,2,0], abt:"Trockenwaren", schuss:10},
  {k:["salatgurke","gurke"], n:[15,0.6,2,0.2], abt:"Obst & Gemüse", st:400},
  {k:["limette","zitrone"], n:[25,0.4,8,0.1], abt:"Obst & Gemüse", st:30},
  {k:["petersilie","koriander","schnittlauch","basilikum"], n:[0,0,0,0], abt:"Obst & Gemüse"},

  // Brot & Backwaren
  {k:["brötchen"], n:[270,9,52,2], abt:"Brot & Backwaren", st:50},
  {k:["protein-wrap","wrap","tortilla"], n:[280,20,30,7], abt:"Brot & Backwaren", st:40},
  {k:["paniermehl","semmelbrösel"], n:[350,10,72,2], abt:"Brot & Backwaren", el:10},

  // Fleisch & Wurst
  {k:["hähnchenbrust","hähnchenfilet","putenbrust"], n:[105,23,0,1.2], abt:"Fleisch & Wurst"},
  {k:["hähnchenschenkel"], n:[160,16,0,10], abt:"Fleisch & Wurst"},
  {k:["rinderhack"], n:[200,20,0,13], abt:"Fleisch & Wurst"},
  {k:["hackfleisch","\\bhack\\b"], n:[250,18,0,20], abt:"Fleisch & Wurst"},
  {k:["salami"], n:[380,20,1,33], abt:"Fleisch & Wurst"},
  {k:["schinkenwürfel","speckwürfel"], n:[230,17,0,18], abt:"Fleisch & Wurst"},
  {k:["schinken"], n:[110,19,1,3.5], abt:"Fleisch & Wurst"},

  // Kühlregal
  {k:["pizzateig"], n:[270,7,46,6], abt:"Kühlregal", dose:400},
  {k:["blätterteig"], n:[390,6,38,23], abt:"Kühlregal"},
  {k:["quark"], n:[67,12,4,0.3], abt:"Kühlregal", el:15},
  {k:["skyr"], n:[63,11,4,0.2], abt:"Kühlregal", el:15},
  {k:["joghurt"], n:[37,4,5,0.1], abt:"Kühlregal", el:15},
  {k:["körniger frischkäse"], n:[100,12,3,4.3], abt:"Kühlregal"},
  {k:["frischkäse"], n:[240,6,3,23], abt:"Kühlregal"},
  {k:["schmand"], n:[240,2.5,3.5,24], abt:"Kühlregal", el:15},
  {k:["saure sahne"], n:[115,3,4,10], abt:"Kühlregal", el:15},
  {k:["schlagsahne","sahne"], n:[300,2.4,3.2,31], abt:"Kühlregal"},
  {k:["milch\\b"], n:[64,3.4,4.8,3.5], abt:"Kühlregal", becher:200},
  {k:["butterschmalz"], n:[900,0,0,100], abt:"Kühlregal", el:12},
  {k:["butter\\b"], n:[740,0.7,0.6,83], abt:"Kühlregal", el:12},
  {k:["eigelb"], n:[330,16,0.3,29], abt:"Kühlregal", st:18},
  {k:["\\bei\\b","\\beier\\b"], n:[140,12.5,0.7,10], abt:"Kühlregal", st:60},
  {k:["fettarmer reibekäse","reibekäse light"], n:[270,30,0,16], abt:"Kühlregal", becher:90},
  {k:["grana padano","parmesan"], n:[390,33,0,28], abt:"Kühlregal", el:6},
  {k:["käse","mozzarella","gouda"], n:[350,25,0,27], abt:"Kühlregal", becher:90},

  // Trockenwaren (inkl. Konserven, Öle, Soßen)
  {k:["vollkornmehl"], n:[330,13,60,2.5], abt:"Trockenwaren", el:10, becher:120},
  {k:["mehl"], n:[340,11,70,1.5], abt:"Trockenwaren", el:10, becher:120},
  {k:["haferflocken"], n:[370,13.5,59,7], abt:"Trockenwaren", el:10},
  {k:["backpulver","natron"], n:[0,0,0,0], abt:"Trockenwaren", pck:15},
  {k:["zucker"], n:[400,0,100,0], abt:"Trockenwaren", el:12, tl:4},
  {k:["honig"], n:[304,0.3,82,0], abt:"Trockenwaren", el:20, tl:7},
  {k:["glasnudeln"], n:[350,0.2,85,0.1], abt:"Trockenwaren"},
  {k:["lasagneplatte","lasagne-platte"], n:[355,12,70,1.5], abt:"Trockenwaren", st:20},
  {k:["mie-nudeln","mie nudeln"], n:[370,13,68,4], abt:"Trockenwaren"},
  {k:["nudeln","maccheroni","spaghetti","pasta","penne"], n:[355,12,70,1.5], abt:"Trockenwaren"},
  {k:["passierte tomaten","gehackte tomaten","tomaten"], n:[30,1.3,5,0.2], abt:"Trockenwaren"},
  {k:["tomatenmark"], n:[80,4.5,13,0.5], abt:"Trockenwaren", el:15},
  {k:["kidneybohnen","bohnen"], n:[110,8,15,0.5], abt:"Trockenwaren", dose:250},
  {k:["mais\\b"], n:[80,2.9,13,1.2], abt:"Trockenwaren", dose:140},
  {k:["jalapeño","jalapeno"], n:[30,1,5,0.5], abt:"Trockenwaren", el:15},
  {k:["sesamöl"], n:[884,0,0,100], abt:"Trockenwaren", el:12, tl:4},
  {k:["öl\\b","olivenöl","rapsöl"], n:[884,0,0,100], abt:"Trockenwaren", el:12, tl:4},
  {k:["trennspray"], n:[0,0,0,0], abt:"Trockenwaren"},
  {k:["sesam","kürbiskerne","sonnenblumenkerne","körner"], n:[570,20,10,49], abt:"Trockenwaren", el:8, tl:3},
  {k:["erdnüss","erdnuss"], n:[600,25,10,49], abt:"Trockenwaren"},
  {k:["zartbitterschokolade","schokolade"], n:[580,9,30,42], abt:"Trockenwaren", st:5},
  {k:["spekulatiuscreme"], n:[580,3,57,38], abt:"Trockenwaren", el:20},
  {k:["spekulatius"], n:[480,5,72,19], abt:"Trockenwaren", st:7},
  {k:["röstzwiebel"], n:[590,6,40,44], abt:"Trockenwaren", becher:60, el:5},
  {k:["ketchup"], n:[110,1.5,24,0.2], abt:"Trockenwaren", el:18, tl:6},
  {k:["worcestersoße","worcestersauce","worcester"], n:[100,1,20,0], abt:"Trockenwaren", el:15, tl:5, schuss:5},
  {k:["sojasoße","sojasauce"], n:[60,8,6,0], abt:"Trockenwaren", el:15, tl:5},
  {k:["süße chilisoße","chilisoße","chilisauce"], n:[210,0.5,50,0.3], abt:"Trockenwaren", el:18},
  {k:["austernsoße","austernsauce"], n:[100,2,22,0.3], abt:"Trockenwaren", el:18},
  {k:["reisessig","essig"], n:[0,0,0,0], abt:"Trockenwaren"},
  {k:["brühe"], n:[5,0.3,0.5,0.2], abt:"Trockenwaren"},
  {k:["apfelmus","marmelade","nuss-nougat"], n:null, abt:"Trockenwaren"},
  {k:["\\breis\\b"], n:[350,7,78,0.6], abt:"Trockenwaren"},

  // Gewürze
  {k:["salz","pfeffer","kräuter","thymian","oregano","paprikapulver","kreuzkümmel","chilipulver","muskat","lorbeer","zimt","gewürz","knoblauchpulver","senf"], n:[0,0,0,0], abt:"Gewürze"},

  // Getränke / Wasser
  {k:["wasser"], n:[0,0,0,0], abt:"Getränke"}
];

// Ersatz-Tipps (IDEA-21): erscheinen als ⇄ neben passenden Zutaten
window.ERSATZ = [
  {k:["zartbitterschokolade"], t:"1 TL Backkakao (ungesüßt) statt 20 g Schokolade – gibt die gleiche Tiefe, mit weniger Kalorien."},
  {k:["skyr"], t:"Magerquark 1:1 (etwas fester) oder griechischer Joghurt 1:1 (cremiger, mehr Fett). Bei Joghurt den Teig ggf. mit 1–2 EL Mehl mehr ausgleichen."},
  {k:["magerquark","quark"], t:"Skyr 1:1 (etwas cremiger, gleich viel Eiweiß) oder griechischer Joghurt 1:1 (mehr Fett, weicherer Teig)."},
  {k:["griechischer joghurt","joghurt"], t:"Skyr oder Magerquark 1:1 – mit 1–2 EL Milch glatt rühren, damit es so cremig wird wie Joghurt."},
  {k:["dinkelvollkornmehl","vollkornmehl"], t:"Dinkelmehl Type 630 1:1 – heller und lockerer, dann eher etwas weniger Flüssigkeit nehmen."},
  {k:["dinkelmehl"], t:"Weizenmehl Type 550 1:1. Umgekehrt genauso; Dinkelteig nicht zu lange kneten, sonst wird er zäh."},
  {k:["weizenmehl"], t:"Dinkelmehl Type 630 1:1 – nimmt etwas weniger Flüssigkeit auf, ggf. 1 EL Mehl mehr."},
  {k:["saure sahne"], t:"Schmand 1:1 (cremiger, mehr Fett) oder Skyr/griechischer Joghurt 1:1 (leichter, nicht mehr kochen lassen)."},
  {k:["schmand"], t:"Saure Sahne 1:1 (leichter) oder Crème fraîche 1:1 (verträgt Hitze am besten)."},
  {k:["schlagsahne","sahne"], t:"Kochsahne 15 % 1:1 (leichter) oder Milch mit 1 TL Speisestärke je 100 ml."},
  {k:["hähnchen"], t:"Pute 1:1 (z. B. Putenbrust statt Hähnchenbrust) – gleiche Garzeit."},
  {k:["\\bpute"], t:"Hähnchen 1:1 – gleiche Garzeit."},
  {k:["rinderhack"], t:"Gemischtes Hack 1:1 (saftiger) oder Putenhack 1:1 (magerer, kräftig würzen)."},
  {k:["hackfleisch"], t:"Rinderhack 1:1 (magerer) oder Putenhack 1:1 (leichter, kräftig würzen)."},
  {k:["grana padano","parmesan"], t:"Parmesan bzw. Grana Padano 1:1, auch Bergkäse funktioniert."},
  {k:["milch\\b"], t:"Haferdrink oder Sojadrink 1:1."},
  {k:["honig"], t:"Zucker oder Ahornsirup 1:1."},
  {k:["butterschmalz"], t:"Rapsöl 1:1 (hoch erhitzbar)."},
  {k:["butter\\b"], t:"Zum Braten: Rapsöl oder Butterschmalz 1:1."},
  {k:["backpulver"], t:"1 Päckchen = 15 g ≈ 3 gestrichene TL. Notfalls ½ TL Natron + 1 EL Zitronensaft je Päckchen."},
  {k:["mie-nudeln"], t:"Spaghetti oder Udon-Nudeln – nach Packung kochen."},
  {k:["reisessig"], t:"Milder Weißweinessig oder Apfelessig mit 1 Prise Zucker."},
  {k:["fettarmer reibekäse","reibekäse light"], t:"Normaler Reibekäse 1:1 (mehr Fett) oder light Mozzarella."},
  {k:["pizzateig"], t:"Blätterteig aus dem Kühlregal 1:1 (knuspriger, etwas fettiger) oder selbst gemachter Pizzateig aus ca. 250 g Mehl."},
  {k:["worcestersoße"], t:"1 Spritzer Sojasoße mit etwas Essig – gibt eine ähnlich würzige Note."},
  {k:["protein-wrap"], t:"Normaler Weizen-Wrap 1:1 (weniger Eiweiß) oder 2 Scheiben Vollkorntoast."},
  {k:["spekulatiuscreme"], t:"Nuss-Nougat-Creme 1:1 – anderer Geschmack, aber genauso cremig."},
  {k:["mais\\b"], t:"Erbsen oder gewürfelte Paprika in gleicher Menge."}
];
