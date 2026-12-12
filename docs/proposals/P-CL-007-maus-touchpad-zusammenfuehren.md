# P-CL-007 – Maus- und Touchpad-Training zusammenführen; Touchpad-Nachweis ehrlich formulieren

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | AK-06, AK-14, Geräteauswahl in `js/app.js`, Freischaltung in `games/index.html` |
| Dringlichkeit | niedrig–mittel (beim Referenzgebäude umsetzen) |

## Problem
- [C] `games/touchpad` ist eine fast vollständige Kopie von `games/maus`. Jede Korrektur ist doppelt nötig.
- [C/A] Ob ein Touchpad oder eine Maus benutzt wurde, kann der Browser nicht zuverlässig unterscheiden (beide `pointerType = "mouse"`). „Touchpad bestanden“ ist kein technischer Nachweis. Eine Lehrkraft könnte das falsch verstehen.
- [C] Falsche Aktionen werden nicht gewertet: Ein Doppelklick löst Einfachklick-Aufgaben (B-03).

## Vorgeschlagene Alternative
1. Ein Spielkern mit **Geräteprofil** (Texte, Hilfegrafiken, Speicherschlüssel) als Konfiguration, z. B. `?device=touchpad`. Lizenz bleibt CC BY-SA 4.0 (Bearbeitung).
2. Ergebnisse als „**geübt mit: Touchpad (Selbstauskunft)**“ kennzeichnen, in der Lehrkraft-Sicht ebenfalls.
3. Optional: Einfachklick-Aufgaben bewerten, ob innerhalb von ~300 ms ein zweiter Klick folgt (dann kein Treffer). Das ist eine fachliche Entscheidung.
4. Zeitbudget (B-01) fachlich klären und als Konfiguration ablegen (Nachteilsausgleich über Zeitfaktor).

## Begründung
Weniger Wartungsaufwand und ehrlichere Aussagen. Die Bewertung entspricht dann der Lernzielformulierung.

## Vor- und Nachteile
- Vorteile: eine Codebasis, konsistente Weiterentwicklung.
- Nachteile: Umbau einer funktionierenden Komponente. Erneute Tests nötig.

## Risiken und Abhängigkeiten
Abhängig von P-CL-002 (Adapter) und Antworten zu offenen Fragen 1–3 im Bericht. Regressionsrisiko gering, wenn die E2E-Tests aus WO-001 vorher in CI laufen (P-CL-006).

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | 1–2 Tage [A] |
| Kosten | gering |
| Sicherheit | neutral |
| Wartbarkeit | besser |

## Empfehlung
Im Rahmen des Referenzgebäudes Maus & Tastatur umsetzen, nicht vorher isoliert.

## Prüfbelege versus Annahmen
- Geprüft [C/T]: Diff maus/touchpad; identische Spiellogik; T06/T07.
- Annahme [A]: Browserverhalten bei der Geräteerkennung (Spezifikation von Pointer Events, nicht auf Geräten getestet).
