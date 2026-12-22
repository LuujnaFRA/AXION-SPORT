// Contrôle du vrai service, en quelques requêtes. Lancer : npm run test:direct
import assert from 'node:assert/strict';
import { Axion } from '../sdk/axion.mjs';

const axion = new Axion({ timeout: 25000 });
const today = await axion.matches({ limit: 3 });
assert.match(today.day, /^\d{4}-\d{2}-\d{2}$/);
assert.ok(Array.isArray(today.matches));
const found = await axion.search('marseille', { limit: 1 });
assert.ok(found.matches.length === 1, 'recherche vide');
const pressure = await axion.pressure(found.matches[0].page);
assert.ok(pressure.pressure.home.average_pressure >= 0);
for (const [url, type] of [[axion.cardUrl('jour', 'aujourdhui'), 'image/svg+xml'], [axion.cardUrl('match', found.matches[0].slug, { format: 'jpg' }), 'image/jpeg']]) {
  const response = await fetch(url);
  assert.equal(response.status, 200, url);
  assert.ok(response.headers.get('content-type')?.startsWith(type), url);
}
console.log(`Service en ligne : ${today.count} match(s) lus, pression de ${pressure.match} relevée, cartes servies.`);
