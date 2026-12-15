# Patchnotes

## 2026-12-11 – Initialer Repository-Import
- Erste mobile Leonida-Map-Oberfläche als `index.html` hinzugefügt.
- Suche, Kategorien- und Statusfilter, Marker-Cluster sowie Tag-/Nachtkarten-Umschaltung integriert.
- Fundfortschritt lokal im Browser gespeichert und per Link teilbar gemacht.
- Live-Datenabruf aus Open GTA 6 Map eingebunden; GTA6Help als optionale Zusatzquelle vorgesehen.
- README mit Start-, GitHub-Pages- und Quellenhinweisen ergänzt.
- Fehler in Popup-Aktionen und URL-Kodierung beim Teilen des Fundfortschritts behoben.

### Bekannte Einschränkungen
- Externe Datenquellen und Kartenkacheln benötigen eine Internetverbindung.
- GTA6Help-Daten werden nur geladen, wenn Endpunkt, CORS-Freigabe und Datenformat passen.
- Die Projektion der ergänzenden GTA6Help-Koordinaten muss anhand realer Datensätze validiert werden.
- Ein erfolgreicher Upload bedeutet noch keinen vollständigen Browser-/Live-Datentest.


## 2026-12-11 – Kategoriebezogene Karten-Piktogramme

- Kartenmarker zeigen jetzt passende Piktogramme statt einheitlicher Punkte, zum Beispiel Autos, Motorräder, Fahrräder, Flugzeuge, Boote, Polizei, Geschäfte, Restaurants, Missionen und Sammelobjekte.
- Die Zuordnung berücksichtigt Kategorie, Standortname, Beschreibung und Tags; unbekannte Typen erhalten ein neutrales Karten-Piktogramm.
- Die bisherige farbliche Kennzeichnung bleibt erhalten: unbestätigte Einträge werden weiterhin gelb hervorgehoben.


## 2026-12-11 – ATM-Piktogramm

- Geldautomaten (ATM, Cash Machine, Cashpoint, Geldautomat und Bankomat) erhalten jetzt das eigene ATM-Symbol 🏧.


- Korrektur: ATM-Erkennung vereinfacht, damit auch Datensätze mit der Bezeichnung „ATM“ zuverlässig das 🏧-Piktogramm erhalten.


- ATM-Erkennung erweitert: Neben Anzeigenamen werden jetzt auch technische IDs, Slugs, Kategorien und Typfelder ausgewertet.
- Regressionstest mit `towable-atm-001`, `atm-002` und `Cash Machine` erfolgreich.


- Zusätzliche Korrektur des Suchmusters: ATM wird als eigenständiger Begriff bzw. Bestandteil einer ID wie `towable-atm-001` erkannt; ähnliche Wörter werden nicht fälschlich zugeordnet.
- Lokaler Regressionstest für ATM-ID, ATM-Typ, Cash Machine und den Negativfall „Atmosphere“ erfolgreich.


## 2026-12-11 – Dublettenabgleich und Kategorienbereinigung

- Kategoriebezeichnungen werden vor dem Gruppieren vereinheitlicht (Unicode-Normalisierung, Groß-/Kleinschreibung und Leerzeichen). Dadurch werden gleichlautende Kategorien nicht doppelt angezeigt.
- Datensätze aus Open GTA 6 Map und GTA6Help werden vor dem Anzeigen räumlich abgeglichen: identische normalisierte Namen in unmittelbarer Nähe, gleiche Kategorien am identischen Punkt sowie nahe Einträge mit übereinstimmendem Namensbestandteil werden zusammengeführt.
- Bei Zusammenführungen bleibt ein Datensatz erhalten; abweichende Fundorte bleiben separat.
- Technischer Syntaxcheck des eingebundenen JavaScript: bestanden.
- Ein Live-Abgleich der externen JSON-Antworten und ein Test im iPhone-Browser waren in dieser Änderung nicht möglich; die Regeln wurden anhand der dokumentierten Datenfelder und Koordinatenformate umgesetzt.

- Ergänzend werden gängige englische Singular-/Pluralformen in Kategorien vereinheitlicht (z. B. „ATM“/„ATMs“, „Safe“/„Safes“, „Stunt jump“/„Stunt jumps“); Ausnahmen wie „news“ und „series“ bleiben unverändert.


## 2026-12-12 – Achievement-Bereich

- 55 GTA-VI-Trophäen/Achievements als strukturierte Datensätze unter `data/achievements.json` ergänzt.
- Eigenständige Achievement-Ansicht mit Suche, Filtern (alle/offen/erledigt/Anleitung offen) und Fortschrittsanzeige integriert.
- Erledigt-Status wird lokal im Browser gespeichert.
- Achievement-Daten werden über den Service Worker offline zwischengespeichert.
- Anforderungen und Gamerscore anhand veröffentlichter Trophäenlisten abgeglichen; unklare geheime Auslösebedingungen sind ausdrücklich als teilweise/offen markiert.
- Hinweis: Der Fortschritt wird lokal je Browser/Endgerät gespeichert und ist nicht automatisch zwischen Geräten synchronisiert.


## 2026-12-12 – Achievement-Kartenverknüpfung

