# Urheber- und Lizenzhinweise

Stand: 12.12.2026 (WO-002). Diese Datei nennt Herkunft, Urheber, Lizenz und Bearbeitungsstatus der in ComputerCampus enthaltenen Lernspiele.

> **Kein Rechtsrat.** Die Angaben beruhen auf den öffentlich einsehbaren Originalrepositorys und der Git-Historie dieses Repositorys. Eine Lizenz für die übrige ComputerCampus-Plattform ist **nicht** festgelegt. Diese Datei trifft dazu keine Aussage.

## Übersicht

| Spiel in ComputerCampus | Originalwerk | Urheber | Lizenz | Status |
|---|---|---|---|---|
| `games/maus/` | Desktop-Challenge – Maustraining | Alexander Trapp | CC BY-SA 4.0 | **bearbeitet** |
| `games/touchpad/` | abgeleitet aus Desktop-Challenge – Maustraining | Alexander Trapp (Original); Bearbeitung ComputerCampus | CC BY-SA 4.0 | **bearbeitet** (Bearbeitung einer Bearbeitung) |
| `games/tastatur/` | Tasten-Jagd – Tastaturtraining | Alexander Trapp | CC BY-SA 4.0 | **unverändert** |
| `games/tipp-rennen/` | Tipp-Rennen – Sonderzeichen | Alexander Trapp | CC BY-SA 4.0 | **unverändert** |

Lizenz: Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-SA 4.0), https://creativecommons.org/licenses/by-sa/4.0/legalcode.de (deutsche Kurzfassung: https://creativecommons.org/licenses/by-sa/4.0/deed.de). Der vollständige Lizenztext liegt als `LICENSE` in jedem Spielverzeichnis. Er ist eine unveränderte Kopie der `LICENSE`-Datei der Originalrepositorys (in allen drei Originalen identisch, SHA-256 `28a9529c…1cf5`).

**Gewährleistungsausschluss:** Gemäß Abschnitt 5 der Lizenz wird das lizenzierte Material ohne Gewähr und „wie besehen“ bereitgestellt. Das gilt für die Originale wie für die Bearbeitungen.

