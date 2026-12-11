# Leonida Map – GTA VI Community Explorer

Eine mobile, deutschsprachige Community-Karte für Fundorte und Standortdaten aus öffentlichen GTA-VI-Community-Projekten.

## Starten
Die Anwendung ist eine statische Website. Öffne [index.html](./index.html) über GitHub Pages oder lokal in einem Browser. Eine Internetverbindung ist erforderlich, da Karte, Bibliotheken und Standortdaten von externen Quellen geladen werden.

## Funktionen
- Mobile-first Kartenoberfläche mit Suche und Kategorienfiltern
- Filter für sammelbare, unbestätigte und bereits gefundene Einträge
- Persönlicher Fundfortschritt im Browser (localStorage)
- Teilen des Fundfortschritts über einen Link
- Tag-/Nachtkarten-Umschaltung und Marker-Cluster
- Datenabruf aus Open GTA 6 Map; ergänzender Abruf von GTA6Help, sofern erreichbar

## Veröffentlichung mit GitHub Pages
1. Repository Settings öffnen.
2. Unter **Pages** als Quelle **Deploy from a branch** auswählen.
3. Branch **main**, Ordner **/(root)** wählen und speichern.
4. Nach dem Deployment ist die Website unter der von GitHub Pages angezeigten Adresse erreichbar.

## Datenquellen und Lizenzhinweise
- [Open GTA 6 Map](https://github.com/fbritoferreira/gta6): Standortdaten, Kategorien und Kartenkacheln. Die Projektangaben nennen CC BY 4.0; bitte die jeweilige Lizenzdatei und Attribution des Quellprojekts beachten.
- [GTA6Help](https://gta6help.com/): optionale ergänzende Community-Daten. Lizenz- und Quellenbedingungen können je Datensatz bzw. Importquelle abweichen; deshalb werden diese Daten nicht als pauschal frei lizenzierte Inhalte weiterveröffentlicht.

Die Anwendung lädt die Daten zur Laufzeit und kopiert die Quelldatensätze nicht in dieses Repository. Die GTA6Help-Integration ist optional und kann durch CORS- oder Schemaänderungen ausfallen.

## Hinweis
Unabhängiges Fanprojekt. Nicht mit Rockstar Games oder Take-Two Interactive verbunden. GTA VI und zugehörige Marken sind Eigentum ihrer Rechteinhaber.
