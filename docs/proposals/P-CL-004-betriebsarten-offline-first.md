# P-CL-004 – Betriebsarten: Offline-first-Architektur, sicherer Kontext im Schulnetz

| Feld | Inhalt |
|---|---|
| Status | eingereicht – Prüfung durch Kim offen; Entscheidung Nilesh |
| Einreicher / Datum | Claude Code / 12.12.2026 (WO-001) |
| Bezug | AK-14, AK-15, D-003, D-004 (lokale Schulserver, lokale Spielstände) |
| Dringlichkeit | **hoch**: als Machbarkeitsfrage in den Prototyp aufnehmen |

## Problem
- [T] Offline über `file://` bricht die Navigation ab (Verzeichnislinks).
- [A] Service Worker, Offline-Cache, `crypto.subtle` und weitere APIs gibt es nur im *sicheren Kontext* (HTTPS oder localhost). Ein Lehrkraft-Notebook unter `http://192.168.x.x` erfüllt das nicht.
- [A] Schul-WLANs isolieren Clients häufig voneinander und filtern Ziele. Ein Notebook-Server ist dann für Schülergeräte nicht erreichbar.
- [C] Spielstände liegen nur in `localStorage` des jeweiligen Browsers. Ohne Export, Sync und Lehrkraft-Sicht, und Profillöschungen auf Schulrechnern setzen sie zurück [A].

## Vorgeschlagene Alternative
1. **Ein Client, drei Betriebsarten:** Die Web-App speichert immer lokal (IndexedDB mit Schema-Version) und synchronisiert optional mit einem Server (Online oder Schulserver). Der Server ist eine einzige Software, verteilt als Container und als Einzelprogramm für das Lehrkraft-Notebook.
2. **Sicherer Kontext im LAN**, Varianten zur Machbarkeitsprüfung:
   a) Hostname unter eigener Domain (z. B. `schule-x.local.computercampus.info`) mit gültigem Zertifikat per DNS-Challenge, das auf die LAN-IP zeigt;
   b) mitgelieferte lokale CA (Installationsaufwand auf allen Geräten, meist unrealistisch);
   c) LAN-Betrieb ohne Service Worker, nur „online im LAN“, Offline dann nur über Variante 3.
3. **Einzelgeräte-Offline:** installierbare PWA (nach einmaligem Online-Besuch) **oder** ein Offline-Paket mit Links auf `…/index.html` und eingebautem Mini-Server.
4. **Spielstand-Portabilität:** Export/Import als Datei oder QR-Code-Code; `navigator.storage.persist()` anfragen.
5. **Identität ohne Personendaten:** Klassencode plus Pseudonym bzw. Avatar, Zuordnung zu realen Namen nur lokal bei der Lehrkraft (siehe P-CL-005).

## Begründung
Die drei Betriebsarten aus D-003/D-004 lassen sich nur mit einer Architektur sinnvoll warten, die von Beginn an Offline als Normalfall behandelt. Die Frage des sicheren Kontexts entscheidet, ob der LAN-Betrieb mit Offline-Funktionen überhaupt umsetzbar ist.

## Vor- und Nachteile
- Vorteile: einheitlicher Code, robuster Unterricht ohne Internet, Datensparsamkeit.
- Nachteile: Sync- und Konfliktlogik ist anspruchsvoll. Zertifikatsvariante a) benötigt einen kleinen Online-Dienst für Zertifikate.

## Risiken und Abhängigkeiten
Abhängig von Schul-IT-Bedingungen (unbekannt), AK-15/16, Technologieauswahl (offen). Risiko: LAN-Modus scheitert an Netzwerkrichtlinien. Gegenmaßnahme: Variante 3 als Rückfallebene.

## Auswirkungen
| Dimension | Einschätzung |
|---|---|
| Aufwand | hoch (Sync, Paketierung), aber ohnehin nötig |
| Kosten | Serverbetrieb, ggf. Zertifikatsdienst |
| Sicherheit | HTTPS im LAN verbessert Sicherheit. Lokale Server brauchen Härtung und Updates |
| Wartbarkeit | besser als drei getrennte Lösungen |

## Empfehlung
Im Machbarkeitsprototyp drei Messpunkte prüfen: (1) PWA offline auf Chromebook/Windows/iPad, (2) LAN-Betrieb mit Notebook in einem realen Schulnetz, (3) Zertifikatsvariante a). Danach Architekturentscheidung.

## Prüfbelege versus Annahmen
- Geprüft [T]: `file://`-Verhalten in Chrome, Betrieb über lokalen HTTP-Server.
- Annahme [A]: Schulnetz-Eigenschaften, Browserverhalten außerhalb von Chrome.
