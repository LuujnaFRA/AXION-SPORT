# Développeurs

[← Documentation](README.md) · [Read in English](developers.md)

Tout ce qu'AXION met à disposition des développeurs, des créateurs de sites et des assistants IA. Lecture seule, sans compte, sans clé.

| | Vous voulez… | Utilisez |
|:---:|---|---|
| <img src="../assets/icons/courbe.svg" width="24" alt="" /> | voir les matchs dans un terminal | [la commande](#la-commande) |
| <img src="../assets/icons/stats.svg" width="24" alt="" /> | lire les données dans votre code | [le client JavaScript](#le-client-javascript), ou un simple appel HTTP |
| <img src="../assets/icons/agents.svg" width="24" alt="" /> | donner AXION à un assistant IA | [le serveur MCP](#le-serveur-mcp) |
| <img src="../assets/icons/partage.svg" width="24" alt="" /> | afficher un match sur un site ou un forum | [les cartes à partager](#les-cartes-à-partager) |
| <img src="../assets/icons/video.svg" width="24" alt="" /> | afficher la pression en direct sur un stream | [le bandeau en direct](#le-bandeau-en-direct) |

## La commande

Avec Node 18 ou plus récent, rien à installer :

```bash
npx github:LuujnaFRA/AXION-SPORT aujourdhui
```

Ou depuis une copie du dépôt :

```bash
git clone --depth 1 https://github.com/LuujnaFRA/AXION-SPORT.git
cd AXION-SPORT
node cli/axion.mjs pression https://axionsport.fr/match/lyon-marseille-1552854
```

```text
  AXION SPORT  Lyon - Marseille  1 - 2  Ligue 1 · 2026-12-13

  Pression moyenne
    Lyon       █████████████░░░░░░░░░░░░ 51
    Marseille  ██████░░░░░░░░░░░░░░░░░░░ 25

  Pression maximale             84 / 71
  Minutes de nette domination   62 / 5
```

| Commande | Résultat |
|---|---|
| `aujourdhui [équipe]` | Les matchs du jour, regroupés par compétition |
| `demain [équipe]` | Le programme du lendemain |
| `direct` | Les matchs en cours, avec la minute |
| `chercher <équipe>` | Les derniers matchs terminés d'une équipe et leur identifiant |
| `pression <match>` | La pression d'un match terminé : moyenne, maximum, minutes de domination, buts |
| `carte <match> [fichier]` | L'image du match, en `.jpg` ou `.svg` |
| `infos` | Ce que mesure AXION |

Options : `--competition=<nom>`, `--limite=<n>`, `--json` (données brutes), `--sombre` (carte en thème sombre), `--en`. La variable `NO_COLOR` coupe les couleurs.

## Le client JavaScript

Un fichier, aucune dépendance, types TypeScript compris : [`sdk/axion.mjs`](../sdk/axion.mjs) et [`sdk/axion.d.ts`](../sdk/axion.d.ts).

```js
import { Axion } from './sdk/axion.mjs';

const axion = new Axion();

const { matches } = await axion.matches({ day: 'today', liveOnly: true });
const recent = await axion.search('marseille', { limit: 5 });
const { pressure } = await axion.pressure(recent.matches[0].slug);

console.log(pressure.home.average_pressure, pressure.away.average_pressure);
```

| Méthode | Rend |
|---|---|
| `matches({ day, team, competition, liveOnly, limit })` | Matchs du jour ou du lendemain |
| `search(team, { limit })` | Matchs terminés d'une équipe |
| `pressure(match)` | Pression d'un match terminé : adresse de la page ou identifiant |
| `info()` | Présentation du service |
| `cardUrl(kind, page, options)` | Adresse d'une carte à partager |
| `widgetUrl(options)` | Adresse du bandeau en direct |

Une erreur du service devient une `AxionError`, avec un message lisible et le code HTTP quand il existe.

Exemples complets : [Node](../examples/node) · [Python](../examples/python) · [curl](../examples/curl) · [PowerShell](../examples/powershell) · [HTML](../examples/html)

## Le serveur MCP

[MCP](https://modelcontextprotocol.io) est le protocole qui permet à un assistant IA d'utiliser un service. Celui d'AXION est public :

```text
https://axionsport.fr/mcp
```

| Assistant | Réglage |
|---|---|
| Claude Code | `claude mcp add --transport http axion-sport https://axionsport.fr/mcp` |
| Claude (web et application) | Paramètres, Connecteurs, « Ajouter un connecteur personnalisé », puis l'adresse ci-dessus |
| Cursor | [`examples/mcp/cursor.mcp.json`](../examples/mcp/cursor.mcp.json) à placer dans `.cursor/mcp.json` |
| VS Code | [`examples/mcp/vscode.mcp.json`](../examples/mcp/vscode.mcp.json) à placer dans `.vscode/mcp.json` |

Ensuite, demandez par exemple : « Quels matchs de Ligue 1 se jouent aujourd'hui ? » ou « Qui a dominé le dernier match de Marseille ? ».

| Outil | Paramètres | Réponse |
|---|---|---|
| `list_matches` | `day` (`today`, `tomorrow`), `team`, `competition`, `live_only`, `limit` (1-100) | Compétition, équipes, heure de Paris, état, minute, score, page |
| `search_finished_matches` | `team`, `limit` (1-20) | Date, compétition, score, identifiant, page |
| `get_match_pressure` | `match` | Pression moyenne et maximale, domination, buts, cartons rouges |
| `get_site_info` | aucun | Ce que mesure AXION, ses pages, ses offres |

Sans bibliothèque, un appel suffit :

```bash
curl -s https://axionsport.fr/mcp -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"list_matches","arguments":{"day":"today","limit":5}}}'
```

## Les cartes à partager

Chaque page publique a son image, 1200 × 630, dans six langues. Elle se met à jour toute seule.

<a href="https://axionsport.fr/match/lyon-marseille-1552854"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/fr/match/lyon-marseille-1552854.svg?theme=dark" /><img src="https://axionsport.fr/carte/fr/match/lyon-marseille-1552854.svg" alt="Lyon 1-2 Marseille : pression minute par minute" width="70%" /></picture></a>

```text
https://axionsport.fr/carte/<langue>/<type>/<page>.<svg|jpg>
```

| Type | Page | Image |
|---|---|---|
| `match` | `lyon-marseille-1552854` | Score, buts et courbe de pression d'un match terminé ou en cours |
| `avant` | `hull-city-liverpool-…` | L'affiche d'un match à venir |
| `jour` | `aujourdhui, demain, 2026-12-20` | Le programme ou les résultats d'une journée |
| `equipe` | `marseille` | Les cinq derniers matchs d'une équipe et sa série |
| `competition` | `ligue-1-61` | Les derniers résultats d'une compétition |
| `confrontation` | `everton-vs-manchester-city` | Le bilan entre deux équipes |
| `domination` | `derniere, 2026-w51` | Les matchs les plus dominés de la semaine |
| `direct` | `maintenant` | Le match le plus intense du moment, sinon les matchs du jour |

L'identifiant d'une page est la fin de son adresse sur axionsport.fr. Langues : `fr`, `en`, `es`, `pt`, `de`, `it`.

| Option | Effet |
|---|---|
| `.svg` | Image nette à toute taille, courbe animée. Pour un site ou un README |
| `.jpg` | Pour un forum, une messagerie ou un réseau social |
| `?theme=dark` | Fond sombre |
| `?fixe=1` | SVG sans animation |

```md
[![Matchs du jour](https://axionsport.fr/carte/fr/jour/aujourdhui.svg)](https://axionsport.fr/aujourdhui)
```

Le bloc « Partager cette page », en bas de chaque page de match, donne ce code tout prêt pour un site ou un forum.

## Le bandeau en direct

La pression des 15 dernières minutes, le score et la minute, rafraîchis toutes les 20 secondes. Le réglage se fait sur [axionsport.fr/integrer](https://axionsport.fr/integrer/).

```html
<iframe src="https://axionsport.fr/embed/?equipe=Marseille&theme=clair" width="100%" height="330" style="border:0;max-width:560px" title="Pression en direct AXION" loading="lazy"></iframe>
```

| Paramètre | Valeurs |
|---|---|
| `match` | `auto` (le match le plus intense du moment) ou l'identifiant d'un match en cours |
| `equipe` | Le nom d'une équipe : son match s'affiche dès qu'il commence |
| `theme` | `sombre`, `clair`, `transparent` |
| `lang` | `fr`, `en` |

**Dans OBS** : ajoutez une source « Navigateur », largeur 560, hauteur 330, avec `theme=transparent`.

## Limites et usage

| Service | Limite par connexion |
|---|---|
| Serveur MCP | 240 appels par heure |
| Bandeau | 600 appels par heure |
| Cartes | large : une image déjà créée ne compte pas |

- Gardez les réponses en mémoire au moins une minute : les scores changent rarement plus vite.
- Citez « Source : AXION, axionsport.fr » avec le lien de la page.
- Les courbes en direct complètes, les probabilités et le signal EV+ restent dans l'application.
- Un défaut dans la commande ou un exemple ? [Ouvrez une issue](https://github.com/LuujnaFRA/AXION-SPORT/issues/new/choose).
