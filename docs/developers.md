# Developers

[← Documentation](README.md) · [Lire en français](developpeurs.md)

Everything AXION offers to developers, site owners and AI assistants. Read-only, no account, no key.

| | You want to… | Use |
|:---:|---|---|
| <img src="../assets/icons/courbe.svg" width="24" alt="" /> | see matches in a terminal | [the command](#the-command) |
| <img src="../assets/icons/stats.svg" width="24" alt="" /> | read the data in your code | [the JavaScript client](#the-javascript-client), or a plain HTTP call |
| <img src="../assets/icons/agents.svg" width="24" alt="" /> | give AXION to an AI assistant | [the MCP server](#the-mcp-server) |
| <img src="../assets/icons/partage.svg" width="24" alt="" /> | show a match on a website or a forum | [shareable cards](#shareable-cards) |
| <img src="../assets/icons/video.svg" width="24" alt="" /> | show live pressure on a stream | [the live banner](#the-live-banner) |

## The command

With Node 18 or later, nothing to install:

```bash
npx github:LuujnaFRA/AXION-SPORT today
```

Or from a copy of the repository:

```bash
git clone --depth 1 https://github.com/LuujnaFRA/AXION-SPORT.git
cd AXION-SPORT
node cli/axion.mjs pressure https://axionsport.fr/match/lyon-marseille-1552854
```

```text
  AXION SPORT  Lyon - Marseille  1 - 2  Ligue 1 · 2026-12-13

  Average pressure
    Lyon       █████████████░░░░░░░░░░░░ 51
    Marseille  ██████░░░░░░░░░░░░░░░░░░░ 25

  Peak pressure                 84 / 71
  Minutes of clear domination   62 / 5
```

| Command | Result |
|---|---|
| `today [team]` | Today's matches, grouped by competition |
| `tomorrow [team]` | Tomorrow's schedule |
| `live` | Matches in play, with the minute |
| `search <team>` | A team's latest finished matches and their identifiers |
| `pressure <match>` | Pressure of a finished match: average, peak, minutes of domination, goals |
| `card <match> [file]` | The match image, as `.jpg` or `.svg` |
| `info` | What AXION measures |

Options: `--competition=<name>`, `--limit=<n>`, `--json` (raw data), `--dark` (dark card), `--fr`. The `NO_COLOR` variable turns colours off.

## The JavaScript client

One file, no dependency, TypeScript types included: [`sdk/axion.mjs`](../sdk/axion.mjs) and [`sdk/axion.d.ts`](../sdk/axion.d.ts).

```js
import { Axion } from './sdk/axion.mjs';

const axion = new Axion();

const { matches } = await axion.matches({ day: 'today', liveOnly: true });
const recent = await axion.search('marseille', { limit: 5 });
const { pressure } = await axion.pressure(recent.matches[0].slug);

console.log(pressure.home.average_pressure, pressure.away.average_pressure);
```

| Method | Returns |
|---|---|
| `matches({ day, team, competition, liveOnly, limit })` | Matches of today or tomorrow |
| `search(team, { limit })` | Finished matches of a team |
| `pressure(match)` | Pressure of a finished match: page address or identifier |
| `info()` | About the service |
| `cardUrl(kind, page, options)` | Address of a shareable card |
| `widgetUrl(options)` | Address of the live banner |

A service error becomes an `AxionError`, with a readable message and the HTTP code when there is one.

Complete examples : [Node](../examples/node) · [Python](../examples/python) · [curl](../examples/curl) · [PowerShell](../examples/powershell) · [HTML](../examples/html)

## The MCP server

[MCP](https://modelcontextprotocol.io) is the protocol that lets an AI assistant use a service. AXION's server is public:

```text
https://axionsport.fr/mcp
```

| Assistant | Setup |
|---|---|
| Claude Code | `claude mcp add --transport http axion-sport https://axionsport.fr/mcp` |
| Claude (web and app) | Settings, Connectors, “Add custom connector”, then the address above |
| Cursor | [`examples/mcp/cursor.mcp.json`](../examples/mcp/cursor.mcp.json) goes in `.cursor/mcp.json` |
| VS Code | [`examples/mcp/vscode.mcp.json`](../examples/mcp/vscode.mcp.json) goes in `.vscode/mcp.json` |

Then ask, for instance: “Which Ligue 1 matches are on today?” or “Who dominated Marseille's last match?”.

| Tool | Parameters | Response |
|---|---|---|
| `list_matches` | `day` (`today`, `tomorrow`), `team`, `competition`, `live_only`, `limit` (1-100) | Competition, teams, Paris time, state, minute, score, page |
| `search_finished_matches` | `team`, `limit` (1-20) | Date, competition, score, identifier, page |
| `get_match_pressure` | `match` | Average and peak pressure, domination, goals, red cards |
| `get_site_info` | none | What AXION measures, its pages, its plans |

Without a library, one call is enough:

```bash
curl -s https://axionsport.fr/mcp -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"list_matches","arguments":{"day":"today","limit":5}}}'
```

## Shareable cards

Every public page has its image, 1200 × 630, in six languages. It updates on its own.

<a href="https://axionsport.fr/en/match/lyon-marseille-1552854"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/en/match/lyon-marseille-1552854.svg?theme=dark" /><img src="https://axionsport.fr/carte/en/match/lyon-marseille-1552854.svg" alt="Lyon 1-2 Marseille : pressure minute by minute" width="70%" /></picture></a>

```text
https://axionsport.fr/carte/<language>/<type>/<page>.<svg|jpg>
```

| Type | Page | Image |
|---|---|---|
| `match` | `lyon-marseille-1552854` | Score, goals and pressure curve of a finished or live match |
| `avant` | `hull-city-liverpool-…` | An upcoming match |
| `jour` | `aujourdhui, demain, 2026-12-20` | A day's schedule or results |
| `equipe` | `marseille` | A team’s last five matches and its form |
| `competition` | `ligue-1-61` | A competition's latest results |
| `confrontation` | `everton-vs-manchester-city` | The record between two teams |
| `domination` | `derniere, 2026-w51` | The most dominated matches of the week |
| `direct` | `maintenant` | The most intense match right now, otherwise today's matches |

A page's identifier is the end of its address on axionsport.fr. Languages: `fr`, `en`, `es`, `pt`, `de`, `it`.

| Option | Effect |
|---|---|
| `.svg` | Sharp at any size, animated curve. For a website or a README |
| `.jpg` | For a forum, a messenger or a social network |
| `?theme=dark` | Dark background |
| `?fixe=1` | SVG without animation |

```md
[![Today's matches](https://axionsport.fr/carte/en/jour/aujourdhui.svg)](https://axionsport.fr/en/today)
```

The “Share this page” block at the bottom of each match page gives this code ready to paste on a website or a forum.

## The live banner

Pressure over the last 15 minutes, the score and the minute, refreshed every 20 seconds. Set it up on [axionsport.fr/integrer](https://axionsport.fr/integrer/).

```html
<iframe src="https://axionsport.fr/embed/?equipe=Marseille&theme=clair" width="100%" height="330" style="border:0;max-width:560px" title="Live pressure AXION" loading="lazy"></iframe>
```

| Parameter | Values |
|---|---|
| `match` | `auto` (the most intense match right now) or the identifier of a live match |
| `equipe` | A team name: its match shows as soon as it starts |
| `theme` | `sombre`, `clair`, `transparent` |
| `lang` | `fr`, `en` |

**In OBS**: add a “Browser” source, width 560, height 330, with `theme=transparent`.

## Limits and usage

| Service | Limit per connection |
|---|---|
| MCP server | 240 calls per hour |
| Banner | 600 calls per hour |
| Cards | generous: an image that already exists does not count |

- Cache responses for at least a minute: scores rarely change faster.
- Credit “Source: AXION, axionsport.fr” with a link to the page.
- Full live curves, probabilities and the EV+ signal stay in the app.
- A bug in the command or an example? [Open an issue](https://github.com/LuujnaFRA/AXION-SPORT/issues/new/choose).
