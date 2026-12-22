<div align="center">

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/banniere-dark.svg" /><img src="../../assets/readme/de/banniere-light.svg" alt="AXION SPORT. Der Spielstand sagt, wer führt. AXION zeigt, wer dominiert." width="100%" /></picture></a>

# AXION SPORT

### Der Spielstand sagt, wer führt. AXION zeigt, wer dominiert.

AXION analysiert Fußball live. Die App misst jede Minute den Druck beider Teams in mehr als
1.500 Wettbewerben und schätzt vor dem Spiel die Wahrscheinlichkeit von 36 Ergebnissen aus ihren letzten 5 oder 10 Spielen.

[![Website](https://img.shields.io/badge/Website-axionsport.fr-1349e6?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr)
[![Android](https://img.shields.io/badge/Android-Google%20Play-1349e6?style=for-the-badge&labelColor=0b0f17&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=fr.axionsport.app)
[![Video](https://img.shields.io/badge/Video-2%20Min%2022-d0121b?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/tuto/)
[![Anleitung](https://img.shields.io/badge/Anleitung-9%20Kapitel-334155?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/guide)

**[Spiele heute](https://axionsport.fr/de/heute)** · **[Der Befehl](#für-entwickler-und-ki-agenten)** · **[Dokumentation](#dokumentation)** · **[Entwickler](../developers.md)** · **[Neuigkeiten](#neu-vom-21-bis-23-dezember-2026)**

[Français](../../README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · **Deutsch** · [Italiano](README.it.md)

</div>

## Die Website, live

Diese beiden Bilder kommen von axionsport.fr und ändern sich von selbst: Spielplan und Ergebnisse des Tages, dann die einseitigsten Spiele der letzten Woche.

| | |
|:---:|:---:|
| <a href="https://axionsport.fr/de/heute"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/de/jour/aujourdhui.svg?theme=dark" /><img src="https://axionsport.fr/carte/de/jour/aujourdhui.svg" alt="Die Spiele von heute mit Anstoßzeiten und Ergebnissen" width="100%" /></picture></a> | <a href="https://axionsport.fr/de/dominanz"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/de/domination/derniere.svg?theme=dark" /><img src="https://axionsport.fr/carte/de/domination/derniere.svg" alt="Die einseitigsten Spiele der letzten Woche" width="100%" /></picture></a> |

## Der Rundgang im Video

<a href="https://axionsport.fr/tuto/"><img src="../../assets/readme/de/video.webp" alt="Animierte Vorschau: Druckkurve, Filter, EV+, Ergebnismatrix und die App auf Computer und Handy" width="100%" /></a>

Der vollständige Rundgang dauert 2 Min 22, auf Französisch mit Untertiteln auf Englisch, Spanisch und Portugiesisch. [Auf axionsport.fr ansehen](https://axionsport.fr/tuto/) oder [die MP4-Datei herunterladen](https://github.com/LuujnaFRA/AXION-SPORT/raw/main/assets/video/axion-visite-complete.mp4).

## Kurz gesagt

| | | |
|:---:|:---:|:---:|
| <img src="../../assets/icons/competitions.svg" width="40" alt="" /><br />**1.500+**<br /><sub>Wettbewerbe live verfolgt</sub> | <img src="../../assets/icons/pryvx.svg" width="40" alt="" /><br />**0 bis 100**<br /><sub>PRYVX-Druckindex, jede Minute</sub> | <img src="../../assets/icons/matrice.svg" width="40" alt="" /><br />**36 Ergebnisse**<br /><sub>vor dem Spiel geschätzt, von 0-0 bis 5-5</sub> |
| <img src="../../assets/icons/filtres.svg" width="40" alt="" /><br />**10 Filter**<br /><sub>8 davon von AXION entwickelt</sub> | <img src="../../assets/icons/temps.svg" width="40" alt="" /><br />**15 Sekunden**<br /><sub>zwischen zwei Aktualisierungen mit AXION Pro</sub> | <img src="../../assets/icons/langues.svg" width="40" alt="" /><br />**6 Sprachen**<br /><sub>App, Anleitung und Spielseiten</sub> |

## Der Druck, Minute für Minute

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/pression-dark.webp" /><img src="../../assets/readme/de/pression-light.webp" alt="Drei Live-Spiele, jeweils mit der Druckkurve beider Teams" width="100%" /></picture>

- **Eine Kurve pro Team**, blau zu Hause, rot auswärts, auf einer festen Skala von 0 bis 100: Eine 80 in der Ligue 1 ist mit einer 80 in der Premier League vergleichbar.
- **Tore und Karten zur exakten Minute**, Nachspielzeit inklusive. Man sieht, was die Kurve kurz davor machte.
- **Offizielle Statistiken**: xG, Schüsse aufs Tor, Ecken, Abseits, Passanteil. Veröffentlicht ein Wettbewerb keine, steht das auf der Karte; AXION erfindet nichts.

<sub>Screenshots der echten App mit Beispielspielen: Die gezeigten Spielstände sind fiktiv.</sub>

## 36 Ergebnisse, vor dem Anpfiff geschätzt

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/probabilites-dark.webp" /><img src="../../assets/readme/de/probabilites-light.webp" alt="Die Matrix mit 36 Ergebnissen, die drei wahrscheinlichsten Ergebnisse und die Durchschnittswerte beider Teams" width="100%" /></picture>

AXION nimmt die **letzten 5 oder 10 Pflichtspiele** jedes Teams, nie das laufende Spiel, und berechnet:

- die Wahrscheinlichkeit jedes Ergebnisses, von 0-0 bis 5-5;
- die **drei wahrscheinlichsten Ergebnisse**;
- den Anteil jedes Ausgangs: Heim, Unentschieden, Auswärts;
- die Durchschnittswerte beider Teams: Tore, xG, Schüsse, Ballbesitz, Ecken.

Das ist eine statistische Schätzung, nie ein Versprechen. [So wird gerechnet](../probabilites.md) (auf Französisch)

## EV+: im Rückstand, aber überlegen

Ein Spiel erscheint im Filter EV+, wenn alle vier Bedingungen erfüllt sind, und verschwindet, sobald eine wegfällt:

| | |
|---|---|
| **Minute** | 70. oder später |
| **Spielstand** | Team mit 1 bis 3 Toren Rückstand |
| **Spieler** | keine Rote Karte für das zurückliegende Team |
| **Druck** | mindestens 30 PRYVX-Punkte Vorsprung auf den Gegner |

Der [Simulator in der Anleitung](https://axionsport.fr/guide/filtres) wendet genau diese Regel an: Minute, Spielstand und Druck einstellen, und er zeigt das Ergebnis.

<details>
<summary><b>Die 10 Filter</b></summary>

| Filter | Was er zeigt |
|---|---|
| **Alle Spiele** | Alle Live-Spiele. Der einzige Filter der kostenlosen Version. |
| **Favoriten** | Die mit dem Stern markierten Spiele. |
| **EV+** | Ein zurückliegendes Team, das klar dominiert, ab der 70. Minute. |
| **Beliebt** | Profiwettbewerbe: Ligen, nationale Pokale, europäische und internationale Wettbewerbe. |
| **1. Halbzeit** | Von der 1. bis zur 45. Minute. |
| **2. Halbzeit** | Ab der 46. Minute. |
| **Rote Karte** | Mindestens ein Platzverweis. |
| **Unentschieden 70'+** | Gleichstand ab der 70. Minute. |
| **Hoher Druck ≥ 75 %** | Ein Team erreicht einen Index von 75 oder mehr. |
| **Money Time 80'+** | Spiele, die in der 80. Minute noch laufen. |

</details>

## Jedes Detail des Spiels

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/detail-dark.webp" /><img src="../../assets/readme/de/detail-light.webp" alt="Statistiken und Spielereignisse von Bayern München – Borussia Dortmund" width="100%" /></picture>

Ballbesitz, xG, Schüsse, gefährliche Angriffe, Ecken, Fouls und Karten, für das ganze Spiel oder pro Halbzeit. Tore, Karten und Wechsel in der richtigen Reihenfolge.

## Computer, Tablet und Handy

<table>
<tr>
<td width="76%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/ordinateur-dark.webp" /><img src="../../assets/readme/de/ordinateur-light.webp" alt="Die Liste der Live-Spiele am Computer" width="100%" /></picture></td>
<td width="24%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/telephone-dark.webp" /><img src="../../assets/readme/de/telephone-light.webp" alt="Dieselbe Liste auf dem Handy" width="100%" /></picture></td>
</tr>
</table>

| | | |
|:---:|---|---|
| <img src="../../assets/icons/web.svg" width="28" alt="" /> | **Browser** | [axionsport.fr](https://axionsport.fr), ohne Installation |
| <img src="../../assets/icons/android.svg" width="28" alt="" /> | **Android** | [Google Play](https://play.google.com/store/apps/details?id=fr.axionsport.app) |
| <img src="../../assets/icons/mobile.svg" width="28" alt="" /> | **iPhone und iPad** | in Safari: Teilen, dann „Zum Home-Bildschirm“ |

Ein Konto für alles, auf Französisch, Englisch, Spanisch, Portugiesisch, Deutsch und Italienisch, im hellen oder dunklen Design.

## Seiten für alle

Ohne Konto, täglich aktualisiert, in sechs Sprachen:

| | |
|---|---|
| **[Spiele heute](https://axionsport.fr/de/heute)** | Spielplan, Live-Spiele und Ergebnisse |
| **[Ergebnisse](https://axionsport.fr/de/ergebnisse)** | alle Ergebnisse des Tages mit den wichtigsten Druckwerten |
| **[Dominanz](https://axionsport.fr/de/dominanz)** | jeden Montag die einseitigsten Spiele der Woche |
| **[AXION einbinden](https://axionsport.fr/integrer/)** | ein kostenloses Banner für eine Website oder einen Stream |

Jedes Spiel hat außerdem eine Vorschau, eine Zusammenfassung mit der vollständigen Kurve und die Bilanz der direkten Duelle.

## Kostenlos oder AXION Pro

| | Kostenlos | AXION Pro |
|---|---|---|
| **Offene Live-Spiele** | 3, bis zu 6 durch Einladungen | alle |
| **Ergebnismatrix und Wahrscheinlichkeiten** | Beispiel in 32 Demospielen | alle Spiele |
| **Signal und Filter EV+** | 24 Std. geschenkt nach 7 Tagen in Folge | ja |
| **Filter** | „Alle Spiele“ | alle 10 |
| **Benachrichtigungszentrale** | nein | Töne und Mitteilungen pro Filter |
| **Aktualisierung** | 45 Sekunden | 15 Sekunden |
| **Geräte gleichzeitig** | 1 | 2 |
| **Antwort des Supports** | innerhalb von 24 Std. | innerhalb von 12 Std. |

| Tarif | Preis | Pro Monat |
|---|---:|---:|
| Monatlich | 16,99 € | 16,99 € |
| 6 Monate | 79,99 € | 13,33 € |
| Jährlich | 129,99 € | 10,83 € |

**3 Tage testen** beim ersten Abo, ohne Abbuchung während der Testphase. Kündigung mit einem Klick, kostenlos. MwSt. nicht anwendbar, Art. 293 B des französischen Steuergesetzbuchs.

## Für Entwickler und KI-Agenten

Alles nur zum Lesen, ohne Konto und ohne Schlüssel. Mit Node 18 oder neuer:

```bash
npx github:LuujnaFRA/AXION-SPORT today
npx github:LuujnaFRA/AXION-SPORT pressure https://axionsport.fr/match/lyon-marseille-1552854
```

| | | |
|:---:|---|---|
| <img src="../../assets/icons/courbe.svg" width="28" alt="" /> | **[Terminal](../developers.md#the-command)** | Spiele des Tages, Ergebnisse und Druck mit einem Befehl |
| <img src="../../assets/icons/stats.svg" width="28" alt="" /> | **[JavaScript und TypeScript](../developers.md#the-javascript-client)** | ein Client ohne Abhängigkeiten, für Node und den Browser |
| <img src="../../assets/icons/agents.svg" width="28" alt="" /> | **[KI-Assistenten](../developers.md#the-mcp-server)** | ein öffentlicher MCP-Server, nur zum Lesen |
| <img src="../../assets/icons/partage.svg" width="28" alt="" /> | **[Karten zum Teilen](../developers.md#shareable-cards)** | ein Bild pro Spiel, Team, Wettbewerb oder Tag |
| <img src="../../assets/icons/video.svg" width="28" alt="" /> | **[Banner](../developers.md#the-live-banner)** | Live-Druck auf einer Website oder in OBS |

Fertige Beispiele: [Node](../../examples/node), [Python](../../examples/python), [curl](../../examples/curl), [PowerShell](../../examples/powershell) und [HTML](../../examples/html).

Einen Assistenten verbinden (Claude, Cursor, VS Code):

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

Vier Werkzeuge: Spielplan des Tages mit Ergebnissen, Suche nach beendeten Spielen, Druck-Zusammenfassung eines Spiels, Informationen zur Website.

| | |
|---|---|
| Vorstellung für Assistenten | [/llms.txt](https://axionsport.fr/llms.txt) · [/llms-full.txt](https://axionsport.fr/llms-full.txt) |
| Anleitung in Markdown | [/guide.md](https://axionsport.fr/guide.md) |
| Serverkarte | [/.well-known/mcp/server-card.json](https://axionsport.fr/.well-known/mcp/server-card.json) |
| Banner zum Einbinden | [/integrer](https://axionsport.fr/integrer/) |

Der Quellcode der App und die Berechnung von PRYVX bleiben proprietär.

## Neu vom 21. bis 23. Dezember 2026

- **Ein Bild für jede Seite**: Spiele, Vorschauen, Teams, Wettbewerbe, direkte Duelle und Tage haben ihre eigene Karte zum Herunterladen oder Einbinden.
- **Animierte Banner und Logos** im Profil, nur mit AXION Pro. Die Abzeichen bleiben kostenlos.
- **Ergebnismatrix und Wahrscheinlichkeiten**: 36 Ergebnisse, die drei wahrscheinlichsten und die Durchschnittswerte beider Teams.
- **Genau 5 oder 10 Spiele**: nur Pflichtspiele, keine Testspiele; fehlt eine Statistik, steht die Zahl der gemessenen Spiele neben dem Wert.
- **EV+**: Der Filter für zurückliegende, aber überlegene Teams hat einen kürzeren Namen und eine öffentliche Regel.
- **Startvideo**: der vollständige Rundgang in 2 Min 22, in der echten App.
- **Sechs Sprachen** in der App, der Anleitung und auf den Spielseiten.
- **Startseite und Ablauf**: eine direktere Startseite, eine einfachere Zahlung und „?“-Hilfe dort, wo Fragen entstehen.

[Versionshinweise](https://axionsport.fr/patch)

## Dokumentation

Die ausführliche Dokumentation ist auf Französisch.

| Entdecken | Benutzen | Ihr Konto | Verstehen |
|---|---|---|---|
| [Funktionen](../fonctionnalites.md) | [Benutzung](../guide-utilisateur.md) | [Konto und Profil](../compte-et-profil.md) | [Technik](../technologie.md) |
| [Wahrscheinlichkeiten](../probabilites.md) | [Anleitung und Hilfe](../guide-et-aide.md) | [Stufen und Abzeichen](../progression-et-badges.md) | [Datenschutz und Sicherheit](../confidentialite-securite.md) |
| [Screenshots](../captures.md) | [Häufige Fragen](../faq.md) | [Einladungen](../parrainage.md) | [Plattformen](../plateformes.md) |
| [Spielseiten](../pages-des-matchs.md) | [Support](../support.md) | [Tarife](../offres.md) | [Entwicklung](../evolutions.md) |

**Mehr dazu** (auf Englisch oder Französisch): [Entwickler](../developers.md) · [Architektur](../architecture.en.md) · [Pressemappe](../presse.md) · [Mitwirken](../../CONTRIBUTING.md)

## Kontakt

[axionsport.fr/contact](https://axionsport.fr/contact) oder [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com). Sicherheitslücken bitte [vertraulich](../../SECURITY.md) melden.

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/de/ouverture-dark.webp" /><img src="../../assets/readme/de/ouverture-light.webp" alt="AXION: die Karte von Real Madrid – Manchester City mit Druckkurve und die Matrix mit 36 Ergebnissen für Paris Saint-Germain – Marseille" width="100%" /></picture></a>

---

<sub>AXION misst, was auf dem Platz passiert, und schätzt Wahrscheinlichkeiten aus bereits gespielten Partien. Kein Ergebnis ist garantiert.</sub>

<sub>© 2026 LUUJNARTS, Irigny, Frankreich · SIRET 108 406 885 00013. AXION, AXION SPORT und PRYVX sind Kennzeichen von LUUJNARTS. Vereinsnamen und Wappen gehören ihren Inhabern. Dieses Repository stellt den Dienst vor und enthält nicht dessen Quellcode. [Lizenz](../../LICENSE)</sub>
