# FAQPage en JSON-LD : bien baliser sa FAQ en 2026

> Le balisage FAQPage décrit en JSON-LD les questions et réponses déjà visibles sur la page. Il doit reproduire exactement le texte affiché. Google limite l'affichage de ces résultats enrichis, mais le balisage reste lisible par d'autres systèmes.

## Règles de base

Chaque question et chaque réponse du JSON-LD existe telle quelle dans le HTML visible.
Une seule FAQ par page, sur le sujet de la page.
Aucune publicité ni appel commercial déguisé en réponse.

## Exemple minimal

{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Qu'est-ce que l'AEO ?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Structurer une page pour fournir une réponse courte et citable."
    }
  }]
}
## Ce que le balisage ne fait pas

Il n'améliore pas à lui seul le classement et n'assure pas une mise en avant. Google a réduit l'affichage des résultats enrichis FAQ ; la valeur principale est la clarté de la structure. Associez-le au schéma Article et Organization décrits dans cet article.


## Contrôle avant publication

Validez le JSON, comparez les textes avec la page rendue, puis testez l'URL avec l'outil de test des résultats enrichis. Relancez ce contrôle à chaque modification de la FAQ. Voir aussi l'approche AEO.


## FAQ

### Le FAQPage donne-t-il des étoiles ou un encart dans Google ?

Plus en général : l'affichage est très restreint. Ne le comptez pas comme levier de clics.

### Puis-je mettre du HTML dans les réponses ?

Oui, un HTML limité (liens, listes, gras) est accepté dans le champ text.

### Faut-il baliser une FAQ générée automatiquement ?

Seulement si elle est relue et utile au lecteur.

