# Campus-Editor – fachliche Freigabe D-053 (13.12.2026)

AK-03 Teilkonzept; keine Gesamtfreigabe AK-03 oder technische Implementierungsfreigabe.

- CE-001: Integration als modulares Werkzeug in ComputerCampus Studio
- CE-002: Eigenständig lauffähiger 2D-Karteneditor
- CE-003: Unterstützung mehrerer Campusse
- CE-004: Zentraler Objektkatalog für Gebäude und Landschaftselemente
- CE-005: Freie Platzierung per Drag & Drop
- CE-006: Veränderbare Größe und Ausrichtung
- CE-007: Individuelle Benennung und Kategorisierung
- CE-008: Hinzufügen, Duplizieren und Entfernen von Objekten
- CE-009: Einzelne Objekte, Objektgruppen und Ebenen sperren
- CE-010: Gesperrte Objekte vor unbeabsichtigter Veränderung und Löschung schützen
- CE-011: Raster, Koordinaten und Himmelsrichtungen
- CE-012: Zoom und freie Kartennavigation
- CE-013: Ebenenverwaltung
- CE-014: Rückgängig und Wiederholen
- CE-015: Wege durch freies Zeichnen vorgeben
- CE-016: Gezeichnete Wege automatisch glätten
- CE-017: Unterschiedliche Wegtypen, Breiten und Oberflächen
- CE-018: Automatische Erstellung sauberer Kreuzungen
- CE-019: Definierte Anschlusspunkte an Gebäudeeingängen
- CE-020: Hindernisse und Überschneidungen erkennen
- CE-021: Dynamischer, halbautomatischer und gesperrter Wegmodus
- CE-022: Halbautomatischer Modus als Standardeinstellung
- CE-023: Änderungsvorschau vor Übernahme einer Wegeanpassung
- CE-024: Automatische Erreichbarkeitsprüfung
- CE-025: Entfernungen zwischen Lerngebäuden ermitteln
- CE-026: Unnötige Umwege erkennen und Alternativen vorschlagen
- CE-027: Regulären Lernpfad und Bonusmissionsverbindungen einblenden
- CE-028: Versioniertes, technologieunabhängiges Campus-Datenmodell
- CE-029: JSON-Import und -Export
- CE-030: PNG-Export
- CE-031: Historische Kartenstände wiederherstellen
- CE-032: Trennung zwischen Entwurf und veröffentlichtem Kartenstand
- CE-033: Anbindung an das Rollen- und Berechtigungssystem
- CE-034: Gesonderter Veröffentlichungs- und Freigabeprozess
- CE-035: Vorbereitung der späteren 3D-Integration
- CE-036: Automatisierte Funktions- und Regressionstests
- CE-037: Unterstützung von Chrome, Edge, Firefox und Safari als Ziel
- CE-038: Dreidimensionales Geländedatenmodell
- CE-039: Individuelle Höhenkoordinaten für Objekte
- CE-040: Interaktive Geländemodellierung
- CE-041: Geländepinsel mit einstellbarer Stärke und Größe
- CE-042: Höhenlinien und farbliche Höhendarstellung
- CE-043: Automatische Anpassung von Bauflächen
- CE-044: Sperren von Geländebereichen
- CE-045: Erstellung von Gewässern
- CE-046: Intelligente Flussplanung
- CE-047: Erstellung von Wasserfällen
- CE-048: Wasserzu- und -abflüsse über Kartengrenzen
- CE-049: Höhenabhängige Wegeplanung
- CE-050: Treppen, Rampen, Serpentinen und Brücken
- CE-051: Höhenabhängige Erreichbarkeitsprüfung
- CE-052: Umschaltbare 2D- und 3D-Vorschau
- CE-053: Speicherung sämtlicher Gelände- und Gewässerdaten
- CE-054: Konfliktprüfung bei nachträglichen Geländeänderungen
- CE-055: Automatische Sichtlinienprüfung zwischen ausgewählten Standorten und Objekten
- CE-056: Erkennung von Sichthindernissen durch Gebäude, Gelände und Vegetation
- CE-057: Vorschau aus der Augenhöhe eines Spielcharakters
- CE-058: Festlegung und Überprüfung gewünschter Sichtachsen

