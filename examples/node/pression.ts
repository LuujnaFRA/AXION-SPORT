// Qui a dominé ? Lancer avec Node 22.18+ : node examples/node/pression.ts marseille
import { Axion, type MatchPressure } from '../../sdk/axion.mjs';

const axion = new Axion();
const team = process.argv[2] ?? 'marseille';
const { matches } = await axion.search(team, { limit: 5 });

for (const { slug, date } of matches) {
  const data: MatchPressure = await axion.pressure(slug);
  const { home, away } = data.pressure;
  const top = home.average_pressure === away.average_pressure ? 'équilibre' : home.average_pressure > away.average_pressure ? home.team : away.team;
  console.log(`${date}  ${data.match}  ${data.score}  pression ${home.average_pressure} - ${away.average_pressure}  →  ${top}`);
}
console.log('Source : AXION, axionsport.fr');
