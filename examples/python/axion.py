"""AXION SPORT en Python, sans dépendance (Python 3.9+).

    python examples/python/axion.py              # matchs du jour
    python examples/python/axion.py marseille    # derniers matchs et pression d'une équipe
"""
from __future__ import annotations

import json
import sys
import urllib.request

SITE = "https://axionsport.fr"


def call(tool: str, **arguments) -> dict:
    """Appelle un outil du serveur MCP public d'AXION (lecture seule, sans compte ni clé)."""
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": tool, "arguments": arguments}})
    request = urllib.request.Request(
        f"{SITE}/mcp",
        data=body.encode(),
        headers={"Content-Type": "application/json", "Accept": "application/json", "User-Agent": "axion-exemple-python/1.0"},
    )
    with urllib.request.urlopen(request, timeout=20) as response:
        result = json.load(response)["result"]
    if result.get("isError"):
        raise RuntimeError(result["content"][0]["text"])
    return result["structuredContent"]


def today() -> None:
    data = call("list_matches", day="today", limit=20)
    print(f"Matchs du {data['day']}")
    for m in data["matches"]:
        when = f"{m.get('minute', '?')}'" if m["state"] == "en cours" else m["kickoff_paris"][11:]
        print(f"{when:<7} {m['home']} {m.get('score', '-')} {m['away']}  ({m['competition']})")


def team(name: str) -> None:
    for m in call("search_finished_matches", team=name, limit=5)["matches"]:
        pressure = call("get_match_pressure", match=m["slug"])["pressure"]
        home, away = pressure["home"], pressure["away"]
        print(f"{m['date']}  {m['match']}  {m['score']}  pression {home['average_pressure']} - {away['average_pressure']}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    team(" ".join(sys.argv[1:])) if len(sys.argv) > 1 else today()
    print("Source : AXION, axionsport.fr")