## Campus 5
Zentraler klassischer Universitätsbrunnen mit Wappen; Haupteingang im Süden mit dekorativem Torbogen, ComputerCampus-Schriftzug, Wappen und Leitspruch „Per scientiam ad astra“. Infostand rechts, Computerbedienung links vom Eingangsbereich. Zehn Lerngebäude: Computerbedienung, EVA, Daten und Informationen, Computerwerkstatt, Datenspeicherung, Anwendungsprogramme, Netzwerklabor, Kryptologie, Algorithmen und Programmierung, Abschlussmissionen. Bibliothek, Museum, Planetarium, Park mit Teich und digitalem Würfel, Freizeit/Minispiele, Wohnbereich, Garage, Bahnhof als fortschrittsabhängige Baustelle. Lerngebäude verteilt, aufeinanderfolgende Gebäude nahe beieinander; Wissens- und Freizeitbereiche dazwischen. Individuelle Architektur. Bonusmissionen optional, Hauptlernpfad unabhängig.
Planetarium auf höchster Erhebung; Wasserfall am Planetarium mündet in Bach/Fluss mit Abfluss über Weltgrenze. Gebäude 10 auf niedrigerer Erhebung, vom Haupteingang aus sichtbar, Freischaltung erst nach Lernvoraussetzungen. Konkrete Höhen, Positionen und Geländeformen offen. Sichtachsen prüfen.

## Verhalten und Architektur
Variante C: gezeichnete Wege intelligent nachbilden; halbautomatische Anpassung als Standard, Vorschau und Bestätigung, automatische Erreichbarkeitsprüfung einschließlich Gelände. Gesperrte Objekte und Gelände nicht eigenmächtig verändern; Konflikte melden. Gelände anheben, absenken, glätten, ebnen; Fließrichtung, Quelle, Breite, Tiefe, Flussbett und Ufer berücksichtigen. Keine aufwendige physikalische Wassersimulation vorausgesetzt. Gemeinsames versioniertes Datenmodell mit drei Raumkoordinaten, stabile IDs, Weggraph, Schnittstellen. Zunächst eigenständig nutzbarer Editor, später vollständige Studio-Integration. Architekturprüfung aller 58 Anforderungen vor Implementierung; Phasen und Technologie noch offen. D-008, D-045, D-050 verbindlich.

## AR-01 – Mehrere unabhängige Geländekörper (D-056, 13.12.2026)
Variante C fachlich freigegeben: frei positionierbare dreidimensionale Geländekörper für Festland, Inseln und schwebende Campuslandschaften.

- GK-01: Beliebig mehrere Geländekörper innerhalb einer Campuswelt unterstützen, innerhalb definierter technischer Leistungsgrenzen.
- GK-02: Jeden Geländekörper eindeutig identifizieren und individuell benennen.
- GK-03: Geländekörper unabhängig auf der X-, Y- und Z-Achse positionieren.
- GK-04: Individuelle Geländeformen, Größen und Höhenprofile unterstützen.
- GK-05: Gebäude, Vegetation, Wege und Gewässer einem Geländekörper zuordnen.
- GK-06: Zugeordnete Objekte beim Verschieben eines Geländekörpers automatisch mitbewegen.
- GK-07: Einzelne Geländekörper sperren und entsperren können.
- GK-08: Vertikale Überlagerungen mehrerer Geländekörper ermöglichen.
- GK-09: Unzulässige räumliche Überschneidungen und Konflikte erkennen.
- GK-10: Verbindungen zwischen unterschiedlichen Geländekörpern ermöglichen.
- GK-11: Bestehende Verbindungen nach Geländeänderungen automatisch überprüfen.
- GK-12: Sämtliche Geländekörper und ihre Beziehungen versioniert speichern.

D-056: AR-01 Variante C und GK-01–12 fachlich freigegeben; frei positionierbare dreidimensionale Geländekörper im gemeinsamen Datenmodell vorsehen. Technische Machbarkeit, Leistungsgrenzen und konkrete Phasenzuordnung offen; keine technische Freigabe für den Editor. AR-02–08 offen.

## AR-02 – Auswahl der Grafiktechnologie (D-057)
D-057: AR-02 und GT-01–16 fachlich freigegeben. Ergebnisoffener Vergleich A (PixiJS/three.js), B (PixiJS/Babylon.js), C (gemeinsame 3D-Technologie three.js oder Babylon.js) durch Messprototypen; endgültige Technologieentscheidung gesondert nach Messung. Performance-Grenzwerte in AR-08. Keine technische Arbeitsfreigabe für Messprototypen oder Editor. AR-03–08 offen.

