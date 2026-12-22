# AGENTS.md

Notes for coding agents working in this repository.

- **What this is**: public documentation of AXION SPORT (https://axionsport.fr), a dependency-free CLI (`cli/axion.mjs`),
  a JavaScript client (`sdk/axion.mjs`, types in `sdk/axion.d.ts`) and examples. The app's source code is not here.
- **Live data**: use the public read-only MCP server `https://axionsport.fr/mcp`. No key. Credit “Source: AXION, axionsport.fr”.
- **Checks**: `npm test` (offline), `npm run test:direct` (a few requests to the real service).
- **Rules**: no dependency, Node 18+, UTF-8 and LF. French is the reference language; `README.md` and the five files of
  `docs/readme/` change together.
- **Wording**: measure, never promise. No gambling vocabulary, no invented figure, no real user data.
- **Never add** keys, tokens, account data or details about the app's infrastructure.
