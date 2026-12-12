# P-CL-010 – Namensnennung in den Spieloberflächen

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-002) |
| Bezug | WO-002 (verlangt Vorschlag statt Umsetzung), P-CL-001 Teil A Punkt 4, AK-19 |
| Dringlichkeit | mittel |

**Hinweis:** keine Rechtsberatung.

## Problem
[C] Keine der vier Spieldateien enthält eine Urheber- oder Lizenzangabe. Eine Namensnennung gibt es nur im Footer der Stationsübersicht `games/index.html` und in `ATTRIBUTION.md`. Wer ein Spiel direkt aufruft (Direkt-URL, Lesezeichen, geteilter Link), sieht keinen Hinweis auf Urheber, Lizenz oder Bearbeitung. CC BY-SA 4.0 erlaubt die Namensnennung in „jeder angemessenen Art und Weise“ (Abschnitt 3(a)(2)), etwa per Link. Ein Hinweis im Spiel selbst ist die robusteste Form.

## Vorgeschlagene Alternative
Eine einzeilige, unaufdringliche Angabe auf Start- und Endbildschirm jedes Spiels, zum Beispiel:
- unverändert: „Spiel: ‚Tasten-Jagd‘ von Alexander Trapp · Lizenz CC BY-SA 4.0 · Herkunft“
- bearbeitet: „Nach ‚Desktop-Challenge‘ von Alexander Trapp, bearbeitet von ComputerCampus · CC BY-SA 4.0 · Herkunft“

„Herkunft“ verlinkt auf `NOTICE.md` bzw. `ATTRIBUTION.md`. Der Text erscheint nicht während laufender Aufgaben (keine Ablenkung).

**Wichtig:** In den unveränderten Spielen (tastatur, tipp-rennen) wäre das eine Bearbeitung. Dann wären beide als „bearbeitet“ zu führen. Alternative ohne Eingriff in diese Dateien: Die Plattform zeigt die Angabe beim Aufruf über eine umgebende Seite oder einen Rahmen an (passt zur Modulschnittstelle P-CL-002).

## Begründung
Dauerhafte, kontextnahe Namensnennung, auch bei Direktaufruf. Würdigt den Urheber sichtbar gegenüber Lehrkräften und Lernenden.

## Vor- und Nachteile
- Vorteile: rechtlich robuster, transparent.
- Nachteile: Eingriff in Spieldateien. Unveränderte Spiele verlieren den Status „unverändert“, wenn die Angabe in der Datei selbst steht.

## Risiken und Abhängigkeiten
Abhängig von der Rückmeldung von Alexander Trapp (D-011: Nilesh kontaktiert ihn) und von P-CL-002 (umgebende Seite oder Rahmen). Implementierung erst nach Freigabe als eigener Auftrag. Kollisionen mit WO-004 (games/index.html) vermeiden.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | 1–2 h je Variante [A] |
| Kosten | gering |
| Sicherheit | neutral |
| Wartbarkeit | neutral; Variante „Rahmen“ zentral pflegbar |

## Empfehlung
Die Antwort von Alexander Trapp abwarten. Danach für die bearbeiteten Spiele (maus, touchpad) die Angabe direkt im Spiel umsetzen und für die unveränderten Spiele die Angabe über die Plattform anzeigen, damit sie unverändert bleiben.

## Prüfbelege versus Annahmen
- Geprüft [C]: `grep` nach „Trapp“, „altra102“, „CC BY“ in allen vier `index.html`: keine Treffer.
- Annahme [A]: Auslegung „angemessene Art und Weise“.
