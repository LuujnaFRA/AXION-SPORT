<div align="center">

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/banniere-dark.svg" /><img src="../../assets/readme/en/banniere-light.svg" alt="AXION SPORT. The score tells you who leads. AXION shows you who dominates." width="100%" /></picture></a>

# AXION SPORT

### The score tells you who leads. AXION shows you who dominates.

AXION analyses live football. Every minute, the app measures the pressure of both teams in more than
1,500 competitions and, before the match, estimates the probability of 36 scores from their last 5 or 10 matches.

[![Website](https://img.shields.io/badge/Website-axionsport.fr-1349e6?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr)
[![Android](https://img.shields.io/badge/Android-Google%20Play-1349e6?style=for-the-badge&labelColor=0b0f17&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=fr.axionsport.app)
[![Video](https://img.shields.io/badge/Video-2%20min%2022-d0121b?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/tuto/)
[![Guide](https://img.shields.io/badge/Guide-9%20chapters-334155?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/guide)

**[Today's matches](https://axionsport.fr/en/today)** · **[The command](#for-developers-and-ai-agents)** · **[Documentation](#documentation)** · **[Developers](../developers.md)** · **[What’s new](#new-21-to-23-december-2026)**

[Français](../../README.md) · **English** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Italiano](README.it.md)

</div>

## The site, live

These two images come from axionsport.fr and update on their own: today's fixtures and scores, then the most dominated matches of the latest week.

| | |
|:---:|:---:|
| <a href="https://axionsport.fr/en/today"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/en/jour/aujourdhui.svg?theme=dark" /><img src="https://axionsport.fr/carte/en/jour/aujourdhui.svg" alt="Today's matches, with kick-off times and scores" width="100%" /></picture></a> | <a href="https://axionsport.fr/en/dominance"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/en/domination/derniere.svg?theme=dark" /><img src="https://axionsport.fr/carte/en/domination/derniere.svg" alt="The most dominated matches of the latest week" width="100%" /></picture></a> |

## The video tour

<a href="https://axionsport.fr/tuto/"><img src="../../assets/readme/en/video.webp" alt="Animated preview: the pressure curve, the filters, EV+, the score matrix, then the app on desktop and phone" width="100%" /></a>

The full tour lasts 2 min 22, in French with English, Spanish and Portuguese subtitles. [Watch it on axionsport.fr](https://axionsport.fr/tuto/) or [download the MP4](https://github.com/LuujnaFRA/AXION-SPORT/raw/main/assets/video/axion-visite-complete.mp4).

## At a glance

| | | |
|:---:|:---:|:---:|
| <img src="../../assets/icons/competitions.svg" width="40" alt="" /><br />**1,500+**<br /><sub>competitions followed live</sub> | <img src="../../assets/icons/pryvx.svg" width="40" alt="" /><br />**0 to 100**<br /><sub>PRYVX pressure index, every minute</sub> | <img src="../../assets/icons/matrice.svg" width="40" alt="" /><br />**36 scores**<br /><sub>estimated before kick-off, from 0-0 to 5-5</sub> |
| <img src="../../assets/icons/filtres.svg" width="40" alt="" /><br />**10 filters**<br /><sub>8 of them created by AXION</sub> | <img src="../../assets/icons/temps.svg" width="40" alt="" /><br />**15 seconds**<br /><sub>between two refreshes with AXION Pro</sub> | <img src="../../assets/icons/langues.svg" width="40" alt="" /><br />**6 languages**<br /><sub>app, guide and match pages</sub> |

## Pressure, minute by minute

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/pression-dark.webp" /><img src="../../assets/readme/en/pression-light.webp" alt="Three live matches, each with the pressure curve of both teams" width="100%" /></picture>

- **One curve per team**, blue at home, red away, on a fixed scale from 0 to 100: an 80 in Ligue 1 compares with an 80 in the Premier League.
- **Goals and cards at their exact minute**, stoppage time included. You can see what the curve was doing just before.
- **Official statistics**: xG, shots on target, corners, offsides, share of passes. When a competition publishes none, the card says so; AXION makes nothing up.

<sub>Screenshots of the real app with sample matches: the scores shown are fictional.</sub>

## 36 scores estimated before kick-off

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/probabilites-dark.webp" /><img src="../../assets/readme/en/probabilites-light.webp" alt="The matrix of 36 scores, the three most likely scores and both teams' averages" width="100%" /></picture>

AXION takes each team's **last 5 or 10 competitive matches**, never the match in progress, and works out:

- the probability of every score, from 0-0 to 5-5;
- the **three most likely scores**;
- the share of each outcome: home, draw, away;
- both teams' averages: goals, xG, shots, possession, corners.

It is a statistical estimate, never a promise of a result. [How it is calculated](../probabilites.md) (in French)

## EV+: trailing, yet on top

A match enters the EV+ filter when all four conditions are met, and leaves it as soon as one of them fails:

| | |
|---|---|
| **Minute** | 70th or later |
| **Score** | team trailing by 1 to 3 goals |
| **Players** | no red card for the trailing team |
| **Pressure** | at least 30 PRYVX points ahead of the opponent |

The [simulator in the guide](https://axionsport.fr/guide/filtres) applies exactly this rule: set the minute, the score and the pressure, and it gives the verdict.

<details>
<summary><b>The 10 filters</b></summary>

| Filter | What it shows |
|---|---|
| **All matches** | Every live match. The only filter in the free version. |
| **Favorites** | The matches you starred. |
| **EV+** | A trailing team that clearly dominates, from the 70th minute. |
| **Popular** | Professional competitions: leagues, national cups, European and international cups. |
| **1st half** | From the 1st to the 45th minute. |
| **2nd half** | From the 46th minute. |
| **Red card** | At least one sending-off. |
| **Draw 70'+** | Level score from the 70th minute. |
| **High pressure ≥ 75%** | A team reaches an index of 75 or more. |
| **Money Time 80'+** | Matches still in play at the 80th minute. |

</details>

## Every detail of the match

<picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/detail-dark.webp" /><img src="../../assets/readme/en/detail-light.webp" alt="Statistics and match events for Bayern Munich – Borussia Dortmund" width="100%" /></picture>

Possession, xG, shots, dangerous attacks, corners, fouls and cards, for the whole match or by half. Goals, cards and substitutions, in order.

## Desktop, tablet and phone

<table>
<tr>
<td width="76%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/ordinateur-dark.webp" /><img src="../../assets/readme/en/ordinateur-light.webp" alt="The live match list on desktop" width="100%" /></picture></td>
<td width="24%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/telephone-dark.webp" /><img src="../../assets/readme/en/telephone-light.webp" alt="The same list on a phone" width="100%" /></picture></td>
</tr>
</table>

| | | |
|:---:|---|---|
| <img src="../../assets/icons/web.svg" width="28" alt="" /> | **Browser** | [axionsport.fr](https://axionsport.fr), nothing to install |
| <img src="../../assets/icons/android.svg" width="28" alt="" /> | **Android** | [Google Play](https://play.google.com/store/apps/details?id=fr.axionsport.app) |
| <img src="../../assets/icons/mobile.svg" width="28" alt="" /> | **iPhone and iPad** | in Safari: Share, then “Add to Home Screen” |

One account everywhere, in French, English, Spanish, Portuguese, German and Italian, in light or dark theme.

## Pages open to everyone

No account needed, updated every day, in six languages:

| | |
|---|---|
| **[Today's matches](https://axionsport.fr/en/today)** | fixtures, live matches and scores |
| **[Results](https://axionsport.fr/en/results)** | every score of the day, with the key pressure figures |
| **[Dominance](https://axionsport.fr/en/dominance)** | every Monday, the most one-sided matches of the week |
| **[Embed AXION](https://axionsport.fr/integrer/)** | a free banner for a website or a stream |

Every match also has its preview, its summary with the full curve and the head-to-head history.

## Free or AXION Pro

| | Free | AXION Pro |
|---|---|---|
| **Live matches open** | 3, up to 6 with referrals | all |
| **Score matrix and probabilities** | sample on 32 demo matches | every match |
| **EV+ signal and filter** | 24 h offered after a 7-day streak | yes |
| **Filters** | “All matches” | all 10 |
| **Alert center** | no | sounds and notifications per filter |
| **Refresh** | 45 seconds | 15 seconds |
| **Devices at the same time** | 1 | 2 |
| **Support reply** | within 24 h | within 12 h |

| Plan | Price | Per month |
|---|---:|---:|
| Monthly | €16.99 | €16.99 |
| 6 months | €79.99 | €13.33 |
| Yearly | €129.99 | €10.83 |

**3-day trial** for a first subscription, with no charge during the trial. Cancel in one click, free of charge. VAT not applicable, art. 293 B of the French tax code.

## For developers and AI agents

Everything is read-only, with no account and no key. With Node 18 or later:

```bash
npx github:LuujnaFRA/AXION-SPORT today
npx github:LuujnaFRA/AXION-SPORT pressure https://axionsport.fr/match/lyon-marseille-1552854
```

| | | |
|:---:|---|---|
| <img src="../../assets/icons/courbe.svg" width="28" alt="" /> | **[Terminal](../developers.md#the-command)** | today's matches, scores and pressure, in one command |
| <img src="../../assets/icons/stats.svg" width="28" alt="" /> | **[JavaScript and TypeScript](../developers.md#the-javascript-client)** | a client with no dependency, for Node and the browser |
| <img src="../../assets/icons/agents.svg" width="28" alt="" /> | **[AI assistants](../developers.md#the-mcp-server)** | a public, read-only MCP server |
| <img src="../../assets/icons/partage.svg" width="28" alt="" /> | **[Shareable cards](../developers.md#shareable-cards)** | one image per match, team, competition or day |
| <img src="../../assets/icons/video.svg" width="28" alt="" /> | **[Banner](../developers.md#the-live-banner)** | live pressure on a website or in OBS |

Ready-to-run examples: [Node](../../examples/node), [Python](../../examples/python), [curl](../../examples/curl), [PowerShell](../../examples/powershell) and [HTML](../../examples/html).

To connect an assistant (Claude, Cursor, VS Code):

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

Four tools: today's fixtures with scores, finished match search, pressure summary of a match, site information.

| | |
|---|---|
| Introduction for assistants | [/llms.txt](https://axionsport.fr/llms.txt) · [/llms-full.txt](https://axionsport.fr/llms-full.txt) |
| Guide in Markdown | [/guide.md](https://axionsport.fr/guide.md) |
| Server card | [/.well-known/mcp/server-card.json](https://axionsport.fr/.well-known/mcp/server-card.json) |
| Banner to embed | [/integrer](https://axionsport.fr/integrer/) |

The app's source code and the PRYVX calculation remain proprietary.

## New, 21 to 23 December 2026

- **An image for every page**: matches, previews, teams, competitions, head-to-heads and days each have a card to download or paste on a website.
- **Animated banners and logos** in the profile, for AXION Pro. Badges stay free.
- **Score matrix and probabilities**: 36 scores, the three most likely ones and both teams' averages.
- **Strictly 5 or 10 matches**: competitive matches only, friendlies excluded; when a statistic is missing, the number of measured matches is shown next to the figure.
- **EV+**: the filter for trailing teams on top has a shorter name and a public rule.
- **Home video**: the full tour in 2 min 22, in the real app.
- **Six languages** in the app, the guide and the match pages.
- **Home page and journey**: a more direct home page, a simpler checkout, and “?” help where questions come up.

[Release notes](https://axionsport.fr/patch)

## Documentation

The detailed documentation is in French.

| Discover | Use | Your account | Understand |
|---|---|---|---|
| [Features](../fonctionnalites.md) | [User guide](../guide-utilisateur.md) | [Account and profile](../compte-et-profil.md) | [Technology](../technologie.md) |
| [Probabilities](../probabilites.md) | [Guide and help](../guide-et-aide.md) | [Levels and badges](../progression-et-badges.md) | [Privacy and security](../confidentialite-securite.md) |
| [Screenshots](../captures.md) | [FAQ](../faq.md) | [Referrals](../parrainage.md) | [Platforms](../plateformes.md) |
| [Match pages](../pages-des-matchs.md) | [Support](../support.md) | [Plans](../offres.md) | [Milestones](../evolutions.md) |

**Going further**: [Developers](../developers.md) · [Architecture](../architecture.en.md) · [Press kit](../presse.md) · [Contributing](../../CONTRIBUTING.md) · [Changelog](../../CHANGELOG.md)

## Contact

[axionsport.fr/contact](https://axionsport.fr/contact) or [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com). Please report a security issue [privately](../../SECURITY.md).

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/readme/en/ouverture-dark.webp" /><img src="../../assets/readme/en/ouverture-light.webp" alt="AXION: the Real Madrid – Manchester City card with its pressure curve, and the 36-score matrix for Paris Saint-Germain – Marseille" width="100%" /></picture></a>

---

<sub>AXION measures what happens on the pitch and estimates probabilities from matches already played. No result is guaranteed.</sub>

<sub>© 2026 LUUJNARTS, Irigny, France · SIRET 108 406 885 00013. AXION, AXION SPORT and PRYVX are distinctive signs of LUUJNARTS. Club names and crests belong to their owners. This repository presents the service and does not contain its source code. [License](../../LICENSE)</sub>
