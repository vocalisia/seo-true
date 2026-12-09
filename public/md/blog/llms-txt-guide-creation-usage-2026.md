# llms.txt : comment le créer et à quoi il sert vraiment

> llms.txt est un fichier texte à la racine du site qui présente en Markdown les pages clés à destination des agents IA. C'est une aide de lecture, pas un facteur de classement : Google ne l'utilise pas pour la recherche.

## Structure du fichier

Un titre H1 avec le nom du site, un court paragraphe de description, puis des sections H2 contenant des listes de liens avec une phrase de résumé par lien. Placez-le à /llms.txt, servi en text/plain ou text/markdown.


## Que mettre dedans

Les pages qui définissent l'activité : méthode, outils, cas, à propos.
Les guides de référence à jour.
Un lien vers le sitemap et vers un éventuel llms-full.txt.
Évitez d'y lister des centaines d'URL : la sélection est la valeur du fichier.


## Version Markdown des pages

Proposer chaque page en Markdown propre (sans navigation ni scripts) réduit le bruit pour les agents. Sur ce site, la version Markdown d'une page est disponible sous /md/&lt;chemin&gt;.md.


## Limites à connaître

Aucun grand moteur ne s'est engagé à suivre ce fichier. Traitez-le comme une bonne pratique à faible coût, après les fondamentaux : checklist GEO.


## FAQ

### llms.txt améliore-t-il le référencement Google ?

Non, Google ne l'utilise pas pour classer les pages.

### Faut-il aussi un llms-full.txt ?

C'est optionnel : il regroupe le contenu ou le détail des pages pour les agents qui veulent tout lire d'un coup.

### À quelle fréquence le mettre à jour ?

À chaque publication ou suppression d'une page clé.

