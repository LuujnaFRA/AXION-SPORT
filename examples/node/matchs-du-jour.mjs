// Les matchs en cours, puis le programme. Lancer : node examples/node/matchs-du-jour.mjs [équipe]
import { Axion } from '../../sdk/axion.mjs';

const axion = new Axion();
const { day, matches } = await axion.matches({ team: process.argv[2], limit: 20 });

console.log(`Matchs du ${day}`);
for (const m of matches) {
  const when = m.state === 'en cours' ? `${m.minute ?? '?'}'` : m.score ? 'terminé' : m.kickoff_paris.slice(11);
  console.log(`${when.padEnd(8)} ${m.home} ${m.score ?? '-'} ${m.away}  (${m.competition})`);
}
console.log('Source : AXION, axionsport.fr');
