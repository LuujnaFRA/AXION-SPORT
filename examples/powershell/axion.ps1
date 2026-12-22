# AXION SPORT avec PowerShell. Lancer : ./examples/powershell/axion.ps1 -Equipe marseille
param([string]$Equipe)

function Invoke-Axion([string]$Tool, [hashtable]$Arguments) {
  $body = @{ jsonrpc = '2.0'; id = 1; method = 'tools/call'; params = @{ name = $Tool; arguments = $Arguments } } | ConvertTo-Json -Depth 6
  (Invoke-RestMethod -Uri 'https://axionsport.fr/mcp' -Method Post -ContentType 'application/json; charset=utf-8' -Body $body).result.structuredContent
}

if ($Equipe) {
  (Invoke-Axion 'search_finished_matches' @{ team = $Equipe; limit = 10 }).matches | Format-Table date, match, score, competition
} else {
  (Invoke-Axion 'list_matches' @{ day = 'today'; limit = 20 }).matches | Format-Table kickoff_paris, home, score, away, competition
}
'Source : AXION, axionsport.fr'
