#!/usr/bin/env bash
# AXION SPORT avec curl. Lancer : bash examples/curl/axion.sh
set -euo pipefail

mcp() {
  curl -fsS https://axionsport.fr/mcp \
    -H 'content-type: application/json' \
    -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"$1\",\"arguments\":$2}}"
}

echo '# Les outils disponibles'
curl -fsS https://axionsport.fr/mcp -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | head -c 400; echo; echo

echo '# Trois matchs du jour'
mcp list_matches '{"day":"today","limit":3}'; echo; echo

echo "# La carte d'un match, en JPEG"
curl -fsS -o axion-carte.jpg https://axionsport.fr/carte/fr/match/lyon-marseille-1552854.jpg
echo 'axion-carte.jpg'
