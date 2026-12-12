# QA-Gesamtstatus: ❌ NICHT BESTANDEN

Lauf: **verbindlicher Freigabelauf** (chromium, firefox, webkit).
Berichtsdateien: results-chromium.json, results-firefox.json, results-webkit.json

| Kategorie | bestanden | rot / nicht ausgeführt | davon nicht ausgeführt |
|---|---|---|---|
| F – Funktionsprüfung (Pflicht) | 222 | 0 | 0 |
| B – Bekannter Anwendungsfehler (Pflicht) | 0 | 30 | 0 |
| R – Nicht erfüllte Anforderung (Pflicht) | 0 | 12 | 0 |
| L – Repository-Prüfung (Pflicht) | 10 | 0 | 0 |
| I – Informativ | 48 | 0 | 0 |

## Rote Pflichtprüfungen
| Kat. | Browser | Prüfung | Ergebnis | Meldung |
|---|---|---|---|---|
| B | chromium | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=mouse Fortschritt={} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | firefox | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=mouse Fortschritt={} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | webkit | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=mouse Fortschritt={} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | chromium | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=mouse Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | firefox | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=mouse Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | webkit | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=mouse Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | chromium | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=touchpad Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | firefox | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=touchpad Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | webkit | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=touchpad Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | chromium | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=touchpad Fortschritt={"touchpad":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | firefox | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=touchpad Fortschritt={"touchpad":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | webkit | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=touchpad Fortschritt={"touchpad":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | chromium | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=both Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | firefox | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=both Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | webkit | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=both Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | chromium | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=both Fortschritt={"touchpad":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | firefox | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=both Fortschritt={"touchpad":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | webkit | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=both Fortschritt={"touchpad":true} | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | chromium | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=both Fortschritt={"mouse":true,"touchpad":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | firefox | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=both Fortschritt={"mouse":true,"touchpad":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | webkit | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=both Fortschritt={"mouse":true,"touchpad":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | chromium | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=null Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | firefox | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=null Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | webkit | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=null Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | chromium | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=ungueltig Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | firefox | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=ungueltig Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | webkit | B-08b Sperrbutton nach Freischaltung verborgen – Gerät=ungueltig Fortschritt={"mouse":true} | ROT – Fehler reproduziert | Error: expect(locator).toBeHidden() failed |
| B | chromium | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=mouse Fortschritt=kaputt{ | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | firefox | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=mouse Fortschritt=kaputt{ | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| B | webkit | B-08a Gesperrter Tastatur-Link nicht sichtbar/fokussierbar/bedienbar – Gerät=mouse Fortschritt=kaputt{ | ROT – Fehler reproduziert | Error: Link ist sichtbar |
| R | chromium | R-01 Gesperrte Station tastatur ist ohne Freischaltung nicht direkt startbar | ROT – Anforderung nicht erfüllt | Error: tastatur ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht) |
| R | firefox | R-01 Gesperrte Station tastatur ist ohne Freischaltung nicht direkt startbar | ROT – Anforderung nicht erfüllt | Error: tastatur ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht) |
| R | webkit | R-01 Gesperrte Station tastatur ist ohne Freischaltung nicht direkt startbar | ROT – Anforderung nicht erfüllt | Error: tastatur ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht) |
| R | chromium | R-01 Gesperrte Station tipp-rennen ist ohne Freischaltung nicht direkt startbar | ROT – Anforderung nicht erfüllt | Error: tipp-rennen ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht) |
| R | firefox | R-01 Gesperrte Station tipp-rennen ist ohne Freischaltung nicht direkt startbar | ROT – Anforderung nicht erfüllt | Error: tipp-rennen ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht) |
| R | webkit | R-01 Gesperrte Station tipp-rennen ist ohne Freischaltung nicht direkt startbar | ROT – Anforderung nicht erfüllt | Error: tipp-rennen ist per Direkt-URL ohne Freischaltung startbar (clientseitige Sperre nur in der Übersicht) |
| R | chromium | R-02 maus: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029) | ROT – Anforderung nicht erfüllt | Error: Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt) |
| R | firefox | R-02 maus: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029) | ROT – Anforderung nicht erfüllt | Error: Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt) |
| R | webkit | R-02 maus: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029) | ROT – Anforderung nicht erfüllt | Error: Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt) |
| R | chromium | R-02 touchpad: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029) | ROT – Anforderung nicht erfüllt | Error: Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt) |
| R | firefox | R-02 touchpad: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029) | ROT – Anforderung nicht erfüllt | Error: Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt) |
| R | webkit | R-02 touchpad: Doppelklick auf Einfachklick-Ziel wird nicht als erfolgreicher Einfachklick gewertet (D-029) | ROT – Anforderung nicht erfüllt | Error: Doppelklick wurde als erfolgreicher Einfachklick gezählt (D-029 nicht erfüllt) |

