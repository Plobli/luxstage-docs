# Bühnen-Vorlage anlegen

Eine Bühnen-Vorlage enthält die feste Kreisstruktur deiner Bühne — Scheinwerfer, DMX-Adressen, Bühnenpositionen und Notiz-Sektionen. Einmal angelegt, kannst du sie bei jeder neuen Produktion mit einem Klick übernehmen.

## Bühnen-Vorlage aus CSV importieren

Die schnellste Methode: eine bestehende Kreisliste als CSV importieren.

1. Navigiere zu **Bibliothek** in der Leiste unten.
2. Klicke auf **„Aus CSV importieren"**.
3. Wähle deine CSV-Datei aus (semikolon-getrennt, z. B. aus Excel oder ETC EOS).
4. Vergib der Bühnen-Vorlage einen Namen im Feld **„Name"**.
5. Klicke auf **„Bühnen-Vorlage importieren"**.
6. Schließe den Dialog mit **„Schließen"**.

Die Bühnen-Vorlage ist jetzt gespeichert und bei jeder neuen Show verfügbar.

## CSV-Format

Die CSV-Datei sollte folgende Spalten enthalten:

| Spalte | Beschreibung |
|--------|-------------|
| Kreis | Kreisnummer |
| DMX | DMX-Adresse |
| Gerät | Gerätetyp (z. B. „PAR 64", „Profiler 1,2 kW") |
| Bühnenposition | Hängepunkt oder Standort |
| Gel | Farbfilter-Code (z. B. R02, L201) |
| Notiz | Freitext-Notiz |

::: tip EOS-Export direkt importieren
CSV-Exporte aus ETC EOS können direkt importiert werden — aktive Kreise werden automatisch erkannt.
:::

## Bühnen-Vorlage manuell anlegen

Alternativ kannst du eine Bühnen-Vorlage auch direkt in LuxStage aufbauen:

1. Klicke auf **„Neue Bühnen-Vorlage"**.
2. Trage Name und Grunddaten ein.
3. Füge Kreise manuell hinzu oder importiere sie nachträglich per CSV.

## Bühnen-Vorlage umbenennen

Ein Klick auf das **Stift-Symbol** neben dem Namen öffnet ein Eingabefeld. Name eingeben, mit **Enter** oder Klick außerhalb bestätigen. Alle Shows, die dieser Bühnen-Vorlage zugeordnet sind, übernehmen den neuen Namen automatisch.

## OSC-IP-Adresse

In der Detailansicht einer Bühnen-Vorlage gibt es das Feld **OSC-IP**. Hier wird die IP-Adresse der EOS-Lichtsteuerkonsole für diese Bühne eingetragen (z. B. `192.168.1.10`). Das Feld ist optional — leer bedeutet kein OSC.

Die IP-Adresse gilt für alle Benutzer und Geräte, die mit dieser Bühnen-Vorlage arbeiten. Die EOS-User-ID wird separat pro Gerät in der iOS-App gesetzt.

## Übersicht der Bibliothek

Die Bibliothek zeigt oben alle **Bühnen-Vorlagen** als Liste mit Spalten:

- **Name** der Bühnen-Vorlage
- **Kreise**: Anzahl der gespeicherten Kreise
- **OSC-Adresse**: konfigurierte IP-Adresse, falls vorhanden
- **Geändert**: Datum der letzten Änderung

Ein Klick auf die Zeile öffnet die Bühnen-Vorlage. Das Menü **⋯** am Ende der Zeile bietet:

- **Öffnen**: zeigt die Bühnen-Vorlage zum Bearbeiten
- **Vordruck (PDF)**: lädt einen leeren Kreislisten-Vordruck dieser Bühnen-Vorlage zum Ausdrucken herunter, z. B. zum handschriftlichen Ausfüllen vor einem [Kreislisten-Scan](./scan-kreisliste)
- **Löschen …**: löscht die Bühnen-Vorlage nach Rückfrage unwiderruflich. **Warnung:** Der Server prüft nicht, ob diese Vorlage noch von aktiven Shows verwendet wird. Bitte vor dem Löschen sicherstellen, dass keine Show mehr diese Vorlage nutzt.

Darunter stehen unter **Für alle Bühnen** die [Farben](./farben) und die [Geräte](./geraete). Sie gelten in jeder Show, egal welche Bühne.

Neue Bühnen-Vorlagen legst du mit **Neue Bühnen-Vorlage** unten rechts an oder importierst sie über **Aus CSV importieren**.

## Bühnen-Vorlage bei neuer Produktion verwenden

Wenn du eine neue Show anlegst, wählst du eine Bühnen-Vorlage aus. Die Kreisstruktur und Notiz-Sektionen werden automatisch übernommen — du kannst sie dann pro Show individuell anpassen.

