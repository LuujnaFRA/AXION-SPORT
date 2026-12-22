#!/usr/bin/env node
/**
 * AXION SPORT dans le terminal : matchs du jour, scores et pression.
 *   npx github:LuujnaFRA/AXION-SPORT aujourdhui
 */
import { writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { Axion, AxionError, slugOf } from '../sdk/axion.mjs';

const T = {
  fr: {
    tag: 'Le score dit qui mène. AXION montre qui domine.',
    usage: 'Commandes', options: 'Options', more: 'Application, courbes et matrice des scores',
    commands: [
      ['aujourdhui [équipe]', 'les matchs du jour, avec les scores'], ['demain [équipe]', 'le programme de demain'], ['direct', 'les matchs en cours'],
      ['chercher <équipe>', "les derniers matchs terminés d'une équipe"], ['pression <match>', "la pression d'un match terminé (adresse de la page ou identifiant)"],
      ['carte <match> [fichier]', "l'image du match, 1200 × 630"], ['infos', 'ce que mesure AXION'],
    ],
    flags: [['--competition=<nom>', 'une seule compétition'], ['--limite=<n>', 'nombre de matchs (25 par défaut)'], ['--json', 'données brutes'], ['--en', 'in English'], ['--sombre', 'carte en thème sombre']],
    none: 'Aucun match pour cette demande.', today: 'Matchs du jour', tomorrow: 'Matchs de demain', live: 'En direct', done: 'terminé', paris: 'heure de Paris',
    found: (n) => `${n} match${n > 1 ? 's' : ''}`, average: 'Pression moyenne', max: 'Pression maximale', clear: 'Minutes de nette domination', goals: 'Buts', reds: 'Cartons rouges', none2: 'aucun',
    saved: (f, k) => `Carte enregistrée : ${f} (${k} Ko)`, team: "Indiquez une équipe : axion-sport chercher marseille", match: "Indiquez un match : l'adresse de sa page ou son identifiant.", unknown: (c) => `Commande inconnue : ${c}`, page: 'Page', source: 'Source : AXION, axionsport.fr',
  },
  en: {
    tag: 'The score tells you who leads. AXION shows you who dominates.',
    usage: 'Commands', options: 'Options', more: 'App, curves and score matrix',
    commands: [
      ['today [team]', "today's matches, with scores"], ['tomorrow [team]', "tomorrow's schedule"], ['live', 'matches in play'],
      ['search <team>', "a team's latest finished matches"], ['pressure <match>', 'pressure of a finished match (page address or identifier)'],
      ['card <match> [file]', 'the match image, 1200 × 630'], ['info', 'what AXION measures'],
    ],
    flags: [['--competition=<name>', 'one competition only'], ['--limit=<n>', 'number of matches (default 25)'], ['--json', 'raw data'], ['--fr', 'en français'], ['--dark', 'dark card']],
    none: 'No match for this request.', today: "Today's matches", tomorrow: "Tomorrow's matches", live: 'Live', done: 'finished', paris: 'Paris time',
    found: (n) => `${n} match${n === 1 ? '' : 'es'}`, average: 'Average pressure', max: 'Peak pressure', clear: 'Minutes of clear domination', goals: 'Goals', reds: 'Red cards', none2: 'none',
    saved: (f, k) => `Card saved: ${f} (${k} KB)`, team: 'Name a team: axion-sport search arsenal', match: 'Give a match: its page address or identifier.', unknown: (c) => `Unknown command: ${c}`, page: 'Page', source: 'Source: AXION, axionsport.fr',
  },
};
const ALIASES = { aujourdhui: 'today', "aujourd'hui": 'today', today: 'today', demain: 'tomorrow', tomorrow: 'tomorrow', direct: 'live', live: 'live', chercher: 'search', search: 'search', pression: 'pressure', pressure: 'pressure', carte: 'card', card: 'card', infos: 'info', info: 'info', aide: 'help', help: 'help' };
const ENGLISH = new Set(['today', 'tomorrow', 'live', 'search', 'pressure', 'card', 'info', 'help']);

const width = (text) => [...text].length;
const pad = (text, size, right = false) => { const chars = [...text]; const cut = chars.length > size ? chars.slice(0, size - 1).join('') + '…' : text; const gap = ' '.repeat(Math.max(0, size - width(cut))); return right ? gap + cut : cut + gap; };

/** Exécute une commande. Rend le code de sortie. `out` et `axion` se remplacent dans les tests. */
export async function run(argv, { axion = new Axion(), out = (line) => console.log(line), color = process.stdout.isTTY && !process.env.NO_COLOR } = {}) {
  const paint = (code) => (text) => (color ? `\x1b[${code}m${text}\x1b[0m` : text);
  const bold = paint('1'), dim = paint('2'), blue = paint('38;2;43;127;255'), red = paint('38;2;240;70;85'), orange = paint('1;38;2;255;122;0'), green = paint('38;2;15;170;95');
  let values, positionals;
  try {
    ({ values, positionals } = parseArgs({ args: argv, allowPositionals: true, options: { json: { type: 'boolean' }, en: { type: 'boolean' }, fr: { type: 'boolean' }, sombre: { type: 'boolean' }, dark: { type: 'boolean' }, competition: { type: 'string' }, limite: { type: 'string' }, limit: { type: 'string' }, help: { type: 'boolean', short: 'h' } } }));
  } catch (error) { out(red(error.message)); return 2; }
  const [word = 'help', ...rest] = positionals;
  const command = values.help ? 'help' : ALIASES[word.toLowerCase()];
  const lang = values.en ? 'en' : values.fr ? 'fr' : ENGLISH.has(word.toLowerCase()) && word !== 'help' ? 'en' : 'fr';
  const t = T[lang];
  const limit = Math.max(1, Math.min(100, Number.parseInt(values.limite ?? values.limit ?? '25', 10) || 25));
  const logo = `${bold('AXI')}${orange('O')}${bold('N SPORT')}`;
  const print = (data) => { out(JSON.stringify(data, null, 2)); return 0; };

  if (!command || command === 'help') {
    if (!command) out(red(t.unknown(word)));
    out(`\n  ${logo}  ${dim(t.tag)}\n\n  ${bold(t.usage)}`);
    for (const [name, text] of t.commands) out(`    ${blue(pad(name, 26))}${text}`);
    out(`\n  ${bold(t.options)}`);
    for (const [name, text] of t.flags) out(`    ${pad(name, 26)}${dim(text)}`);
    out(`\n  ${dim(t.more)} : https://axionsport.fr\n`);
    return command ? 0 : 2;
  }

  try {
    if (command === 'today' || command === 'tomorrow' || command === 'live') {
      const data = await axion.matches({ day: command === 'tomorrow' ? 'tomorrow' : 'today', liveOnly: command === 'live', team: rest.join(' ') || undefined, competition: values.competition, limit });
      if (values.json) return print(data);
      out(`\n  ${logo}  ${bold(t[command])}  ${dim(`${data.day} · ${t.found(data.count)} · ${t.paris}`)}`);
      if (!data.matches.length) { out(`\n  ${t.none}\n`); return 0; }
      let league = '';
      for (const m of data.matches) {
        if (m.competition !== league) { league = m.competition; out(`\n  ${dim(league)}`); }
        const live = m.state === 'en cours';
        const left = live ? red(pad(m.minute != null ? `${m.minute}'` : t.live, 8)) : m.score ? dim(pad(t.done, 8)) : pad(m.kickoff_paris.slice(11), 8);
        out(`    ${left} ${pad(m.home, 26, true)}  ${m.score ? (live ? red : bold)(pad(m.score.replace('-', ' - '), 7)) : dim(pad('  -', 7))} ${pad(m.away, 26)}`.trimEnd());
      }
      out(`\n  ${dim(t.source)}\n`);
      return 0;
    }
    if (command === 'search') {
      if (!rest.length) { out(red(t.team)); return 2; }
      const data = await axion.search(rest.join(' '), { limit: Math.min(20, limit) });
      if (values.json) return print(data);
      if (!data.matches.length) { out(`\n  ${t.none}\n`); return 0; }
      out('');
      for (const m of data.matches) out(`  ${dim(m.date)}  ${bold(pad(m.score.replace('-', ' - '), 7))} ${pad(m.match, 44)} ${dim(m.competition)}\n              ${blue(m.slug)}`);
      out(`\n  ${dim(t.source)}\n`);
      return 0;
    }
    if (command === 'pressure') {
      if (!rest.length) { out(red(t.match)); return 2; }
      const data = await axion.pressure(rest[0]);
      if (values.json) return print(data);
      const { home, away } = data.pressure;
      const bar = (value) => '█'.repeat(Math.round(value / 4)) + '░'.repeat(25 - Math.round(value / 4));
      const size = Math.min(28, Math.max(width(home.team), width(away.team)));
      out(`\n  ${logo}  ${bold(data.match)}  ${bold(data.score.replace('-', ' - '))}  ${dim(`${data.competition} · ${data.date}`)}\n\n  ${bold(t.average)}`);
      out(`    ${pad(home.team, size)}  ${blue(bar(home.average_pressure))} ${home.average_pressure}\n    ${pad(away.team, size)}  ${red(bar(away.average_pressure))} ${away.average_pressure}`);
      out(`\n  ${pad(t.max, 30)}${blue(String(home.max_pressure))} / ${red(String(away.max_pressure))}\n  ${pad(t.clear, 30)}${blue(String(home.minutes_clearly_dominating))} / ${red(String(away.minutes_clearly_dominating))}`);
      const events = (list, name) => list.map((e) => `${e.minute}' ${(e.team === home.team ? blue : red)(name(e))}`).join(dim(' · ')) || t.none2;
      out(`  ${pad(t.goals, 30)}${events(data.goals, (g) => g.player || g.team)}\n  ${pad(t.reds, 30)}${events(data.red_cards, (c) => c.team)}`);
      out(`\n  ${t.page} : ${data.page}\n  ${dim(t.source)}\n`);
      return 0;
    }
    if (command === 'card') {
      if (!rest.length) { out(red(t.match)); return 2; }
      const slug = slugOf(rest[0]);
      const file = rest[1] ?? `axion-${slug}.jpg`;
      const url = axion.cardUrl('match', slug, { lang, format: file.endsWith('.svg') ? 'svg' : 'jpg', dark: values.sombre || values.dark });
      const response = await axion.fetch(url, { signal: AbortSignal.timeout(axion.timeout) });
      if (!response.ok) throw new AxionError(response.status === 404 ? t.none : `${response.status}`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      await writeFile(file, bytes);
      out(green(t.saved(file, Math.round(bytes.length / 1024))));
      return 0;
    }
    return print(await axion.info());
  } catch (error) {
    out(red(error instanceof AxionError ? error.message : String(error?.message ?? error)));
    return 1;
  }
}

const { pathToFileURL } = await import('node:url');
const { realpathSync } = await import('node:fs');
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) process.exitCode = await run(process.argv.slice(2));
