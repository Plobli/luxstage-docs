# Aus Eos importieren

Der Import vom Lichtpult vergleicht den Show-Export eines **ETC-Eos**-Pults mit der Kreisliste und zeigt nur, was sich geändert hat: neue Kreise, andere Adressen oder Geräte und Kreise, die in der Vorstellung neu oder nicht mehr verwendet werden. Übernommen wird nur, was angehakt ist.

## Pultstand holen: direkt vom Pult oder aus der Export-Datei

**Direkt vom Pult** geht nur in der [Desktop-App](/de/webapp/desktop-app). Dazu muss in Eos unter Setup › System › Show Control › OSC „OSC TCP“ aktiv sein (Port 3037), Rechner und Pult hängen im selben Netz. Nach Eingabe der Pult-Adresse (z. B. `192.168.1.20`) holt **„Vom Pult lesen“** den kompletten Show-Export in wenigen Sekunden. Kennt das Pult diesen Abruf nicht, liest LuxStage nur den Patch. Gelbe und weiße Nummern bleiben dann unverändert.

**Aus der Export-Datei** geht auch in der Web-App im Browser. Der Eos-Export braucht dafür diese Einstellungen:

- Setup → Exportieren → CSV → Speicherort wählen
- Im Export-Dialog „Stimmungen“, „Werte“ und „Patch“ aktivieren

![EOS Export-Dialog](/img/webapp/import-eos/eos-export-dialog.png)

## Die geladene Show im Pult prüfen

Über den Änderungen stehen der Name der Show, die im Pult geladen ist, und der Name der Show in LuxStage nebeneinander. Bei einer Export-Datei steht dort der Dateiname. So fällt eine falsch geladene Show auf, bevor etwas übernommen wird.

## Änderungen anhaken

Jede Gruppe lässt sich aufklappen, einzelne Kreise lassen sich an- oder abhaken. Zu Beginn ist nichts angehakt, ein versehentliches „Übernehmen“ ändert also nichts.

| Gruppe | Wirkung |
|--------|---------|
| **Kreise neu gepatcht** | Legt die Kreise mit Adresse und Gerät aus dem Patch an. |
| **Kreise mit anderer Adresse** | Übernimmt die Adresse aus dem Patch. |
| **Kreise mit anderem Gerät** | Zusammengefasst nach altem und neuem Gerät, mit den betroffenen Kreisbereichen. Bei vielen gleichen Wechseln reicht ein Haken pro Paar. |
| **Neue Kreise in der Vorstellung gefunden** | Die Nummer wird gelb. |
| **Kreise in der Vorstellung nicht mehr verwendet** | Die Kreise sind noch gepatcht, die Nummer wird weiß. Sie bleiben in der Liste. |
| **Kreise nicht mehr gepatcht** | Angehakte Kreise werden entfernt. Kreise mit Notiz bleiben immer in der Liste. |
| **Patch-Notes** | Ersetzt die Notiz durch Spalten aus dem Patch, zum Beispiel Label oder Text 1–10. Welche Spalten das sind, wird beim Aufklappen gewählt und mit der Show gespeichert. Die Gel-Spalte füllt auf Wunsch leere Farb-Felder. |
| **Feste Geräte aus der Vorlage** | Erscheint nur, wenn die Bühnen-Vorlage feste Geräte hat. Füllt leere Gerät-Felder. |

Bei einer leeren Show teilt der Dialog die Kreise in **„In der Vorstellung verwendet“** und **„Nur gepatcht, in der Vorstellung nicht verwendet“**. Gepatcht sind meist deutlich mehr Kreise, als in der Vorstellung verwendet werden.

Meldet das Pult für einen Kreis nur den Pult-Typ „Dimmer“, überschreibt das nie ein eingetragenes Gerät. Mehr dazu unter [Gerät am Kreis](./kanaele#geraet-am-kreis).

## Was „in der Vorstellung verwendet“ heißt

Ein Kreis gilt als verwendet, wenn er in einer Cue oder einem Submaster einen gespeicherten Wert über 0 hat. Presets und Paletten zählen nur, wenn eine Cue oder ein Submaster auf sie verweist. Gelb heißt: Der Kreis wird verwendet, hat aber noch keine Notiz.

## Vorherigen Stand zurückholen

Vor jedem Import legt LuxStage eine Version im [Verlauf](./versionsverlauf) an, mit dem Zusatz „vor Import vom Pult“. Nach dem Übernehmen erscheint ein Hinweis mit **„Rückgängig“**, Widerrufen nimmt den Import ebenfalls zurück.

## Moving Lights automatisch markieren

Geräte mit Pan/Tilt gelten laut Export als Moving Light. Neu angelegte Kreise, die in der Vorstellung verwendet werden und keine Notiz haben, erhalten die Notiz „Moving Light“ und erscheinen grün statt gelb. Moving Lights leuchten pro Show meist viele Positionen aus, eine feste Positions-Notiz ist für sie nicht sinnvoll.
