// Contrôles hors ligne : aucune requête ne part vers le service. Lancer : npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { Axion, AxionError, CARD_KINDS, LANGUAGES, slugOf } from '../sdk/axion.mjs';
import { run } from '../cli/axion.mjs';

const answer = (data, extra = {}) => new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data, ...extra } }), { status: 200, headers: { 'content-type': 'application/json' } });
const fake = (reply) => { const calls = []; return { calls, axion: new Axion({ fetch: async (url, init) => { calls.push({ url, body: init?.body ? JSON.parse(init.body) : null }); return typeof reply === 'function' ? reply(url) : reply.clone(); } }) }; };
const DAY = { day: '2026-12-23', timezone: 'Europe/Paris', count: 3, matches: [
  { competition: 'Ligue 1 (France)', home: 'Lyon', away: 'Marseille', kickoff_paris: '2026-12-23 20:45', state: 'en cours', minute: 67, score: '1-2' },
  { competition: 'Ligue 1 (France)', home: 'Lens', away: 'Lille', kickoff_paris: '2026-12-23 21:00', state: 'à venir' },
  { competition: 'Liga (Spain)', home: 'Real Sociedad', away: 'Betis', kickoff_paris: '2026-12-23 18:00', state: 'terminé', score: '0-0' }] };
const PRESSURE = { match: 'Lyon - Marseille', competition: 'Ligue 1', date: '2026-12-13', score: '1-2', goals: [{ minute: 18, team: 'Marseille', player: 'Amine Gouiri' }], red_cards: [], minutes_measured: 95,
  pressure: { home: { team: 'Lyon', average_pressure: 51, max_pressure: 84, minutes_clearly_dominating: 62, longest_domination: null }, away: { team: 'Marseille', average_pressure: 25, max_pressure: 71, minutes_clearly_dominating: 5, longest_domination: null } }, pressure_scale: '0-100', page: 'https://axionsport.fr/match/lyon-marseille-1552854', source: 'AXION, axionsport.fr' };
const capture = async (args, options) => { const lines = []; const code = await run(args, { ...options, out: (line) => lines.push(line), color: false }); return { code, text: lines.join('\n') }; };

test('le client appelle le bon outil avec les bons paramètres', async () => {
  const { axion, calls } = fake(answer(DAY));
  const data = await axion.matches({ day: 'tomorrow', team: 'Lens', liveOnly: true, limit: 5 });
  assert.equal(data.count, 3);
  assert.equal(calls[0].url, 'https://axionsport.fr/mcp');
  assert.deepEqual(calls[0].body.params, { name: 'list_matches', arguments: { day: 'tomorrow', limit: 5, live_only: true, team: 'Lens' } });
});

test("les erreurs du service deviennent des AxionError lisibles", async () => {
  await assert.rejects(fake(new Response('', { status: 429 })).axion.info(), (e) => e instanceof AxionError && e.code === 429);
  await assert.rejects(fake(answer({ error: 'Match introuvable.' }, { isError: true })).axion.pressure('lyon-marseille-1'), /^AxionError: Match introuvable\.$/);
  await assert.rejects(new Axion({ fetch: async () => { throw new Error('coupure'); } }).info(), /Connexion impossible : coupure/);
});

test("l'identifiant d'un match se lit dans une adresse", () => {
  assert.equal(slugOf('https://axionsport.fr/en/match/lyon-marseille-1552854?utm=x'), 'lyon-marseille-1552854');
  assert.equal(slugOf('lyon-marseille-1552854'), 'lyon-marseille-1552854');
  for (const bad of ['', '../etc', 'a b', 'https://axionsport.fr/']) assert.throws(() => slugOf(bad), AxionError);
});

test('adresses des cartes et du bandeau', () => {
  const axion = new Axion();
  assert.equal(axion.cardUrl('direct', undefined, { lang: 'de', dark: true }), 'https://axionsport.fr/carte/de/direct/maintenant.svg?theme=dark');
  assert.equal(axion.cardUrl('match', 'lyon-marseille-1552854', { format: 'jpg' }), 'https://axionsport.fr/carte/fr/match/lyon-marseille-1552854.jpg');
  assert.throws(() => axion.cardUrl('inconnu', 'x'), AxionError);
  assert.throws(() => axion.cardUrl('jour', 'aujourdhui', { lang: 'xx' }), AxionError);
  assert.equal(axion.widgetUrl({ team: 'Lens', theme: 'clair' }), 'https://axionsport.fr/embed/?equipe=Lens&theme=clair');
  assert.equal(CARD_KINDS.length, 8);
  assert.equal(LANGUAGES.length, 6);
});

test('commande : matchs du jour groupés par compétition', async () => {
  const { code, text } = await capture(['aujourdhui'], fake(answer(DAY)));
  assert.equal(code, 0);
  assert.match(text, /67'\s+Lyon\s+1 - 2\s+Marseille/);
  assert.match(text, /21:00\s+Lens\s+-\s+Lille/);
  assert.equal(text.split('Ligue 1 (France)').length, 2);
});

test('commande : anglais, JSON et filtre du direct', async () => {
  const live = fake(answer({ ...DAY, count: 0, matches: [] }));
  assert.match((await capture(['live'], live)).text, /No match for this request/);
  assert.equal(live.calls[0].body.params.arguments.live_only, true);
  assert.deepEqual(JSON.parse((await capture(['aujourdhui', '--json'], fake(answer(DAY)))).text), DAY);
});

test('commande : pression, aide et demandes incomplètes', async () => {
  const { code, text } = await capture(['pression', 'https://axionsport.fr/match/lyon-marseille-1552854'], fake(answer(PRESSURE)));
  assert.equal(code, 0);
  assert.match(text, /Lyon\s+█+░+ 51/);
  assert.match(text, /18' Amine Gouiri/);
  assert.equal((await capture([], {})).code, 0);
  assert.equal((await capture(['bidule'], {})).code, 2);
  assert.equal((await capture(['chercher'], {})).code, 2);
  assert.equal((await capture(['--option-inconnue'], {})).code, 2);
});

test('exemples : JSON valide, adresses du service seulement, aucune clé', async () => {
  const root = new URL('../examples/', import.meta.url);
  for (const name of await readdir(root, { recursive: true })) {
    if (!/\.(json|mjs|ts|py|sh|ps1|html)$/.test(name)) continue;
    const text = await readFile(new URL(name.replaceAll('\\', '/'), root), 'utf8');
    if (name.endsWith('.json')) JSON.parse(text);
    for (const [, host] of text.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) assert.match(host, /^(axionsport\.fr|github\.com|www\.w3\.org)$/, `${name} : ${host}`);
    assert.doesNotMatch(text, /api[_-]?key|authorization|bearer/i, name);
  }
});
