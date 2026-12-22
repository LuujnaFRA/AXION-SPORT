# Les pages des matchs

[← Documentation](README.md)

Avant, pendant et après chaque match, AXION publie des pages en **accès libre**, sans compte. Elles
reprennent les vraies données du match : aucune statistique n'y est inventée. Quand une page n'a pas
assez de contenu réel, elle n'est pas proposée aux moteurs de recherche.

## Sommaire

- [Le parcours d'un match](#le-parcours-dun-match)
- [Matchs du jour](#matchs-du-jour)
- [Avant-match](#avant-match)
- [Résumé d'un match](#résumé-dun-match)
- [Résultats du jour](#résultats-du-jour)
- [Confrontations](#confrontations)
- [Domination de la semaine](#domination-de-la-semaine)
- [Intégrer AXION](#intégrer-axion)
- [Six langues](#six-langues)

## Le parcours d'un match

```mermaid
flowchart LR
    A["Avant-match<br/>forme et confrontations"] --> B["En direct<br/>courbe de pression"]
    B --> C["Résumé<br/>pression minute par minute"]
    C --> D["Résultats du jour"]
    C --> E["Domination de la semaine"]
```

## Matchs du jour

<img src="../assets/captures/pages/matchs-du-jour.webp" alt="Matchs de foot aujourd'hui : programme, matchs en cours et scores" width="100%" />

[/aujourdhui](https://axionsport.fr/aujourdhui) et [/demain](https://axionsport.fr/demain) : le
programme de la journée, les matchs en direct avec leur minute et les matchs du soir. Chaque match
mène à sa page.

## Avant-match

`/avant-match/<équipes>-<numéro>`

- L'heure du coup d'envoi et le moment où le direct commence sur AXION.
- **La forme des deux équipes** sur leurs derniers matchs.
- **Les confrontations récentes** entre les deux équipes.
- Ce que montrera AXION pendant le match, et les mots du match expliqués par le lexique.

## Résumé d'un match

<table>
<tr>
<td width="68%" valign="top"><img src="../assets/captures/pages/resume-de-match.webp" alt="Résumé public d'un match : score, courbe de pression minute par minute, moyennes et minutes de domination" /></td>
<td width="32%" valign="top"><img src="../assets/captures/mobile/resume-de-match.webp" alt="Le même résumé sur smartphone" /></td>
</tr>
</table>

`/match/<équipes>-<numéro>`, dès la fin du match :

- **La courbe de pression minute par minute** des deux équipes, avec les buts.
- **Pression moyenne**, **minutes de domination**, et le détail de la **1re** et de la **2e période**.
- **Le résumé du match en mots** : qui a mis le plus de pression, et si le score reflète le jeu.
- Un lien vers le guide pour apprendre à lire la courbe.

## Résultats du jour

<img src="../assets/captures/pages/resultats.webp" alt="Résultats du jour : l'essentiel de la journée puis les scores par compétition" width="100%" />

`/resultats/AAAA-MM-JJ` ([la journée d'hier](https://axionsport.fr/resultats)) : l'essentiel de la
journée (matchs et buts, équipe la plus pressante, domination la plus nette), puis tous les scores,
compétition par compétition, chacun relié à son résumé.

## Confrontations

<img src="../assets/captures/pages/confrontation.webp" alt="Historique des confrontations entre Barcelone et la Real Sociedad" width="100%" />

`/confrontation/<équipe>-vs-<équipe>` : la prochaine confrontation, la dernière, le bilan des
rencontres entre les deux équipes, et les questions fréquentes sur leur historique.

## Domination de la semaine

<img src="../assets/captures/pages/domination.webp" alt="Les matchs les plus dominés de la semaine, avec le podium et sa courbe" width="100%" />

`/domination/AAAA-wNN` ([la dernière semaine](https://axionsport.fr/domination)) : chaque lundi, AXION
classe les matchs de la semaine écoulée où une équipe a le plus dominé le jeu, à partir de la
pression mesurée minute par minute. Le classement est figé : ses chiffres ne changent plus.

## Intégrer AXION

<img src="../assets/captures/pages/integrer.webp" alt="La page Intégrer AXION : choix du match, thème, langue et code à copier" width="100%" />

[/integrer](https://axionsport.fr/integrer/) : un bandeau **gratuit** qui montre quelle équipe pousse,
minute par minute, à poser sur un site ou une scène de stream (source navigateur).

| Réglage | Choix |
|---|---|
| Match | Automatique (le match le plus intense du moment), une équipe, ou un match précis |
| Thème | Sombre, clair ou transparent |
| Langue | Français ou anglais |

Le code à copier est un simple `iframe`. Le bandeau se met à jour tout seul.

## Six langues

Les pages des matchs sont publiées en **français, anglais, espagnol, portugais, allemand et
italien**, chacune avec ses adresses :

| Langue | Matchs du jour | Résultats | Domination |
|---|---|---|---|
| Français | [/aujourdhui](https://axionsport.fr/aujourdhui) | [/resultats](https://axionsport.fr/resultats) | [/domination](https://axionsport.fr/domination) |
| Anglais | [/en/today](https://axionsport.fr/en/today) | [/en/results](https://axionsport.fr/en/results) | [/en/dominance](https://axionsport.fr/en/dominance) |
| Espagnol | [/es/hoy](https://axionsport.fr/es/hoy) | [/es/resultados](https://axionsport.fr/es/resultados) | [/es/dominio](https://axionsport.fr/es/dominio) |
| Portugais | [/pt/hoje](https://axionsport.fr/pt/hoje) | [/pt/resultados](https://axionsport.fr/pt/resultados) | [/pt/dominio](https://axionsport.fr/pt/dominio) |
| Allemand | [/de/heute](https://axionsport.fr/de/heute) | [/de/ergebnisse](https://axionsport.fr/de/ergebnisse) | [/de/dominanz](https://axionsport.fr/de/dominanz) |
| Italien | [/it/oggi](https://axionsport.fr/it/oggi) | [/it/risultati](https://axionsport.fr/it/risultati) | [/it/dominio](https://axionsport.fr/it/dominio) |
