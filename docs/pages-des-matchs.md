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

<img src="../assets/screenshots/desktop/28-matchs-du-jour.jpg" alt="Matchs de foot aujourd'hui en direct : programme, matchs en cours et scores" width="900" />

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
<td width="68%" valign="top"><img src="../assets/screenshots/desktop/25-resume-de-match.jpg" alt="Résumé public d'un match : score, courbe de pression minute par minute, moyennes et minutes de domination" /></td>
<td width="32%" valign="top"><img src="../assets/screenshots/mobile/11-resume-de-match.jpg" alt="Le même résumé sur smartphone" /></td>
</tr>
</table>

`/match/<équipes>-<numéro>`, dès la fin du match :

- **La courbe de pression minute par minute** des deux équipes, avec les buts.
- **Pression moyenne**, **minutes de domination**, et le détail de la **1re** et de la **2e période**.
- **Le résumé du match en mots** : qui a mis le plus de pression, et si le score reflète le jeu.
- Un lien vers le guide pour apprendre à lire la courbe.

## Résultats du jour

<img src="../assets/screenshots/desktop/27-resultats-du-jour.jpg" alt="Résultats du jour : l'essentiel de la journée puis les scores par compétition" width="900" />

`/resultats/AAAA-MM-JJ` ([la journée d'hier](https://axionsport.fr/resultats)) : l'essentiel de la
journée (matchs et buts, équipe la plus pressante, domination la plus nette), puis tous les scores,
compétition par compétition, chacun relié à son résumé.

## Confrontations

<img src="../assets/screenshots/desktop/29-confrontations.jpg" alt="Historique des confrontations entre deux équipes" width="900" />

`/confrontation/<équipe>-vs-<équipe>` : la prochaine confrontation, la dernière, le bilan des
rencontres entre les deux équipes, et les questions fréquentes sur leur historique.

## Domination de la semaine

<img src="../assets/screenshots/desktop/26-domination-de-la-semaine.jpg" alt="Les matchs les plus dominés de la semaine, avec le podium et sa courbe" width="900" />

`/domination/AAAA-wNN` ([la dernière semaine](https://axionsport.fr/domination)) : chaque lundi, AXION
classe les matchs de la semaine écoulée où une équipe a le plus dominé le jeu, à partir de la
pression mesurée minute par minute. Le classement est figé : ses chiffres ne changent plus.

## Intégrer AXION

<img src="../assets/screenshots/desktop/30-integrer-axion.jpg" alt="La page Intégrer AXION : choix du match, thème, langue et code à copier" width="900" />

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
italien**, chacune avec ses adresses : par exemple [/en/today](https://axionsport.fr/en/today) ou
[/de/heute](https://axionsport.fr/de/heute).
