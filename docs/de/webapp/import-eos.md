# Aus Eos importieren

Importiert Kreisdaten direkt von einem **ETC EOS**-Lichtpult. Dabei werden alle Kreise, welche im Pult in Stimmungen gespeichert sind, in der Kreistabelle gelb markiert. Zusätzlich übernimmt der Import — sofern in der Exportdatei vorhanden — DMX-Adresse und Gerätebezeichnung, und erkennt automatisch Moving Lights.

Der EOS-Export muss wie folgt konfiguriert werden:

- Setup → Exportieren → CSV → Speicherort wählen
- Im Export-Dialog: „Stimmungen", „Werte" und „Patch" aktivieren

![EOS Export-Dialog](/img/webapp/import-eos/eos-export-dialog.png)

- In LuxStage auf **„Importieren"** klicken — ein Auswahldialog erklärt den Unterschied zwischen „Aus Eos importieren" und „CSV importieren" und öffnet nach Auswahl den Datei-Dialog
- Exportierte CSV-Datei auswählen
- Import im Merge-Dialog überprüfen

![Merge-Vorschau](/img/webapp/import-eos/merge-vorschau.png)

## Merge-Dialog

Der Merge-Dialog zeigt bis zu fünf Gruppen:

- **Neu aktiv** — Kreise, die im Pult neu bespielt werden. Jede Kreisnummer ist anklickbar: ein Klick schließt den Kreis vom Import aus (er wird rot und durchgestrichen dargestellt). Ausgeschlossene Kreise bleiben **dauerhaft** ausgeschlossen — auch bei künftigen Importen —, bis sie wieder angeklickt werden. „Alle übernehmen" / „Keine übernehmen" wählen alle Kreise auf einmal.
- **Nicht aktiv in der importierten Show** — vormals aktive Kreise, die im aktuellen Export fehlen, zum Beispiel nach dem Aufräumen eines Submasters oder dem Löschen aus den Cues. Durchgestrichene Kreise werden aus dem Einleuchtplan entfernt, ein Klick auf einen Kreis behält ihn. Kreise mit Einbauort (Gassenturm, Zugstange, Standort) bleiben standardmäßig erhalten und tragen ein Orts-Symbol. „Alle entfernen“ / „Alle behalten“ gelten für die ganze Gruppe.
- **Unverändert** — bereits beschriftete Kreise, die der Import **nicht** überschreibt
- **Adresse weicht ab** — nur sichtbar, wenn ein Kreis bereits eine DMX-Adresse hat, die vom Export abweicht. Ein Pfeil-Symbol pro Kreis legt fest, ob die alte oder die neue Adresse übernommen wird; „Alle übernehmen" / „Keine übernehmen" gelten für alle abweichenden Adressen auf einmal.
- **Gerät weicht ab** — funktioniert wie „Adresse weicht ab", nur für die Gerätebezeichnung

