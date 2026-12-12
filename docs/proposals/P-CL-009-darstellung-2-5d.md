# P-CL-009 – Darstellung: isometrisches 2,5D als Alternative zu echtem 3D

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | GAME_DESIGN („dreidimensionale Innenräume“), D-006 (Technologieauswahl offen), ROADMAP Schritt 2, AK-04, AK-18 |
| Dringlichkeit | mittel (im Machbarkeitsprototyp vergleichen) |

## Problem
[A] Echte 3D-Innenräume (WebGL/Three.js/Engine) bedeuten hohen Grafikaufwand, große Assets (Offline-Pakete), hohe Geräteanforderungen (ältere Chromebooks und Tablets), Bewegungsübelkeit und schwierige Barrierefreiheit (Screenreader, Tastaturnavigation). Ein Gerätemindeststandard ist noch nicht definiert.

## Vorgeschlagene Alternative
Außenwelt **und** Innenräume in isometrischer 2,5D-Darstellung (vorgerenderte oder gezeichnete Grafiken; Canvas/WebGL-2D oder SVG/DOM). Lernstationen bleiben normale, barrierearme HTML-Oberflächen, die über Hotspots geöffnet werden. Navigation zusätzlich über eine zugängliche Liste bzw. ein Menü. Echtes 3D bleibt optional für einzelne Stationen (z. B. Computerwerkstatt: PC zusammenbauen), wo es didaktisch Mehrwert bringt.

## Begründung
Die motivierende Campus-Wirkung bleibt erhalten, Kosten, Ladezeit und Gerätelast sinken deutlich, und Barrierefreiheit wird realistisch. Die Vorlage aus Issue #1 (isometrische Strategiespielkarte) passt ebenfalls zu 2,5D. Dort nur Stil-Inspiration, keine fremden Assets verwenden.

## Vor- und Nachteile
- Vorteile: geringere Komplexität und Kosten, bessere Performance, Offline-fähig, leichter für parallele Agenten (gemeinsamer Grafikstil per Vorlage).
- Nachteile: weniger Immersion als freie 3D-Räume. Grafikproduktion für viele Ansichten nötig.

## Risiken und Abhängigkeiten
Abhängig vom Gerätemindeststandard (offene Frage 8) und von der fachlichen Bewertung durch Nilesh/Kim (pädagogischer Mehrwert von 3D). Grafikerstellung, Bildrechte und KI-Bilder sind lizenzrechtlich zu klären (P-CL-001).

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | voraussichtlich deutlich geringer als 3D [A] |
| Kosten | geringer (keine 3D-Modellierung) |
| Sicherheit | neutral |
| Wartbarkeit | besser (weniger Technologie-Stack) |

## Empfehlung
Im Machbarkeitsprototyp beide Varianten mit demselben Raum (Maus & Tastatur) auf dem schwächsten Zielgerät vergleichen: Ladezeit, FPS, Barrierefreiheit, Aufwand. Danach entscheiden.

## Prüfbelege versus Annahmen
- Geprüft [C]: GAME_DESIGN, Issue #1, ROADMAP.
- Annahme [A]: gesamte Aufwands- und Performance-Bewertung (Erfahrungswerte, nicht im Projekt gemessen).
