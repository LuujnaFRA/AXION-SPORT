# Contribuer

*English summary below.*

Merci de votre intérêt pour AXION SPORT. Ce dépôt réunit la documentation publique, la commande, le client JavaScript
et les exemples. Le code de l'application n'y est pas : il est propriétaire.

## Ce qui aide

| Vous avez… | Faites ceci |
|---|---|
| trouvé une erreur dans une page ou une traduction | ouvrez une issue [Documentation](https://github.com/LuujnaFRA/AXION-SPORT/issues/new/choose), ou proposez la correction |
| trouvé un défaut dans la commande ou un exemple | ouvrez une issue « Commande et exemples », avec la commande lancée et le résultat |
| une idée pour l'application | ouvrez une issue « Suggestion » |
| un problème de compte ou d'abonnement | écrivez au [support](https://axionsport.fr/contact), jamais dans une issue publique |
| trouvé une faille de sécurité | suivez [SECURITY.md](SECURITY.md), en privé |

## Proposer une modification

```bash
git clone https://github.com/LuujnaFRA/AXION-SPORT.git
cd AXION-SPORT
npm test                # hors ligne, moins d'une seconde
npm run test:direct     # quelques requêtes au vrai service
```

- Une demande par sujet, courte et expliquée.
- La commande et le client restent **sans dépendance**, compatibles avec Node 18.
- Une page traduite se met à jour dans les six langues : `README.md` et `docs/readme/`.
- Aucun chiffre sans source, aucune promesse de résultat, aucun vocabulaire de jeu d'argent.
- Aucune donnée personnelle, aucune clé, aucune capture d'un compte réel.

En proposant une modification, vous acceptez qu'elle soit publiée dans ce dépôt sous sa [licence](LICENSE).

## English

This repository holds the public documentation, the command, the JavaScript client and the examples; the app's source code
is proprietary. Issues and pull requests are welcome in English or French. Run `npm test` before opening a pull request,
keep the tools dependency-free, and never include personal data or keys. Security issues go through
[SECURITY.md](SECURITY.md), account questions through [support](https://axionsport.fr/contact).