Meldet das Pult für einen Kreis nur den Pult-Typ „Dimmer“, überschreibt das nie ein Gerät, das du eingetragen hast. Ist das Feld leer, steht „Dimmer“ grau als Hinweis. Hat die Bühnen-Vorlage feste Geräte, ergänzt der Haken **Feste Geräte aus Vorlage „…“ ergänzen** leere Geräte-Felder. Mehr dazu unter [Gerät am Kreis](./kanaele#geraet-am-kreis).

::: tip Bestehende Notizen bleiben erhalten
Geräte, Farben und Notizen bleiben in allen Kreisen erhalten. Fehlende Kreise werden neu angelegt. Nicht mehr aktive Kreise entfernt der Import nur, wenn sie in der Gruppe „Nicht aktiv in der importierten Show“ durchgestrichen sind; alle anderen bleiben als inaktiv (weiß) markiert. Das gilt auch beim wiederholten Import (Re-Import) derselben Show. Entfernte Kreise lassen sich mit Rückgängig zurückholen.
:::

::: tip Leere Felder werden automatisch übernommen
Hat ein Kreis noch keine DMX-Adresse oder kein Gerät eingetragen, übernimmt der Import den Wert aus dem Export automatisch — ganz ohne Rückfrage. Nur bei bereits **vorhandenen, abweichenden** Werten entscheidet die/der Nutzer:in im Merge-Dialog.
:::

Gibt es keine Änderungen gegenüber dem aktuellen Stand, erscheint „Keine Änderungen." — der Import lässt sich trotzdem bestätigen.

- Import mit Klick auf „Importieren" starten

## Moving Lights

Fixtures mit Pan/Tilt-Funktion (laut Export) gelten als Moving Light. Neu angelegte oder neu aktive Kreise ohne Notiz erhalten automatisch die Notiz „Moving Light" und erscheinen damit grün statt gelb — Moving Lights leuchten pro Show meist viele unterschiedliche Bühnenpositionen aus, eine feste Positions-Notiz ist für sie nicht sinnvoll.

Alle übrigen gelb markierten Kreise können nun in der Kreistabelle mit Notizen, Farbcode etc. beschriftet werden.

## Direkt vom Pult holen

Nur in der [Desktop-App](/de/webapp/desktop-app): Statt einer CSV-Datei holst du den Patch direkt aus dem Pult. Beim Anlegen einer neuen Show erscheint dieser Weg als erste Wahl in der Frage [„Wie kommen die Kreise herein?“](/de/webapp/shows#wie-kommen-die-kreise-herein). In der Web-App im Browser steht er nicht zur Verfügung — dort brauchst du dafür die Desktop-App.

1. In Eos: Setup › System › Show Control › OSC, „OSC TCP“ aktivieren (Port 3037). Rechner und Pult müssen im selben Netz sein.
2. In LuxStage auf **„Importieren"** klicken und **„Vom Pult holen"** wählen.
3. Adresse des Pults eingeben (z. B. `192.168.1.20`) und **„Abrufen"** klicken.
4. Modus wählen. Die Vorschau zeigt, was sich ändert.
5. Mit **„Übernehmen"** bestätigen.

| Modus | Wirkung |
|-------|---------|
| **Nur Neues** | Legt nur Kreise an, die in der Liste noch fehlen. |
| **Zusammenführen** | Legt neue Kreise an, aktualisiert Adresse und Gerät. Gel, Position, Notizen und Fotos bleiben. |
| **Pult spiegeln** | Legt neue Kreise an und entfernt Kreise, die im Pult nicht gepatcht sind. Bestehende Kreise bleiben unverändert, auch Adresse, Gerät und Notiz. Die Anzahl der zu entfernenden Kreise muss ausdrücklich bestätigt werden. |

::: tip Rückgängig möglich
Der Abgleich läuft wie jede andere Änderung. Du findest ihn im Verlauf und kannst ihn mit Widerrufen zurücknehmen.
:::

::: info Nur der Patch
Der Abgleich übernimmt Kreise, Adressen und Geräte. Welche Kreise in Cues und Submastern einen gespeicherten Wert haben, steht im Show-Export. Den holt der Bereich „In der Vorstellung (Cues und Submaster)“ im selben Dialog direkt vom Pult (siehe unten).
:::

Meldet LuxStage, das Pult habe nicht alle Kreise geliefert, ruf erneut ab.

## Vorstellung abgleichen

Gelb heißt: Der Kreis wird in der Vorstellung verwendet, hat aber noch keine Notiz. Ob ein Kreis verwendet wird, liest LuxStage aus dem Eos-Show-Export (CSV): Jeder Kreis mit einem gespeicherten Wert über 0 in einer Cue oder einem Submaster zählt. Gepatcht sind meist deutlich mehr Kreise, als in der Vorstellung verwendet werden.

**Importieren → Vorstellung abgleichen (Eos-CSV)** gleicht nur diesen Status ab: Kreise, die nicht mehr verwendet werden, werden weiß, neu verwendete werden gelb. Der Abgleich legt keine Kreise an, ändert keine Adressen, Geräte oder Notizen und entfernt nichts. In der Desktop-App geht das ohne Datei: Im Dialog **„Vom Pult holen“** holt der Bereich **„In der Vorstellung (Cues und Submaster)“** den Show-Export direkt vom Pult. **„Vorstellung abgleichen“** setzt nur gelb und weiß, **„Neu einlesen mit Vorschau“** öffnet den Merge-Dialog wie beim CSV-Import, einschließlich Entfernen von Kreisen, die nicht mehr verwendet werden.