- 19 Achievements mit passenden Kategorien der Open-GTA-6-Map-Daten verknüpft.
- Schaltfläche „Auf Karte anzeigen“ filtert die Karte auf die zugehörigen Standorttypen und zoomt auf die vorhandenen Marker.
- Angezeigte Pin-Zahlen werden nach dem Laden der Kartendaten aktualisiert.
- Datenlücken und Unterschiede zwischen Standortzahlen und Trophäenbedingungen werden direkt beim jeweiligen Achievement erläutert; es werden keine fehlenden Fundorte erfunden.
- Technischer JavaScript-Syntaxcheck nach der Änderung bestanden.

## 2026-12-12 – Chronologische 100%-Checkliste

- Eigenständigen Menüpunkt „100% Checkliste“ mit allen 35 Anforderungen ergänzt.
- Anforderungen nach sinnvoller Spielreihenfolge und Freischaltungsphasen gruppiert; Zielwerte und Kurz-Anleitungen ergänzt.
- Fortschrittsfelder mit Suche, Filtern und lokaler Speicherung unter `leonida-100checklist-v1` integriert.
- Online- und Offline-Version verwenden denselben Fortschrittsschlüssel; Checkliste in der Offline-Datei vollständig eingebettet.
- Service Worker auf Version 13 aktualisiert und neue JSON-Datenquelle in den Offline-Daten-Cache aufgenommen.
- Anforderungen und Zielwerte anhand des PowerPyx-100%-Guides abgeglichen; Ingame-Checkliste wird erst nach Storyabschluss angezeigt, früherer Fortschritt zählt.

## 2026-12-12 – Aufklappbares Menüband

- Navigation der Online- und Offline-Version hinter einer kompakten Menü-Schaltfläche zusammengefasst.
- Menü startet eingeklappt und lässt sich per Schaltfläche auf- und zuklappen.
- Nach Auswahl eines Menüeintrags klappt das Menü automatisch wieder ein.
- ARIA-Status und Tastatur-/Screenreader-Beschriftung ergänzt.


## 2026-12-13 – Standortdaten-Abgleich

- Open GTA 6 Map gegenüber dem gesicherten Stand vom 2026-12-12 abgeglichen.
- 1 neuer Datensatz ergänzt: Yellow Loot Box (yellow-loot-box-912).
- 6 vom Datenanbieter entfernte Datensätze aus der Offline-Karte entfernt; die Quell-IDs stehen im Commit-Diff.
- 4 bestehende Datensätze aktualisiert: Koordinate von Ahol Street Art 027 sowie Beschreibungen von Magazine 050 und zwei Scoop-Containern.
- Aktuelle Mengen: 8.792 Standorte in locations.json und 98 IDs in removed.json (zuvor 8.797 bzw. 92).
- GTA6Help: gegenüber dem gesicherten Stand vom 2026-12-12 keine neuere Repository-Version gefunden; der Stand vom 2026-12-09 bleibt Referenz.
- Online: Live-Datenquelle bleibt maßgeblich; Service-Worker-Version auf v14 erhöht, damit zwischengespeicherte Daten beim Update erneuert werden.
- Offline: eingebettete Standortliste aktualisiert; 20.067 Einträge nach Entfernung und Ergänzung.
- 100%-Checkliste: 35 Anforderungen und die Zielwerte gegen PowerPyx geprüft; keine belegte Änderung an den Anforderungen.
- Verpassbare Inhalte: keine ausreichend belastbare neue, übereinstimmende Information, die eine Änderung der bestehenden Liste rechtfertigt. Widersprüche zu einzelnen optionalen Inhalten und Point-of-no-Return-Angaben bleiben als unsicher zu behandeln.
- Lizenz: Open GTA 6 Map-Daten unter CC BY 4.0; bestehender Quellenhinweis bleibt erhalten. Keine Rockstar-Bilder übernommen.


## 2026-12-15 – Open GTA 6 Map Datenabgleich
- Offline-Positionsdaten auf den Open-GTA-6-Map-Stand vom 15.12.2026 aktualisiert.
- 520 neue Standortdatensätze übernommen; 11 aus der Quelle entfernte Datensätze entfernt, soweit sie zuvor in der Offline-Datei enthalten waren.
- 9 geänderte Datensätze mit aktuellen Namen, Beschreibungen, Gebieten und/oder Koordinaten synchronisiert.
- Einen bereits am 13.12. vorab übernommenen Loot-Box-Datensatz nicht doppelt gezählt.
- Offline-Bestand: 20.581 Datensätze (10.327 Open GTA 6 Map einschließlich Places; 10.254 GTA6Help).
- Service-Worker-Cache auf Release 15 angehoben, damit Daten und Shell nach Veröffentlichung neu geladen werden.
- Verpassbar-Hinweise und 100%-Checkliste unverändert: die heute geprüften Guides bestätigen weiterhin, dass keine 100%-Anforderung dauerhaft verpassbar ist. Abweichende/zusätzliche Story-Sperren bleiben als unsicher gekennzeichnet und wurden nicht ungeprüft ergänzt.
- Quelle: Open GTA 6 Map, Commit 177805e3008079c37f0c9ae4ebfcce67e621d447 (15.12.2026), sowie GTA6Help-Datensicherung vom 09.12.2026.