Originalurheber Alexander Trapp: GitHub-Konto [altra102](https://github.com/altra102). Die Namensangabe stützt sich auf die Autorenangaben der Commits in den Originalrepositorys und auf die bisherige Namensnennung in ComputerCampus.

---

## 1. Desktop-Challenge – Maustraining → `games/maus/`

- **Original:** https://github.com/altra102/maustraining_ikg
- **Übernommene Fassung:** `index.html` aus Commit `32c3b5716390e5f5d1812690b83a8b70ef65f19f` (10.06.2026). Die Lizenz wurde dort am 17.06.2026 mit Commit `040954e39091f850364905a1fea0d655d32ef5ff` hinzugefügt. Prüfsumme der übernommenen Datei (SHA-256): `2dd09de9c4a2060723b23e6a0a8e0c641ef61a84ef54e179573974b397b23d7b`.
- **Import in ComputerCampus:** Commit `a703d60` (30.10.2026), byte-identisch mit dem Original.
- **Status: bearbeitet.** Die Bearbeitungen stammen vom ComputerCampus-Projekt (Commits im Konto von Nilesh Gracias; laut Projektleitung teilweise mit Unterstützung von ChatGPT erstellt).
- **Lizenz der Bearbeitung:** Die Bearbeitung steht gemäß Abschnitt 3(b) der Lizenz unter **CC BY-SA 4.0**.
- **Wesentliche Änderungen** (vollständig nachvollziehbar in der Git-Historie, Commits `f715729` bis `1d18190`, 30./31.10.2026):
  - zusätzliche Aufgabe „Rechtsklick“ mit Kontextmenü-Rückmeldung, eigene Farbe und Hilfeanimation, im Übungsmodus erste Aufgabe;
  - adaptive Bedienungshilfe (Seitenleiste) im Übungsmodus, in der Challenge ausgeblendet;
  - Regelbildschirm und neue Challenge: 5 Bedienhandlungen × 15 ausbalancierte, zufällig gemischte Aufgaben, Bestehen ab 12/15 je Bedienhandlung, Gesamtlimit 8 Minuten, 10 Sekunden je Aufgabe, Fortschrittsanzeige je Bedienhandlung;
  - Speicherung des Bestehens im Browser (`computercampus-progress-v1`) zur Freischaltung weiterer Stationen;
  - Bestenliste in der Challenge ausgeblendet, Link zur ComputerCampus-Stationsübersicht, geänderte Titel und Texte, sichtbare Versionsangabe.

## 2. Touchpad-Training → `games/touchpad/`

- **Grundlage:** die bearbeitete Fassung `games/maus/` (siehe 1), damit mittelbar das Original von Alexander Trapp.
- **Entstehung:** Commit `08d321c` (31.10.2026) im ComputerCampus-Repository. Laut Projektleitung von Nilesh Gracias gemeinsam mit ChatGPT (Kim) erstellt.
- **Status: bearbeitet** (Bearbeitung einer Bearbeitung). Es ist kein eigenständiges, aus einer anderen Quelle übernommenes Spiel.
- **Lizenz der Bearbeitung:** **CC BY-SA 4.0** (Abschnitt 3(b) der Lizenz).
- **Wesentliche Änderungen gegenüber `games/maus/`:** Titel, Aufgabentexte und Bedienungshilfe für Touchpad-Bedienung (Tippen, Doppeltippen, Zwei-Finger-Klick, Ziehen), angepasste Hilfegrafik, eigener Fortschrittseintrag (`progress.touchpad`). Spielablauf und Bewertungsregeln sind gleich geblieben.

## 3. Tasten-Jagd – Tastaturtraining → `games/tastatur/`

- **Original:** https://github.com/altra102/tastatur_training
- **Übernommene Fassung:** `index.html` aus Commit `7607ac5e72d15ce27899de8c72f6b895fd321062` (15.06.2026). Lizenz hinzugefügt am 17.06.2026, Commit `4ded8c7229f574a32103a89cb7a5d1cabde28653`. SHA-256: `d71db108c6e51a500afa4815869ea5859001a492eecb525d3d5247d8b5436b1d`.
- **Import:** Commit `60ee61e` (30.10.2026).
- **Status: unverändert.** Die Datei ist byte-identisch mit dem Original (gleiche Prüfsumme).

## 4. Tipp-Rennen – Sonderzeichen → `games/tipp-rennen/`

- **Original:** https://github.com/altra102/tipp-rennen-sonderzeichen
- **Übernommene Fassung:** `index.html` aus Commit `1d0dd942378852b017bdb18eef03df8e9861295c` (22.06.2026, nach Hinzufügen der Lizenz am 17.06.2026, Commit `cf2f2e0e2ff3923dbb7f681156a1a39c9a7e2d9d`). SHA-256: `93b084411578c31ab252772837db9f79b9d461d1c1bc96093ac5d5efc1708cd2`.
- **Import:** Commit `6813e43` (30.10.2026).
- **Status: unverändert.** Die Datei ist byte-identisch mit dem Original (gleiche Prüfsumme).

---

## Ergänzende ComputerCampus-Dateien

Startseite (`index.html`), Stationsübersicht (`games/index.html`), `css/style.css` und `js/app.js` sind eigene Dateien des ComputerCampus-Projekts und keine Bearbeitungen der oben genannten Spiele. Für sie ist **noch keine Lizenz festgelegt**. Die Entscheidung liegt bei der Projektleitung.

## Pflege dieser Datei

Bei jeder künftigen Änderung an einem Spiel wird hier der Status angepasst und die Änderung kurz beschrieben, mit Verweis auf die Commits. Frühere Änderungshinweise bleiben erhalten (Abschnitt 3(a)(1)(B) der Lizenz). Die Originalrepositorys und ihre Lizenzdateien bleiben die maßgeblichen Quellen.
