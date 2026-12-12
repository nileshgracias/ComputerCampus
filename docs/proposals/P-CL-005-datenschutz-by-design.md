# P-CL-005 – Datenschutz by Design für Konten, Lernprofile und Nachteilsausgleich

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | AK-02, AK-11, AK-13, AK-14, AK-16 (inkl. AK-16-001/D-008), D-003, D-004 |
| Dringlichkeit | mittel (vor Datenmodell und Backend-Architektur) |

**Hinweis:** keine Rechtsberatung. Abstimmung mit Datenschutzbeauftragten der Schulen bzw. Schulträger erforderlich.

## Problem
- [C] Bestenlisten speichern Klarnamen auf geteilten Geräten und zeigen sie Folgenutzern. Maus und Touchpad fragen den Namen ohne Zweck ab.
- [A] D-004 plant individuellen Nachteilsausgleich und Lernprofile. Werden Gründe (Diagnosen, Förderbedarf) gespeichert, sind das Gesundheitsdaten nach Art. 9 DSGVO, bei Kindern besonders schutzwürdig.
- [A] Historische Lernverläufe und automatische Differenzierung sind Profilbildung. Eine DSFA ist wahrscheinlich erforderlich.

## Vorgeschlagene Alternative
1. **Pseudonyme Konten:** Klassencode plus Pseudonym/Avatar. Die Zuordnung zu realen Namen liegt nur bei der Lehrkraft (lokal oder im Lehrkraft-Backend getrennt verschlüsselt).
2. **Nachteilsausgleich als Einstellungen, nicht als Gründe:** z. B. `timeFactor: 1.5`, `hints: always`, `reducedMotion: true`. Keine Diagnosen, keine Freitexte zu Ursachen.
3. **Datenminimierung:** Je Kompetenz nur bestanden/Teilergebnisse und Zeitpunkt, keine Rohdaten wie Mausbewegungen. Speicherfristen festlegen (z. B. Löschung am Schuljahresende, Export für Schule).
4. **Rollen und Rechte:** Schüler sehen nur sich, Lehrkräfte nur eigene Gruppen, Entwickler-Backend ohne Zugriff auf Produktivdaten.
5. **Bestenlisten:** standardmäßig aus. Wenn an, dann nur Pseudonym und nur in der Klassenansicht der Lehrkraft.
6. **Dokumente:** Verzeichnis der Verarbeitungstätigkeiten (Vorlage für Schulen), AV-Vertrag mit Hoster (deutscher Server, D-003), DSFA-Vorlage, kindgerechte Datenschutzhinweise.
7. **Testdaten:** Generator für fiktive Datenbestände gemäß D-008, im Repository nur Generator und Seed, keine Echtdaten.

## Begründung
Schulen können das Produkt nur einsetzen, wenn es datenschutzrechtlich freigabefähig ist. Datensparsamkeit vereinfacht zudem Offline-Sync und Sicherheit.

## Vor- und Nachteile
- Vorteile: Einsatzfähigkeit in Schulen, geringeres Schadenspotenzial bei Vorfällen.
- Nachteile: Weniger Analysemöglichkeiten. Die Wiederherstellung vergessener Pseudonyme muss gelöst werden.

## Risiken und Abhängigkeiten
Unterschiedliche Landesvorgaben (Zielländer offen). Abhängig von AK-02/11/13/16 und P-CL-004.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | mittel, hauptsächlich Konzeption |
| Kosten | ggf. externe Datenschutzberatung |
| Sicherheit | deutlich besser |
| Wartbarkeit | besser (kleineres Datenmodell) |

## Empfehlung
Punkte 1–5 als Leitlinien in AK-16/AK-11 aufnehmen, bevor das Datenmodell entworfen wird. Namensabfrage und Bestenlisten in den Altspielen im nächsten Fehlerbehebungsauftrag entfernen bzw. abschalten.

## Prüfbelege versus Annahmen
- Geprüft [C]: Speicherorte und Inhalte (`localStorage`), Namensabfragen.
- Annahme [A]: DSGVO-Einordnung, DSFA-Pflicht, Landesrecht.
