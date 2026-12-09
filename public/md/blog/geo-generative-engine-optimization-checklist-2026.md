# GEO : checklist pour être cité par ChatGPT, Gemini et Perplexity

> Le GEO (Generative Engine Optimization) rend une page lisible et citable par les assistants génératifs : accès des robots autorisé, passages autonomes, entités nommées sans ambiguïté, sources vérifiables et dates de mise à jour.

## Les dix points à vérifier

robots.txt autorise les robots de recherche IA que vous souhaitez (OAI-SearchBot, PerplexityBot, Googlebot) et ne bloque pas le contenu public.
Les pages importantes renvoient un code 200 et un HTML lisible sans exécuter de JavaScript.
Un H1 unique décrit le sujet.
Chaque section répond à une question précise dans ses premières phrases.
Les entités (marque, outil, personne, lieu) sont nommées de la même façon partout.
Les affirmations chiffrées citent une source datée.
Auteur et date de mise à jour sont visibles.
Le schéma JSON-LD correspond au contenu affiché.
Le maillage interne relie la page à son cluster, voir le cocon sémantique.
Un fichier llms.txt et une version Markdown facilitent la lecture par les agents.

## Accès des robots : le point le plus souvent oublié

Un site peut être excellent et invisible pour les assistants parce qu'un pare-feu, un CDN ou une règle robots.txt bloque leurs robots. Contrôlez les journaux serveur et testez l'URL avec l'user-agent du robot concerné avant toute autre optimisation.


## Écrire des passages citables

Un passage citable tient seul : sujet nommé, affirmation précise, condition ou limite, source. Évitez les pronoms sans antécédent (« il », « cela ») en début de paragraphe : l'extrait sera lu hors contexte. Reprenez ensuite la logique de l'AEO.


## Suivre les citations

Définissez une liste fixe de vingt questions métier, interrogez les mêmes assistants chaque mois et consignez : page citée ou non, source concurrente, formulation. Les réponses varient d'une session à l'autre ; seule la tendance sur plusieurs relevés est exploitable.


## FAQ

### Le GEO garantit-il d'être cité ?

Non. Il augmente la lisibilité de la page pour les systèmes génératifs, sans promesse de citation.

### Faut-il autoriser tous les robots IA ?

C'est un choix éditorial. Distinguez les robots de recherche (qui peuvent vous citer) des robots d'entraînement.

### GEO et AEO, quelle différence ?

L'AEO vise la réponse directe, le GEO l'ensemble des réponses générées par IA. Les actions se recoupent largement.

