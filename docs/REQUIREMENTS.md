# Anforderungskatalog – Entwurf 0.1
Noch keine vollständige Bereichsfreigabe. Bestehende Einzelentscheidungen siehe DECISION_LOG; GitHub-Issues #1–7 als weitere Konzeptquellen. Akzeptanzkriterien und Prioritäten folgen.
- AK-01: Projektziele und Produktumfang
- AK-02: Benutzerrollen und Berechtigungen
- AK-03: Campus-Spielwelt und Navigation
- AK-04: Gebäude, Räume und 3D-Umgebungen
- AK-05: Pädagogisches Konzept und Lernwelten
- AK-06: Lernspiele, Challenges und Bewertung
- AK-07: Charaktere und Campus-Hund
- AK-08: Entwickler-Backend
- AK-09: Lehrkräfte-Backend
- AK-10: Lehrplan- und Kompetenzverwaltung
- AK-11: Differenzierung und Nachteilsausgleich
- AK-12: Analoge Unterrichtsmaterialien
- AK-13: Lernentwicklung und historische Dokumentation
- AK-14: Benutzerkonten und Spielstände
- AK-15: Online-, Offline- und Schulnetzwerkbetrieb
- AK-16: Datenschutz und Informationssicherheit
- AK-17: Schnittstellen und Erweiterbarkeit
- AK-18: Barrierefreiheit, Bedienbarkeit und Performance
- AK-19: Systemverwaltung, Wartung und Lizenzierung
- AK-20: Qualitätssicherung, Abnahme und Freigabe

## Freigegebene übergreifende Entwicklungsstrategie
D-006: Campuswelt zuerst, Referenzgebäude Maus & Tastatur, modularer Baukasten und parallele Gebäudeentwicklung. Backend-Architektur, Datenmodell und Schnittstellen früh berücksichtigen. Detailanforderungen und Akzeptanzkriterien bleiben offen; keine Implementierungsfreigabe.

## AK-16 – Datenschutz und Informationssicherheit (Teilfreigabe)
### AK-16-001 – Ausschließlich fiktive Testdaten
Priorität: MUST. Status: fachlich freigegeben (D-008); Umsetzung nicht geprüft.
Während Entwicklung und Test ausschließlich synthetische bzw. fiktive Testdaten verwenden, insbesondere für Schulen, Klassen, Schüler, Lehrkräfte, Konten, Berechtigungen, Lernstände, Bewertungen, Fördermaßnahmen und Spielstände. Keine Rückschlüsse auf reale Personen ermöglichen. Reale personenbezogene Daten erst nach gesonderter ausdrücklicher Freigabe und vorheriger datenschutzrechtlicher und technischer Prüfung. Keine personenbezogenen Schülerdaten oder Geheimnisse im öffentlichen Repository.
Akzeptanzkriterium (zur späteren Detailprüfung): Testdatenbestände, Fixtures, Demos und Testberichte enthalten keine realen personenbezogenen Daten. AK-16 insgesamt bleibt offen.