## Informative Ergebnisse (ohne Einfluss auf den Status)
| Browser | Prüfung | Status | Ergebnis |
|---|---|---|---|
| chromium | I-20 Tastatur: Combo-, Zeit- und Bestenlistenverhalten (nicht spezifiziert) | passed | Punkte je Treffer: 10, 10, 15; Zeit je Aufgabe (ms): {"1":5000,"2":10000}; Bestenliste speichert Namen lokal (Schlüssel tastenjagd_v1). |
| firefox | I-20 Tastatur: Combo-, Zeit- und Bestenlistenverhalten (nicht spezifiziert) | passed | Punkte je Treffer: 10, 10, 15; Zeit je Aufgabe (ms): {"1":5000,"2":10000}; Bestenliste speichert Namen lokal (Schlüssel tastenjagd_v1). |
| webkit | I-20 Tastatur: Combo-, Zeit- und Bestenlistenverhalten (nicht spezifiziert) | passed | Punkte je Treffer: 10, 10, 15; Zeit je Aufgabe (ms): {"1":5000,"2":10000}; Bestenliste speichert Namen lokal (Schlüssel tastenjagd_v1). |
| chromium | I-10 Barrierefreiheit (axe) Startzustand / | passed | color-contrast (serious) × 15 |
| firefox | I-10 Barrierefreiheit (axe) Startzustand / | passed | color-contrast (serious) × 15 |
| webkit | I-10 Barrierefreiheit (axe) Startzustand / | passed | color-contrast (serious) × 15 |
| chromium | I-10 Barrierefreiheit (axe) Startzustand /games/ | passed | color-contrast (serious) × 5 |
| firefox | I-10 Barrierefreiheit (axe) Startzustand /games/ | passed | color-contrast (serious) × 5 |
| webkit | I-10 Barrierefreiheit (axe) Startzustand /games/ | passed | color-contrast (serious) × 5 |
| chromium | I-10 Barrierefreiheit (axe) Startzustand /games/maus/ | passed | color-contrast (serious) × 2 |
| firefox | I-10 Barrierefreiheit (axe) Startzustand /games/maus/ | passed | color-contrast (serious) × 2 |
| webkit | I-10 Barrierefreiheit (axe) Startzustand /games/maus/ | passed | color-contrast (serious) × 2 |
| chromium | I-10 Barrierefreiheit (axe) Startzustand /games/touchpad/ | passed | color-contrast (serious) × 2 |
| firefox | I-10 Barrierefreiheit (axe) Startzustand /games/touchpad/ | passed | color-contrast (serious) × 2 |
| webkit | I-10 Barrierefreiheit (axe) Startzustand /games/touchpad/ | passed | color-contrast (serious) × 2 |
| chromium | I-10 Barrierefreiheit (axe) Startzustand /games/tastatur/ | passed | keine Verstöße gefunden |
| firefox | I-10 Barrierefreiheit (axe) Startzustand /games/tastatur/ | passed | keine Verstöße gefunden |
| webkit | I-10 Barrierefreiheit (axe) Startzustand /games/tastatur/ | passed | keine Verstöße gefunden |
| chromium | I-10 Barrierefreiheit (axe) Startzustand /games/tipp-rennen/ | passed | color-contrast (serious) × 2 |
| firefox | I-10 Barrierefreiheit (axe) Startzustand /games/tipp-rennen/ | passed | color-contrast (serious) × 2 |
| webkit | I-10 Barrierefreiheit (axe) Startzustand /games/tipp-rennen/ | passed | color-contrast (serious) × 2 |
| chromium | I-11 Barrierefreiheit (axe) laufende Maus-Challenge | passed | color-contrast (serious) × 2 |
| firefox | I-11 Barrierefreiheit (axe) laufende Maus-Challenge | passed | color-contrast (serious) × 1 |
| webkit | I-11 Barrierefreiheit (axe) laufende Maus-Challenge | passed | color-contrast (serious) × 2 |
| chromium | I-12 Performance-Basislinie / | passed | {"domContentLoadedMs":18,"loadMs":19,"documentBytes":3664,"resources":2,"totalBytes":8293} |
| firefox | I-12 Performance-Basislinie / | passed | {"domContentLoadedMs":33,"loadMs":41,"documentBytes":3664,"resources":3,"totalBytes":8602} |
| webkit | I-12 Performance-Basislinie / | passed | {"domContentLoadedMs":45,"loadMs":45,"documentBytes":3676,"resources":2,"totalBytes":8329} |
| chromium | I-12 Performance-Basislinie /games/ | passed | {"domContentLoadedMs":23,"loadMs":23,"documentBytes":4461,"resources":1,"totalBytes":6772} |
| firefox | I-12 Performance-Basislinie /games/ | passed | {"domContentLoadedMs":42,"loadMs":42,"documentBytes":4461,"resources":2,"totalBytes":7081} |
| webkit | I-12 Performance-Basislinie /games/ | passed | {"domContentLoadedMs":19,"loadMs":38,"documentBytes":4474,"resources":1,"totalBytes":6797} |
| chromium | I-12 Performance-Basislinie /games/maus/ | passed | {"domContentLoadedMs":10,"loadMs":11,"documentBytes":41710,"resources":0,"totalBytes":41710} |
| firefox | I-12 Performance-Basislinie /games/maus/ | passed | {"domContentLoadedMs":34,"loadMs":34,"documentBytes":41710,"resources":1,"totalBytes":42019} |
| webkit | I-12 Performance-Basislinie /games/maus/ | passed | {"domContentLoadedMs":16,"loadMs":52,"documentBytes":41723,"resources":0,"totalBytes":41723} |
| chromium | I-12 Performance-Basislinie /games/touchpad/ | passed | {"domContentLoadedMs":20,"loadMs":30,"documentBytes":42388,"resources":0,"totalBytes":42388} |
| firefox | I-12 Performance-Basislinie /games/touchpad/ | passed | {"domContentLoadedMs":32,"loadMs":32,"documentBytes":42388,"resources":1,"totalBytes":42697} |
| webkit | I-12 Performance-Basislinie /games/touchpad/ | passed | {"domContentLoadedMs":14,"loadMs":58,"documentBytes":42401,"resources":0,"totalBytes":42401} |
| chromium | I-12 Performance-Basislinie /games/tastatur/ | passed | {"domContentLoadedMs":11,"loadMs":14,"documentBytes":29817,"resources":0,"totalBytes":29817} |
| firefox | I-12 Performance-Basislinie /games/tastatur/ | passed | {"domContentLoadedMs":36,"loadMs":36,"documentBytes":29817,"resources":1,"totalBytes":30126} |
| webkit | I-12 Performance-Basislinie /games/tastatur/ | passed | {"domContentLoadedMs":14,"loadMs":62,"documentBytes":29830,"resources":0,"totalBytes":29830} |
| chromium | I-12 Performance-Basislinie /games/tipp-rennen/ | passed | {"domContentLoadedMs":11,"loadMs":15,"documentBytes":27736,"resources":0,"totalBytes":27736} |
| firefox | I-12 Performance-Basislinie /games/tipp-rennen/ | passed | {"domContentLoadedMs":34,"loadMs":35,"documentBytes":27736,"resources":1,"totalBytes":28045} |
| webkit | I-12 Performance-Basislinie /games/tipp-rennen/ | passed | {"domContentLoadedMs":13,"loadMs":57,"documentBytes":27749,"resources":0,"totalBytes":27749} |
| chromium | I-13 Touch-Ziehen im Maus-Spiel (Touch-Emulation) | passed | Touch-Ziehen nicht möglich (keine Touch-/Pointer-Ereignisse im Spiel); echte Geräte separat prüfen. |
| firefox | I-13 Touch-Ziehen im Maus-Spiel (Touch-Emulation) | passed | nicht ausgeführt in firefox: Touch-Ziehen nur über Chromium-CDP emulierbar |
| webkit | I-13 Touch-Ziehen im Maus-Spiel (Touch-Emulation) | passed | nicht ausgeführt in webkit: Touch-Ziehen nur über Chromium-CDP emulierbar |
| chromium | I-14 Im Browser gespeicherte Schlüssel nach Tipp-Rennen (Datenschutzhinweis) | passed | localStorage nach Spielende: {"tipprennen_v2":"[{\"name\":\"Testkind C\",\"c\":0}]"} |
| firefox | I-14 Im Browser gespeicherte Schlüssel nach Tipp-Rennen (Datenschutzhinweis) | passed | localStorage nach Spielende: {"tipprennen_v2":"[{\"name\":\"Testkind C\",\"c\":0}]"} |
| webkit | I-14 Im Browser gespeicherte Schlüssel nach Tipp-Rennen (Datenschutzhinweis) | passed | localStorage nach Spielende: {"tipprennen_v2":"[{\"name\":\"Testkind C\",\"c\":0}]"} |

# CI-Gate: ✅ GRÜN

| Prüfung | Ergebnis |
|---|---|
| Job selftest | success |
| Job browser-tests | success |
| Browser chromium | gültig (Playwright-Exitcode 1 – Testfehler, Auswertung durch qa-summary) |
| Browser firefox | gültig (Playwright-Exitcode 1 – Testfehler, Auswertung durch qa-summary) |
| Browser webkit | gültig (Playwright-Exitcode 1 – Testfehler, Auswertung durch qa-summary) |

qa-summary Exit 1 · ci-gate Exit 0
GESAMTSTATUS: NICHT BESTANDEN
