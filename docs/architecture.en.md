# Architecture

[← Documentation](README.md) · [Lire en français](architecture.md)

How AXION works, seen from the outside. The PRYVX engine’s calculations, the data providers and the infrastructure remain proprietary and are not described here.

## Overview

```mermaid
flowchart LR
    subgraph S1["Collect"]
        A["Live match<br/>statistics"]
        B["Teams’ latest<br/>matches"]
    end
    subgraph S2["Compute"]
        C["PRYVX<br/>0-100 index per minute"]
        D["Matrix<br/>36 scores"]
    end
    subgraph S3["Publish"]
        E["Application<br/>web · PWA · Android"]
        F["Public pages<br/>6 languages"]
        G["Open services<br/>MCP · cards · banner"]
    end
    A --> C --> E
    B --> D --> E
    C --> F --> G
```

## The life of a match

```mermaid
stateDiagram-v2
    direction LR
    state "Preview" as A
    state "Live" as B
    state "Summary" as C
    [*] --> A: schedule published
    A --> B: kick-off
    B --> B: one point per minute
    B --> C: full time
    C --> [*]
```

| Stage | What you find |
|---|---|
| Preview | Time, form, head-to-head. In the app, the score matrix, frozen before kick-off |
| Live | In the app: curves, statistics, events, filters and alerts |
| Summary | A public page with the full curve, goals and statistics |

## An update in the app

```mermaid
sequenceDiagram
    participant U as You
    participant A as Application
    participant S as AXION service
    loop every 15 s (Pro) or 45 s (free)
        A->>S: live matches
        S-->>A: scores, statistics, curves
        A->>U: the curve glides to the new value
    end
    S-->>U: notification when an alert fires
```

## A shareable card

```mermaid
flowchart LR
    P["Address<br/>/carte/en/match/…"] --> Q{"Already<br/>drawn?"}
    Q -- yes --> R["Image served<br/>from the copy"]
    Q -- no --> T["Public data<br/>of the match"] --> V["SVG or JPEG<br/>drawing"] --> R
```

The SVG carries its fonts, crests and animation: it loads nothing external and respects the “reduce motion” setting.

## Principles

| Principle | In practice |
|---|---|
| Never make things up | A missing statistic is shown as missing |
| Measure, never promise | Pressure describes play; the matrix estimates. No result is guaranteed |
| Same data everywhere | App, pages, cards and MCP server read the same record |
| Lightweight | Public pages readable without scripts, images at the right size |
| Privacy | No account data in the open services |

See also : [Technology](technologie.md) · [Developers](developers.md) · [Privacy and security](confidentialite-securite.md)
