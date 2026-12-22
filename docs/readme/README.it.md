<div align="center">

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/banniere-dark.svg" /><img src="../../assets/readme/it/banniere-light.svg" alt="AXION SPORT. Il punteggio dice chi è in vantaggio. AXION mostra chi domina." width="100%" /></picture></a>

# AXION SPORT

### Il punteggio dice chi è in vantaggio. AXION mostra chi domina.

AXION analizza il calcio in diretta. L'applicazione misura ogni minuto la pressione delle due squadre in oltre
1.500 competizioni e stima, prima della partita, la probabilità di 36 punteggi a partire dalle loro ultime 5 o 10 partite.

[![Sito](https://img.shields.io/badge/Sito-axionsport.fr-1349e6?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr)
[![Android](https://img.shields.io/badge/Android-Google%20Play-1349e6?style=for-the-badge&labelColor=0b0f17&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=fr.axionsport.app)
[![Video](https://img.shields.io/badge/Video-2%20min%2022-d0121b?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/tuto/)
[![Guida](https://img.shields.io/badge/Guida-9%20capitoli-334155?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/guide)

**[Partite di oggi](https://axionsport.fr/it/oggi)** · **[Il comando](#per-sviluppatori-e-agenti-ia)** · **[Documentazione](#documentazione)** · **[Sviluppatori](../developers.md)** · **[Novità](#novità-dal-21-al-23-dicembre-2026)**

[Français](../../README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Italiano**

</div>

## Il sito, in diretta

Queste due immagini arrivano da axionsport.fr e cambiano da sole: il programma e i punteggi del giorno, poi le partite più dominate dell'ultima settimana.

| | |
|:---:|:---:|
| <a href="https://axionsport.fr/it/oggi"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/it/jour/aujourdhui.svg?theme=dark" /><img src="https://axionsport.fr/carte/it/jour/aujourdhui.svg" alt="Le partite di oggi, con orari e punteggi" width="100%" /></picture></a> | <a href="https://axionsport.fr/it/dominio"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/it/domination/derniere.svg?theme=dark" /><img src="https://axionsport.fr/carte/it/domination/derniere.svg" alt="Le partite più dominate dell'ultima settimana" width="100%" /></picture></a> |

## La visita in video

<a href="https://axionsport.fr/tuto/"><img src="../../assets/readme/it/video.webp" alt="Anteprima animata: la curva di pressione, i filtri, EV+, la matrice dei punteggi e l'applicazione su computer e telefono" width="100%" /></a>

La visita completa dura 2 min 22, in francese con sottotitoli in inglese, spagnolo e portoghese. [Guardarla su axionsport.fr](https://axionsport.fr/tuto/) o [scaricare il file MP4](https://github.com/LuujnaFRA/AXION-SPORT/raw/main/assets/video/axion-visite-complete.mp4).

## In breve

| | | |
|:---:|:---:|:---:|
| <img src="../../assets/icons/competitions.svg" width="40" alt="" /><br />**1.500+**<br /><sub>competizioni seguite in diretta</sub> | <img src="../../assets/icons/pryvx.svg" width="40" alt="" /><br />**0 a 100**<br /><sub>indice di pressione PRYVX, ogni minuto</sub> | <img src="../../assets/icons/matrice.svg" width="40" alt="" /><br />**36 punteggi**<br /><sub>stimati prima della partita, da 0-0 a 5-5</sub> |
| <img src="../../assets/icons/filtres.svg" width="40" alt="" /><br />**10 filtri**<br /><sub>8 dei quali creati da AXION</sub> | <img src="../../assets/icons/temps.svg" width="40" alt="" /><br />**15 secondi**<br /><sub>tra due aggiornamenti con AXION Pro</sub> | <img src="../../assets/icons/langues.svg" width="40" alt="" /><br />**6 lingue**<br /><sub>applicazione, guida e pagine delle partite</sub> |

## La pressione, minuto per minuto

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/pression-dark.webp" /><img src="../../assets/readme/it/pression-light.webp" alt="Tre partite in diretta, ognuna con la curva di pressione delle due squadre" width="100%" /></picture>

- **Una curva per squadra**, blu in casa, rossa in trasferta, su una scala fissa da 0 a 100: un 80 in Ligue 1 si confronta con un 80 in Premier League.
- **Gol e cartellini al minuto esatto**, recupero compreso. Si vede che cosa faceva la curva subito prima.
- **Statistiche ufficiali**: xG, tiri in porta, corner, fuorigioco, distribuzione dei passaggi. Quando una competizione non ne pubblica, la scheda lo indica; AXION non inventa nulla.

<sub>Schermate dell'applicazione reale con partite di esempio: i punteggi mostrati sono fittizi.</sub>

## 36 punteggi stimati prima della partita

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/probabilites-dark.webp" /><img src="../../assets/readme/it/probabilites-light.webp" alt="La matrice dei 36 punteggi, i tre più probabili e le medie delle due squadre" width="100%" /></picture>

AXION prende le **ultime 5 o 10 partite ufficiali** di ogni squadra, mai la partita in corso, e calcola:

- la probabilità di ogni punteggio, da 0-0 a 5-5;
- i **tre punteggi più probabili**;
- la parte di ogni esito: casa, pareggio, trasferta;
- le medie delle due squadre: gol, xG, tiri, possesso, corner.

È una stima statistica, mai una promessa di risultato. [Come si calcola](../probabilites.md) (in francese)

## EV+: sotto nel punteggio, ma domina

Una partita entra nel filtro EV+ quando le quattro condizioni sono soddisfatte, ed esce appena una viene meno:

| | |
|---|---|
| **Minuto** | 70° o oltre |
| **Punteggio** | squadra in svantaggio da 1 a 3 gol |
| **Giocatori** | nessun cartellino rosso per la squadra in svantaggio |
| **Pressione** | almeno 30 punti PRYVX in più dell'avversaria |

Il [simulatore della guida](https://axionsport.fr/guide/filtres) applica esattamente questa regola: regolate il minuto, il punteggio e la pressione, e darà il verdetto.

<details>
<summary><b>I 10 filtri</b></summary>

| Filtro | Che cosa mostra |
|---|---|
| **Tutte le partite** | Tutte le partite in diretta. L'unico filtro della versione gratuita. |
| **Preferiti** | Le partite contrassegnate con la stella. |
| **EV+** | Una squadra in svantaggio che domina nettamente, dal 70° minuto. |
| **Popolare** | Competizioni professionistiche: campionati, coppe nazionali, europee e internazionali. |
| **1° tempo** | Dal 1° al 45° minuto. |
| **2° tempo** | Dal 46° minuto. |
| **Cartellino rosso** | Almeno un'espulsione. |
| **Pareggio 70'+** | Punteggio in parità dal 70° minuto. |
| **Alta pressione ≥ 75 %** | Una squadra raggiunge un indice di 75 o più. |
| **Money Time 80'+** | Partite ancora in corso all'80° minuto. |

</details>

## Tutti i dettagli della partita

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/detail-dark.webp" /><img src="../../assets/readme/it/detail-light.webp" alt="Statistiche ed eventi di Bayern Monaco – Borussia Dortmund" width="100%" /></picture>

Possesso, xG, tiri, attacchi pericolosi, corner, falli e cartellini, su tutta la partita o per tempo. Gol, cartellini e sostituzioni, in ordine.

## Computer, tablet e telefono

<table>
<tr>
<td width="76%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/ordinateur-dark.webp" /><img src="../../assets/readme/it/ordinateur-light.webp" alt="L'elenco delle partite in diretta sul computer" width="100%" /></picture></td>
<td width="24%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/telephone-dark.webp" /><img src="../../assets/readme/it/telephone-light.webp" alt="Lo stesso elenco sul telefono" width="100%" /></picture></td>
</tr>
</table>

| | | |
|:---:|---|---|
| <img src="../../assets/icons/web.svg" width="28" alt="" /> | **Browser** | [axionsport.fr](https://axionsport.fr), nulla da installare |
| <img src="../../assets/icons/android.svg" width="28" alt="" /> | **Android** | [Google Play](https://play.google.com/store/apps/details?id=fr.axionsport.app) |
| <img src="../../assets/icons/mobile.svg" width="28" alt="" /> | **iPhone e iPad** | in Safari: Condividi, poi «Aggiungi alla schermata Home» |

Un solo account ovunque, in francese, inglese, spagnolo, portoghese, tedesco e italiano, con tema chiaro o scuro.

## Pagine aperte a tutti

Senza account, aggiornate ogni giorno, in sei lingue:

| | |
|---|---|
| **[Partite di oggi](https://axionsport.fr/it/oggi)** | programma, diretta e punteggi |
| **[Risultati](https://axionsport.fr/it/risultati)** | tutti i punteggi della giornata, con l'essenziale della pressione |
| **[Dominio](https://axionsport.fr/it/dominio)** | ogni lunedì, le partite più dominate della settimana |
| **[Integrare AXION](https://axionsport.fr/integrer/)** | un banner gratuito per un sito o uno stream |

Ogni partita ha anche la sua anteprima, il riepilogo con la curva completa e lo storico degli scontri diretti.

## Gratis o AXION Pro

| | Gratis | AXION Pro |
|---|---|---|
| **Partite in diretta aperte** | 3, fino a 6 con gli inviti | tutte |
| **Matrice dei punteggi e probabilità** | esempio su 32 partite dimostrative | tutte le partite |
| **Segnale e filtro EV+** | 24 ore in regalo dopo 7 giorni di fila | sì |
| **Filtri** | «Tutte le partite» | tutti e 10 |
| **Centro avvisi** | no | suoni e notifiche per filtro |
| **Aggiornamento** | 45 secondi | 15 secondi |
| **Dispositivi insieme** | 1 | 2 |
| **Risposta del supporto** | entro 24 ore | entro 12 ore |

| Formula | Prezzo | Al mese |
|---|---:|---:|
| Mensile | 16,99 € | 16,99 € |
| 6 mesi | 79,99 € | 13,33 € |
| Annuale | 129,99 € | 10,83 € |

**3 giorni di prova** per un primo abbonamento, senza addebiti durante la prova. Disdetta con un clic, senza costi. IVA non applicabile, art. 293 B del codice fiscale francese.

## Per sviluppatori e agenti IA

Tutto è in sola lettura, senza account né chiave. Con Node 18 o successivo:

```bash
npx github:LuujnaFRA/AXION-SPORT today
npx github:LuujnaFRA/AXION-SPORT pressure https://axionsport.fr/match/lyon-marseille-1552854
```

| | | |
|:---:|---|---|
| <img src="../../assets/icons/courbe.svg" width="28" alt="" /> | **[Terminale](../developers.md#the-command)** | le partite del giorno, i punteggi e la pressione, con un comando |
| <img src="../../assets/icons/stats.svg" width="28" alt="" /> | **[JavaScript e TypeScript](../developers.md#the-javascript-client)** | un client senza dipendenze, per Node e il browser |
| <img src="../../assets/icons/agents.svg" width="28" alt="" /> | **[Assistenti IA](../developers.md#the-mcp-server)** | un server MCP pubblico, in sola lettura |
| <img src="../../assets/icons/partage.svg" width="28" alt="" /> | **[Schede da condividere](../developers.md#shareable-cards)** | un'immagine per partita, squadra, competizione o giornata |
| <img src="../../assets/icons/video.svg" width="28" alt="" /> | **[Banner](../developers.md#the-live-banner)** | la pressione in diretta su un sito o in OBS |

Esempi pronti da eseguire: [Node](../../examples/node), [Python](../../examples/python), [curl](../../examples/curl), [PowerShell](../../examples/powershell) e [HTML](../../examples/html).

Per collegare un assistente (Claude, Cursor, VS Code):

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

Quattro strumenti: programma del giorno con i punteggi, ricerca delle partite concluse, riepilogo della pressione di una partita, informazioni sul sito.

| | |
|---|---|
| Presentazione per gli assistenti | [/llms.txt](https://axionsport.fr/llms.txt) · [/llms-full.txt](https://axionsport.fr/llms-full.txt) |
| Guida in Markdown | [/guide.md](https://axionsport.fr/guide.md) |
| Scheda del server | [/.well-known/mcp/server-card.json](https://axionsport.fr/.well-known/mcp/server-card.json) |
| Banner da integrare | [/integrer](https://axionsport.fr/integrer/) |

Il codice dell'applicazione e il calcolo di PRYVX restano proprietari.

## Novità dal 21 al 23 dicembre 2026

- **Un'immagine per ogni pagina**: partite, anteprime, squadre, competizioni, scontri diretti e giornate hanno la loro scheda, da scaricare o incollare su un sito.
- **Banner e loghi animati** nel profilo, riservati ad AXION Pro. I distintivi restano gratuiti.
- **Matrice dei punteggi e probabilità**: 36 punteggi, i tre più probabili e le medie delle due squadre.
- **Rigorosamente 5 o 10 partite**: solo partite ufficiali, amichevoli escluse; quando manca una statistica, il numero di partite misurate è scritto accanto al valore.
- **EV+**: il filtro delle squadre in svantaggio che dominano ha un nome più corto e una regola pubblica.
- **Video iniziale**: la visita completa in 2 min 22, nell'applicazione reale.
- **Sei lingue** nell'applicazione, nella guida e nelle pagine delle partite.
- **Pagina iniziale e percorso**: una pagina iniziale più diretta, un pagamento più semplice e l'aiuto «?» dove nascono le domande.

[Note di versione](https://axionsport.fr/patch)

## Documentazione

La documentazione dettagliata è in francese.

| Scoprire | Usare | Il vostro account | Capire |
|---|---|---|---|
| [Funzionalità](../fonctionnalites.md) | [Guida all'uso](../guide-utilisateur.md) | [Account e profilo](../compte-et-profil.md) | [Tecnologia](../technologie.md) |
| [Probabilità](../probabilites.md) | [Guida e aiuto](../guide-et-aide.md) | [Livelli e badge](../progression-et-badges.md) | [Privacy e sicurezza](../confidentialite-securite.md) |
| [Schermate](../captures.md) | [Domande frequenti](../faq.md) | [Inviti](../parrainage.md) | [Piattaforme](../plateformes.md) |
| [Pagine delle partite](../pages-des-matchs.md) | [Supporto](../support.md) | [Offerte](../offres.md) | [Evoluzione](../evolutions.md) |

**Per approfondire** (in inglese o francese): [Sviluppatori](../developers.md) · [Architettura](../architecture.en.md) · [Kit stampa](../presse.md) · [Contribuire](../../CONTRIBUTING.md)

## Contatti

[axionsport.fr/contact](https://axionsport.fr/contact) o [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com). Una falla di sicurezza va segnalata [in privato](../../SECURITY.md).

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/it/ouverture-dark.webp" /><img src="../../assets/readme/it/ouverture-light.webp" alt="AXION: la scheda di Real Madrid – Manchester City con la curva di pressione e la matrice dei 36 punteggi di Paris Saint-Germain – Marsiglia" width="100%" /></picture></a>

---

<sub>AXION misura ciò che accade in campo e stima probabilità a partire da partite già giocate. Nessun risultato è garantito.</sub>

<sub>© 2026 LUUJNARTS, Irigny, Francia · SIRET 108 406 885 00013. AXION, AXION SPORT e PRYVX sono segni distintivi di LUUJNARTS. I nomi e gli stemmi dei club appartengono ai rispettivi titolari. Questo repository presenta il servizio e non ne contiene il codice sorgente. [Licenza](../../LICENSE)</sub>