- GT-01: Grafikengine-unabhängiges Campus-Datenmodell.
- GT-02: Gemeinsame technische Grundlage für alle sechs Campusse.
- GT-03: Unterstützung unterschiedlicher grafischer Stilrichtungen.
- GT-04: Vergleich der drei Architekturvarianten durch Messprototypen.
- GT-05: Identische Referenzlandschaften und vergleichbare Messbedingungen.
- GT-06: Unterstützung unabhängiger dreidimensionaler Geländekörper gemäß D-056.
- GT-07: Unterstützung orthografischer und perspektivischer Kameras.
- GT-08: Unterstützung dynamischer Beleuchtung, Schatten und Tag-Nacht-Wechsel.
- GT-09: Unterstützung von Charakteranimationen und interaktiven Spielobjekten.
- GT-10: Wiederverwendbarkeit der 3D-Modelle zwischen Editor und Spielwelt.
- GT-11: Verwendung standardisierter, möglichst technologieunabhängiger Modellformate wie glTF/GLB.
- GT-12: Einstellbare Grafikqualitätsstufen für unterschiedliche Endgeräte.
- GT-13: Berücksichtigung gewöhnlicher Schulcomputer als Zielhardware.
- GT-14: Prüfung der vier vorgesehenen Browser.
- GT-15: Vollständige Lizenzprüfung der eingesetzten Bibliotheken.
- GT-16: Endgültige Technologieentscheidung erst nach dokumentiertem Vergleich und gesonderter Freigabe.

Referenzlandschaft: drei Gebäude, Brunnen, Vegetation, unterschiedliche Geländehöhen, Gewässer, bewegliche Spielfigur, zusätzlicher schwebender Geländekörper. Vergleich: Grafik, Bildrate, Ladezeit, Speicherverbrauch, Objektbearbeitung, Gelände, Kameras, Bewegung/Animation/Kollision, Tag-Nacht-Wechsel, Skalierbarkeit, Chrome/Edge/Firefox/Safari, Wartbarkeit, Aufwand, Erweiterbarkeit und Lizenzen. Grafikqualitätsstufen dürfen Lerninhalte, Aufgaben, erreichbare Bereiche und Bewertungen nicht verändern. Stilreferenzen sind Inspiration, keine verbindlichen Qualitätsmaßstäbe. Konkrete Messbedingungen und Grenzwerte noch festzulegen.

## AR-03 – Repository-Struktur (D-059)
D-059: AR-03 Variante C und RS-01–18 fachlich freigegeben. ComputerCampus bleibt zentrale Projektsteuerung; separates ComputerCampus-Editor-Repository vorgesehen, Core nur bei nachgewiesenem Bedarf und gesonderter Freigabe. Paketverwaltung, Sichtbarkeit, große Grafikdateien und endgültige Modulstruktur offen. Keine Repository-Erstellung, Implementierung oder neue technische Arbeitsfreigabe. AR-04–08 offen; vor AR-04 projektbegleitende Kosten- und Leistungsrechnung konzipieren und einführen. Laufender QS-04-Auftrag unverändert (D-058).

- RS-01: Hybride Repository-Struktur gemäß Variante C.
- RS-02: Eigenständiges Repository ComputerCampus-Editor.
- RS-03: Bestehendes ComputerCampus-Repository als zentrale Projektsteuerung erhalten.
- RS-04: Eigenständig ausführbarer und testbarer Campus-Editor.
- RS-05: Spätere vollständige Integration in ComputerCampus Studio.
- RS-06: Modulare Trennung von Datenmodell, Analyse, Rendering, Bedienoberfläche und Objektkatalog.
- RS-07: Versionierte und dokumentierte Schnittstellen zwischen Anwendungen und Modulen.
- RS-08: Eindeutige maßgebliche Quelle für gemeinsam genutzte Daten und Komponenten.
- RS-09: Vermeidung redundanter Implementierungen.
- RS-10: Keine zyklischen Modul- oder Repository-Abhängigkeiten.
- RS-11: Nachvollziehbare Versionierung gemeinsam genutzter Bibliotheken.
- RS-12: Vorbereitung unabhängiger paralleler Entwicklung durch mehrere Agenten.
- RS-13: Getrennte Arbeitsbranches und Arbeitsverzeichnisse für parallele Aufträge.
- RS-14: Einheitliche Qualitäts- und Sicherheitsanforderungen für alle Repositories.
- RS-15: Verbindliche Anwendung unserer bestehenden Prozess- und Freigaberegeln.
- RS-16: Unabhängige Tests einzelner Module sowie anwendungsübergreifende Integrationstests.
- RS-17: Nachvollziehbare Zuordnung von Anforderungen, Arbeitsaufträgen, Änderungen und Prüfnachweisen.
- RS-18: Neue Repositories und Ausgliederungen ausschließlich nach gesonderter Freigabe.

Vorgeschlagene interne Struktur: apps/editor-standalone; packages/campus-model, campus-analysis, campus-render-2d, campus-render-3d, campus-editor-ui, campus-adapters, campus-catalog; schemas, assets, tests, docs, prototypes. Konkrete Struktur nach AR-02 abstimmen. Zentrale Benutzerverwaltung und Lernfortschritt nicht im Editor duplizieren. D-008/D-045/D-050/D-058 gelten; Koordinationsfunktion noch nicht aktiviert.
