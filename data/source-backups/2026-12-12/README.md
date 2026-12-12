# Quelldaten-Sicherung – Leonida Map

Erstellt am: 2026-12-12 (Europe/Berlin)
Zweck: unveränderte Quell-Snapshots zur späteren Prüfung und Wiederherstellung. Diese Dateien sind Sicherungskopien und werden nicht automatisch als Live-Datenbasis der Karte verwendet.

## Open GTA 6 Map – fbritoferreira

Quelle: https://github.com/fbritoferreira/gta6
Live-Daten: https://fbritoferreira.github.io/gta6/data/
Upstream-Commit: ba217ce300de9ca0a3ace98302c99bb547c91cea (2026-12-11T23:03:10Z)
Lizenz: CC BY 4.0. Lizenztext und Credit-Hinweis liegen in `open-gta-6-map/LICENSE` und `open-gta-6-map/README.md`.
Vorgeschlagene Nennung: Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0.

Gesicherte Dateien:
- `open-gta-6-map/data/categories.json` – 55 Kategorien
- `open-gta-6-map/data/locations.json` – 8797 Standortdatensätze
- `open-gta-6-map/data/places.json` – 1021 benannte Orte
- `open-gta-6-map/data/removed.json` – 92 dokumentierte entfernte/ausgeschlossene IDs
- `open-gta-6-map/LICENSE`
- `open-gta-6-map/README.md`

## GTA6Help – versionierter Datensatz

Quelle: https://github.com/clientswebynite-blip/gta6-leonida-data
Website/Dokumentation: https://gta6help.com/map/data/
Upstream-Commit: ed1b8df860bed5a3e3e9824f7b48ff8253969fba (2026-12-09T09:39:35Z)
Im Datensatz ausgewiesener Datenstand: 2026-12-07; zuletzt geprüft/geändert laut Quelle: 2026-12-07.
Lizenz: GTA6Help-eigene Datensätze/Felder CC BY 4.0; die integrierten Datensätze von GTAVIMap behalten deren eigene Nutzungsbedingungen. Die Quellen- und Lizenzhinweise liegen in `gta6help/ATTRIBUTION.md`, `gta6help/LICENSE`, `gta6help/README.md` und `gta6help/CITATION.cff`.
Gesicherte Dateien:
- `gta6help/data/map/places.csv` – 10254 Datensätze; enthält Kategorie, Koordinaten, Quelle, Verifizierungsstatus und lastChecked
- `gta6help/data/map/summary.json` – 99 Kategorien, Quellen- und Verifizierungsstatistiken
- Lizenz-, Attributions- und Dokumentationsdateien

Wichtige Lizenzgrenze: Die GTA6Help-Datei enthält auch Datensätze aus GTAVIMap und GTADB. Diese werden nicht pauschal als CC BY 4.0 umetikettiert. Die jeweiligen Quellbedingungen und Credit-Zeilen sind in den beigefügten Hinweisen dokumentiert. In-Game-Bilder sind nicht Bestandteil dieser Sicherung.

## Hinweis zur Nutzung

Die Sicherung bewahrt die Quelldateien unverändert auf. Vor einer Übernahme in die Leonida Map müssen Schema, Koordinatentransformation, Dubletten und Quelllizenz erneut geprüft werden. Der Snapshot ersetzt keine Live-Prüfung.
