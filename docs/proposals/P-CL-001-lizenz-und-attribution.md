# P-CL-001 – Lizenz- und Attributionskorrektur, langfristige Lizenzstrategie

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | AK-19 (Lizenzierung), ATTRIBUTION.md, D-006 (Baukasten), Bericht WO-001 Abschnitt 6 |
| Dringlichkeit | **hoch** für Teil A (Korrektur), mittel für Teil B (Strategie) |

**Hinweis:** technische Einschätzung, keine Rechtsberatung.

## Problem
- [C] `ATTRIBUTION.md` bezeichnet alle Spiele als „unveränderte Ausgangsversionen“. `games/maus` ist aber eine Bearbeitung, `games/touchpad` eine weitere Bearbeitung, und das Touchpad-Spiel fehlt in der Datei ganz.
- [C] CC BY-SA 4.0 verlangt einen Änderungsvermerk (Abschnitt 3(a)(1)(B)) und die Weitergabe von Bearbeitungen unter BY-SA 4.0 oder einer kompatiblen Lizenz (3(b)). Beides fehlt.
- [C] In den Spieldateien steht keine Namensnennung. Für den eigenen ComputerCampus-Code ist keine Lizenz festgelegt.

## Vorgeschlagene Alternative
**Teil A – kurzfristige Korrektur (reine Dokumentation, eigener Kleinauftrag):**
1. Für jedes Spiel in `ATTRIBUTION.md` angeben: Urheber, Originalrepository mit Commit-Hash, Lizenz mit Link, Haftungsausschluss-Hinweis, Status „unverändert“ oder „bearbeitet“ samt kurzer Änderungsliste (Rechtsklick, Challenge 5×15, Bedienungshilfe, Fortschrittsspeicherung …) und Verweis auf die Git-Historie (`a703d60..dec3fba`).
2. Touchpad-Spiel ergänzen: „Bearbeitung von ‚Desktop-Challenge – Maustraining‘ (A. Trapp) durch ComputerCampus; lizenziert unter CC BY-SA 4.0.“
3. Ausdrücklich erklären: „Die Bearbeitungen in games/maus und games/touchpad stehen unter CC BY-SA 4.0.“
4. Den Originallizenztext als `LICENSE` in jedes Spielverzeichnis kopieren. Eine einzeilige Namensnennung mit Link im Endbildschirm bzw. Footer jedes Spiels ergänzen (betrifft Spieldateien, daher Implementierungsfreigabe nötig).

**Teil B – langfristige Strategie (Entscheidungsvorlage):**
- Übernommene und bearbeitete Spiele bleiben dauerhaft CC BY-SA 4.0, als eigenständige Module getrennt vom Plattformcode (siehe P-CL-002).
- Lizenz für eigenen Plattformcode wählen. Optionen und Folgen stehen im Bericht WO-001, Abschnitt 6.4. Meine Empfehlung, falls Offenheit für Schulen und zugleich spätere kommerzielle Optionen gewünscht sind: **AGPL-3.0 für Plattformcode, CC BY-SA 4.0 (oder CC BY 4.0) für Lerninhalte**. Eine Dual-Lizenz wäre später möglich, wenn alle Beiträge rechtlich gebündelt sind.
- **Vor der Festlegung:** Ziele klären (OER, Open Source, Erlösmodell), Rechte an KI-generierten Beiträgen rechtlich prüfen, Beitragsregeln festlegen (wer sind Rechteinhaber, CLA/DCO), Alexander Trapp kontaktieren (Information, ggf. Zustimmung zu einer zusätzlichen Lizenz).
- Name und Logo „ComputerCampus“ unabhängig davon markenrechtlich betrachten.

## Begründung
Teil A behebt einen bestehenden Lizenzverstoß mit sehr geringem Aufwand. Teil B verhindert, dass später eine Lizenz gewählt wird, die mit den übernommenen Teilen oder einem Erlösmodell kollidiert.

## Vor- und Nachteile
- Vorteile: Rechtssicherheit, faire Würdigung des Urhebers, klare Grundlage für Agentenarbeit (welcher Code darf wohin).
- Nachteile: Teil B legt das Projekt fest. Copyleft (AGPL) kann manche kommerziellen Partner abschrecken, permissive Lizenzen erlauben proprietäre Abspaltungen.

## Risiken und Abhängigkeiten
Abhängig von Rechtsprüfung, P-CL-002 (technische Trennung) und den Projektzielen (AK-01). Risiko bei Untätigkeit: Lizenzverstoß bleibt öffentlich sichtbar.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | Teil A: ca. 1–2 h. Teil B: Abstimmung plus ggf. externe Rechtsberatung |
| Kosten | ggf. Rechtsberatung |
| Sicherheit | keine Auswirkung |
| Wartbarkeit | besser: klare Herkunft je Modul |

## Empfehlung
Teil A kurzfristig als Dokumentationsauftrag freigeben, Punkt 4 als kleinen Implementierungsauftrag. Teil B als Entscheidung im Rahmen von AK-19 vor Beginn des Baukastens treffen.

## Prüfbelege versus Annahmen
- Geprüft [C]: Byte-Vergleich bzw. Diff aller vier Spiele gegen die Originale, Lizenztexte der Originale, Git-Historie, Inhalt von ATTRIBUTION.md.
- Annahme [A]: Auslegung von „Sammlung vs. Bearbeitung“, Bewertung von Anmelde- und Bezahlzugängen, Rechtslage zu KI-Code.
