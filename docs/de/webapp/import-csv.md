# CSV importieren

Importiert Kreisdaten aus einer CSV-Datei. Geeignet für den Import aus Excel oder anderen Tools.

## CSV-Format

- **Trennzeichen:** Semikolon (`;`)
- **Encoding:** UTF-8
- **Erste Zeile:** Kopfzeile, wird beim Import übersprungen
- **Spaltenreihenfolge** (die ersten sechs Spalten feststehend):

| Position | Spalte |
|----------|--------|
| 1 | Kreis |
| 2 | Dimmer-Adresse |
| 3 | Gerät |
| 4 | Bühnenposition |
| 5 | Gel |
| 6 | Notizen |

Zusätzlich liest der Import die Spalten **Farbe 2**, **Anzahl**, **Prio** und **Hinweis** (`1`/`0`), wenn sie in der Kopfzeile stehen, so wie der [CSV-Export](./export-csv) sie schreibt. Fehlen sie, bleibt alles wie bisher.

Zeilen ohne Kreisnummer werden übersprungen.

Ein Gerät, das du von Hand eingetragen hast, bleibt beim Import erhalten. Steht in der Spalte **Gerät** nur „Dimmer“, überschreibt das kein vorhandenes Gerät. Ist das Feld leer, zeigt der Kreis „Dimmer“ grau als Hinweis. Hat die Bühnen-Vorlage feste Geräte, ergänzt der Haken **Feste Geräte aus Vorlage „…“ ergänzen** leere Geräte-Felder. Mehr dazu unter [Gerät am Kreis](./kanaele#geraet-am-kreis).

## Verhalten bei bestehenden Kreisen

Der Import **ergänzt und überschreibt gezielt**, statt die komplette Kreisliste zu ersetzen:

- Gibt es bereits einen Kreis mit derselben Kreisnummer, werden nur die **nicht-leeren** Felder aus der CSV übernommen — leere Zellen lassen bestehende Werte unverändert.
- Kreise, die in der CSV neu sind, werden zusätzlich angelegt.
- Stehen Kreise des Einleuchtplans nicht in der Datei, fragt der Import nach: im Einleuchtplan behalten (Standard) oder entfernen. Kreise mit Einbauort lassen sich beim Entfernen ausnehmen.
- Nach dem Import wird die Liste numerisch nach Kreisnummer sortiert.

::: tip Alternative: Kreisliste scannen
Liegt keine CSV-Datei vor, aber ein Foto einer ausgefüllten Kreisliste (Vordruck oder handschriftlich), lässt sich diese auch per KI auslesen — siehe [Kreisliste scannen](./scan-kreisliste).
:::
