/**
 * AXION SPORT : client JavaScript du service public (lecture seule, sans compte ni clé, sans dépendance).
 * Fonctionne avec Node 18+, Deno, Bun et dans les navigateurs.
 *
 *   import { Axion } from './sdk/axion.mjs';
 *   const axion = new Axion();
 *   const { matches } = await axion.matches({ day: 'today', liveOnly: true });
 *
 * Merci de citer « Source : AXION, axionsport.fr » et de donner le lien de la page.
 */
export const SITE = 'https://axionsport.fr';
export const LANGUAGES = ['fr', 'en', 'es', 'pt', 'de', 'it'];
export const CARD_KINDS = ['match', 'avant', 'jour', 'equipe', 'competition', 'confrontation', 'domination', 'direct'];

export class AxionError extends Error {
  /** @param {string} message @param {number|undefined} [code] */
  constructor(message, code) { super(message); this.name = 'AxionError'; this.code = code; }
}

const SLUG = /^[a-z0-9-]{1,170}$/;

/** Accepte une adresse de page AXION ou l'identifiant seul, rend l'identifiant. */
export function slugOf(match) {
  const text = String(match ?? '').trim();
  const slug = /^https?:/i.test(text) ? (new URL(text).pathname.split('/').filter(Boolean).pop() ?? '') : text;
  if (!SLUG.test(slug)) throw new AxionError(`Identifiant de match invalide : ${text || '(vide)'}`);
  return slug;
}

export class Axion {
  /** @param {{ site?: string, timeout?: number, fetch?: typeof fetch }} [options] */
  constructor({ site = SITE, timeout = 15000, fetch: get = globalThis.fetch } = {}) {
    if (typeof get !== 'function') throw new AxionError('fetch est introuvable : Node 18 ou plus récent est nécessaire.');
    this.site = site.replace(/\/+$/, '');
    this.timeout = timeout;
    this.fetch = (...args) => get(...args);
    this.id = 0;
  }

  /** Appelle un outil du serveur MCP public et rend ses données. */
  async call(tool, args = {}) {
    let response;
    try {
      response = await this.fetch(`${this.site}/mcp`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
        body: JSON.stringify({ jsonrpc: '2.0', id: ++this.id, method: 'tools/call', params: { name: tool, arguments: args } }),
        signal: AbortSignal.timeout(this.timeout),
      });
    } catch (error) {
      throw new AxionError(error?.name === 'TimeoutError' ? "Le service n'a pas répondu à temps." : `Connexion impossible : ${error?.message ?? error}`);
    }
    if (!response.ok) throw new AxionError(response.status === 429 ? 'Trop de demandes : réessayez dans une minute.' : `Réponse ${response.status} du service.`, response.status);
    const { result, error } = await response.json();
    if (error) throw new AxionError(error.message ?? 'Demande refusée.', error.code);
    if (result?.isError) {
      const text = result.content?.[0]?.text ?? 'Demande refusée.';
      let message = text;
      try { message = JSON.parse(text).error ?? text; } catch { /* texte simple */ }
      throw new AxionError(message);
    }
    return result?.structuredContent ?? JSON.parse(result?.content?.[0]?.text ?? '{}');
  }

  /** Matchs du jour ou du lendemain (heure de Paris). */
  matches({ day = 'today', team, competition, liveOnly = false, limit = 40 } = {}) {
    return this.call('list_matches', { day, limit, live_only: liveOnly, ...(team ? { team } : {}), ...(competition ? { competition } : {}) });
  }

  /** Matchs terminés d'une équipe, du plus récent au plus ancien. */
  search(team, { limit = 10 } = {}) { return this.call('search_finished_matches', { team, limit }); }

  /** Résumé de pression d'un match terminé : adresse de la page ou identifiant. */
  async pressure(match) { return this.call('get_match_pressure', { match: slugOf(match) }); }

  /** Présentation du service, de ses pages et de ses offres. */
  info() { return this.call('get_site_info'); }

  /**
   * Adresse d'une carte à partager, 1200 × 630.
   * cardUrl('match', slug) · cardUrl('jour', 'aujourdhui') · cardUrl('direct') · cardUrl('equipe', 'marseille', { format: 'jpg' })
   */
  cardUrl(kind, page = kind === 'direct' ? 'maintenant' : '', { lang = 'fr', format = 'svg', dark = false, still = false } = {}) {
    if (!CARD_KINDS.includes(kind)) throw new AxionError(`Type de carte inconnu : ${kind}`);
    if (!LANGUAGES.includes(lang)) throw new AxionError(`Langue inconnue : ${lang}`);
    if (!['svg', 'jpg'].includes(format)) throw new AxionError(`Format inconnu : ${format}`);
    const query = [dark && 'theme=dark', still && 'fixe=1'].filter(Boolean).join('&');
    return `${this.site}/carte/${lang}/${kind}/${slugOf(page)}.${format}${query ? `?${query}` : ''}`;
  }

  /** Adresse du bandeau de pression en direct, à placer dans une iframe ou une source navigateur OBS. */
  widgetUrl({ match, team, theme, lang } = {}) {
    const query = new URLSearchParams();
    if (match) query.set('match', String(match)); else if (team) query.set('equipe', team);
    if (theme) query.set('theme', theme);
    if (lang) query.set('lang', lang);
    const text = query.toString();
    return `${this.site}/embed/${text ? `?${text}` : ''}`;
  }
}

export default Axion;