## Show nachträglich einer Bühnen-Vorlage zuordnen

Auf der Show-Karte in der Übersicht öffnet das **Stift-Symbol** einen Dialog zur Vorlagen-Zuordnung. Dort lässt sich die Bühnen-Vorlage ändern — die Kreise der Show bleiben dabei unverändert, nur die Metadaten (Bühnenname, OSC-Einstellungen) werden aktualisiert.

## Änderungen an der Vorlage auf bestehende Shows anwenden

Wurde eine Bühnen-Vorlage nachträglich um Abschnitte oder Gassentürme erweitert, lassen sich diese Ergänzungen auf **alle** Shows übertragen, die dieser Vorlage zugeordnet sind:

1. Klick auf **„Auf alle Shows anwenden"** (bei Abschnitten bzw. Gassentürmen)
2. Der Dialog zeigt die betroffenen Shows namentlich, bevor irgendetwas passiert
3. Bestätigen — ein Ergebnis meldet, wie viele Shows geprüft und wie viele Elemente ergänzt wurden

::: tip Ungefährliche Operation
Es werden ausschließlich **fehlende** Elemente ergänzt. Bereits vorhandene Abschnitte, Zugstangen oder Gassentürme einer Show bleiben unverändert — nichts wird überschrieben oder gelöscht.
:::

## Kreisgruppen in der Vorlage

Der Tab **Gruppen** der Vorlage zeigt alle Kreisgruppen (z. B. „Rücklicht“ = 137-148) mit ihren Kreisen auf einen Blick. Ein Klick auf eine Gruppe öffnet sie zum Bearbeiten; **Gruppen** legt neue an, genau wie in einer Show. Die Gruppen gehören zur Vorlage und werden über die **Kreisnummer** zugeordnet.

- Neue Show aus der Vorlage mit Kreis-Import: Die Gruppen kommen mit.
- Bestehende Shows: **„Gruppen auf alle Shows anwenden“** ergänzt Gruppen, die in der Show noch fehlen (Vergleich nach Name). Vorhandene Gruppen bleiben unverändert. Kreise, die es in der Show nicht gibt, werden übersprungen.

## Kreisliste mit der Vorlage abgleichen

Änderungen an der Vorlage lassen sich aus der Show heraus in die Kreisliste übernehmen:

1. In der Show den Import öffnen (Dialog **„Import-Quelle wählen"**) und **„Mit Bühnen-Vorlage abgleichen"** wählen. Die Option erscheint bei jeder Show. Hat die Show eine Bühnen-Vorlage, wird mit ihr abgeglichen. Sonst wählst du dort eine Vorlage deines Teams. Die Show bleibt dabei ohne Zuordnung.
2. Der Vergleich zeigt, was sich ändert: **Geräte geändert**, **Adressen geändert**, **Anzahl geändert** und **Neue Kreise (nur in Vorlage)**.
3. Die Auswahl startet leer. Gewünschte Änderungen anhaken und auf **„Übernehmen"** klicken.

Gespeichert wird wie bei jeder Änderung an der Kreisliste, Rückgängig gilt weiter. Entspricht die Kreisliste schon der Vorlage, meldet die App das.

::: warning Leere Werte überschreiben
Ist ein Wert in der Vorlage leer, wird der Wert in der Show beim Übernehmen geleert.
:::

## Farbe 2 in der Vorlage

Die Vorlage speichert neben dem Gel auch die **2. Folie** (Spalte „2. Folie“). Beim Anlegen einer Show kommt sie mit. Ob du sie nutzt, entscheidest du pro Show.

## Standorte in der Vorlage

Der Tab **Standorte** der Vorlage speichert Standorte mit Name, Art, Ort, Notiz und zugeordneten Kreisen. Die Kreise werden über die **Kreisnummer** zugeordnet.

- Neue Show aus der Vorlage mit Kreis-Import: Die Standorte kommen mit.
- Bestehende Shows: **„Standorte auf alle Shows anwenden“** ergänzt fehlende Standorte. Vorhandene bleiben unverändert.

## Kreise einer Show als Vorlage speichern

Im Menü der Show speicherst du die Kreise ins Template: **„Kreise als Template speichern“**. Gespeichert werden Kreis, Adresse, Gerät, Position, Gel, Farbe 2, Notiz und Anzahl. Prio und Hinweis bleiben in der Show. Optional nimmst du **„Standorte mit speichern“** mit.

- **Template-Kreise ersetzen:** Alle Kreise der Vorlage werden durch die der Show ersetzt.
- **Zusammenführen nach Kreisnummer:** Gleiche Nummern werden überschrieben, neue ergänzt. Andere Vorlagen-Kreise bleiben.

::: warning Ersetzen löscht
Beim Ersetzen gehen die bisherigen Kreise der Vorlage verloren.
:::
