# Leonida Map – GTA VI Community Explorer

Eine mobile, deutschsprachige Community-Karte für Fundorte und Standortdaten aus öffentlichen GTA-VI-Community-Projekten.

## Starten
Die Anwendung ist eine statische Website. Öffne [index.html](./index.html) über GitHub Pages oder lokal in einem Browser. Für den ersten Aufruf ist eine Internetverbindung erforderlich. Die App kann anschließend als PWA installiert und mit dem Schalter **Offline speichern** vollständig vorbereitet werden. Das Offline-Paket enthält 17.986 originale Tag-/Nacht-Kartenkacheln der nativen Zoomstufen 0–5 (rund 141,3 MiB) sowie App-Bibliotheken und Standortdaten.

## Funktionen
- Eigener Achievement-Bereich mit 55 strukturierten Trophäen-/Achievement-Datensätzen
- 19 Achievements sind über „Auf Karte anzeigen“ direkt mit passenden Standortkategorien und Kartenfiltern verknüpft; vorhandene Datenlücken werden am jeweiligen Achievement ausgewiesen
- Such- und Statusfilter, Schritt-für-Schritt-Hinweise und lokal gespeicherter Erledigt-Fortschritt
- Achievement-Daten werden vom Service Worker für die Offline-Nutzung zwischengespeichert
- Mobile-first Kartenoberfläche mit Suche und Kategorienfiltern
- Filter für sammelbare, unbestätigte und bereits gefundene Einträge
- Persönlicher Fundfortschritt im Browser (localStorage)
- Teilen des Fundfortschritts über einen Link
- Tag-/Nachtkarten-Umschaltung und Marker-Cluster
- PWA-Service-Worker mit vollständigem, fortsetzbarem Offline-Download der Originalkacheln
- Offline-Cache für Kartenbibliotheken und Standortdaten; lokaler Fundfortschritt
- Datenabruf aus Open GTA 6 Map; ergänzender Abruf von GTA6Help, sofern erreichbar

## Veröffentlichung mit GitHub Pages
1. Repository Settings öffnen.
2. Unter **Pages** als Quelle **Deploy from a branch** auswählen.
3. Branch **main**, Ordner **/(root)** wählen und speichern.
4. Nach dem Deployment ist die Website unter der von GitHub Pages angezeigten Adresse erreichbar.

## iPhone-Offline-Nutzung
1. Die GitHub-Pages-Adresse in **Safari** öffnen.
2. Über **Teilen → Zum Home-Bildschirm** installieren.
3. Die installierte Leonida Map öffnen. Falls die App meldet, dass der Service Worker noch nicht aktiv ist, die App einmal neu laden.
4. **Offline speichern** wählen und **Download starten / fortsetzen** antippen und warten, bis alle 17.986 Kacheln geladen sind.
5. Danach Flugmodus aktivieren und App erneut öffnen. Erst dieser Test bestätigt den Offline-Betrieb auf dem konkreten iPhone.

Der Download kann nach einer Unterbrechung erneut gestartet werden; bereits gespeicherte Kacheln werden übersprungen. iOS kann Website-Speicher bei knappem Gerätespeicher verwalten oder entfernen. Die Browser-Speicherfreigabe wird deshalb angefragt, kann aber nicht garantiert werden.

## Datenquellen und Lizenzhinweise
- [Open GTA 6 Map](https://github.com/fbritoferreira/gta6): Standortdaten, Kategorien und Kartenkacheln. Die Projektangaben nennen CC BY 4.0; bitte die jeweilige Lizenzdatei und Attribution des Quellprojekts beachten.
- [GTA6Help](https://gta6help.com/): optionale ergänzende Community-Daten. Lizenz- und Quellenbedingungen können je Datensatz bzw. Importquelle abweichen; deshalb werden diese Daten nicht als pauschal frei lizenzierte Inhalte weiterveröffentlicht.

Die Anwendung lädt die Daten zur Laufzeit und kopiert die Quelldatensätze nicht in dieses Repository. Die GTA6Help-Integration ist optional und kann durch CORS- oder Schemaänderungen ausfallen.

## Hinweis
Unabhängiges Fanprojekt. Nicht mit Rockstar Games oder Take-Two Interactive verbunden. GTA VI und zugehörige Marken sind Eigentum ihrer Rechteinhaber.
