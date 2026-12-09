import type { Article } from "./articles"

// AEO / GEO / schema cluster, 2026-12-09. No pricing (portfolio rule).
export const aeoGeoArticles20261209: Article[] = [
  {
    "id": 930001,
    "title": "AEO : optimiser un site pour les moteurs de réponses en 2026",
    "seoTitle": "AEO : optimiser un site pour les moteurs de réponses en 2026",
    "slug": "aeo-answer-engine-optimization-guide-2026",
    "category": "SEO",
    "status": "published",
    "lang": "fr",
    "keywords": "AEO, SEO IA",
    "meta": "L'AEO prépare chaque page à fournir une réponse courte, vérifiable et citable. Méthode en cinq étapes, erreurs fréquentes et FAQ.",
    "image": "/images/generated/seo-true-ai-analytics.png",
    "imageAlt": "Visuel éditorial SEO-True : AEO : optimiser un site pour les moteurs de réponses en 2026",
    "body": "> **Réponse courte :** L'AEO (Answer Engine Optimization) consiste à structurer une page pour qu'un moteur de réponses puisse en extraire une réponse exacte : une question claire, une réponse de deux à quatre phrases placée juste dessous, puis les détails qui la prouvent.\n\n## Ce que l'AEO change par rapport au SEO classique\n\nLe SEO classique vise une position dans une liste de résultats. L'AEO vise une place dans la réponse elle-même : extrait mis en avant, encart généré par l'IA, assistant conversationnel. Les deux se complètent : une page non explorée ou non indexée ne sera jamais citée. Les fondamentaux (crawl, indexation, contenu utile) restent donc le socle, voir l'[audit SEO IA technique](/blog/audit-seo-ia-technique-2026/).\n\n## Méthode en cinq étapes\n\n1. **Lister les vraies questions** : Search Console (requêtes en forme de question), questions entendues en rendez-vous, forums du secteur.\n2. **Une question = un titre H2 ou H3**, formulé comme l'utilisateur la poserait.\n3. **Réponse directe sous le titre** : deux à quatre phrases autonomes, sans renvoi du type « voir plus bas ».\n4. **Preuve juste après** : exemple, étape, source officielle, donnée datée.\n5. **FAQ visible** en bas de page, avec le balisage [FAQPage](/blog/faq-schema-json-ld-reponses-ia-2026/) identique au texte affiché.\n\n## Erreurs fréquentes\n\n- Une introduction de 300 mots avant la première réponse.\n- Des réponses qui dépendent du contexte de la page pour être comprises.\n- Un balisage de schéma qui promet ce que le texte ne contient pas.\n- Aucune date de mise à jour ni auteur identifiable.\n\n## Mesurer sans inventer de chiffres\n\nAucun outil ne garantit une citation. Suivez dans Search Console les impressions et clics des requêtes-questions, puis testez à intervalle régulier les mêmes questions dans quelques assistants et notez si votre page est citée. Gardez l'historique : la comparaison dans le temps compte plus qu'une capture isolée.\n\n## Sources\n\n- [Google Search Central : fonctionnalités IA et votre site](https://developers.google.com/search/docs/appearance/ai-features)\n- [Google Search Central : contenu utile et fiable](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)\n\n## À lire aussi\n\n- [GEO : checklist pour être cité par ChatGPT, Gemini et Perplexity](/blog/geo-generative-engine-optimization-checklist-2026)\n- [FAQPage en JSON-LD : bien baliser sa FAQ en 2026](/blog/faq-schema-json-ld-reponses-ia-2026)",
    "date": "2026-12-09",
    "updatedDate": "2026-12-09",
    "views": 0,
    "noindex": false,
    "faq": [
      {
        "question": "L'AEO remplace-t-il le SEO ?",
        "answer": "Non. L'AEO est une couche de structuration au-dessus du SEO : sans page indexée, il n'y a rien à citer."
      },
      {
        "question": "Quelle longueur pour une réponse citable ?",
        "answer": "Deux à quatre phrases, compréhensibles seules. Le détail vient ensuite."
      },
      {
        "question": "Faut-il réécrire tout le site ?",
        "answer": "Non. Commencez par les dix pages qui reçoivent déjà des impressions sur des questions."
      }
    ]
  },
  {
    "id": 930002,
    "title": "GEO : checklist pour être cité par ChatGPT, Gemini et Perplexity",
    "seoTitle": "GEO : checklist pour être cité par ChatGPT, Gemini et Perplexity",
    "slug": "geo-generative-engine-optimization-checklist-2026",
    "category": "SEO",
    "status": "published",
    "lang": "fr",
    "keywords": "GEO, SEO IA",
    "meta": "Checklist GEO en dix points : accès des robots IA, passages citables, entités, sources, schéma et suivi des citations.",
    "image": "/images/generated/seo-true-ai-analytics.png",
    "imageAlt": "Visuel éditorial SEO-True : GEO : checklist pour être cité par ChatGPT, Gemini et Perplexity",
    "body": "> **Réponse courte :** Le GEO (Generative Engine Optimization) rend une page lisible et citable par les assistants génératifs : accès des robots autorisé, passages autonomes, entités nommées sans ambiguïté, sources vérifiables et dates de mise à jour.\n\n## Les dix points à vérifier\n\n1. robots.txt autorise les robots de recherche IA que vous souhaitez (OAI-SearchBot, PerplexityBot, Googlebot) et ne bloque pas le contenu public.\n2. Les pages importantes renvoient un code 200 et un HTML lisible sans exécuter de JavaScript.\n3. Un H1 unique décrit le sujet.\n4. Chaque section répond à une question précise dans ses premières phrases.\n5. Les entités (marque, outil, personne, lieu) sont nommées de la même façon partout.\n6. Les affirmations chiffrées citent une source datée.\n7. Auteur et date de mise à jour sont visibles.\n8. Le schéma JSON-LD correspond au contenu affiché.\n9. Le maillage interne relie la page à son cluster, voir le [cocon sémantique](/blog/cocon-semantique-seo-ia-2026/).\n10. Un fichier [llms.txt](/blog/llms-txt-guide-creation-usage-2026/) et une version Markdown facilitent la lecture par les agents.\n\n## Accès des robots : le point le plus souvent oublié\n\nUn site peut être excellent et invisible pour les assistants parce qu'un pare-feu, un CDN ou une règle robots.txt bloque leurs robots. Contrôlez les journaux serveur et testez l'URL avec l'user-agent du robot concerné avant toute autre optimisation.\n\n## Écrire des passages citables\n\nUn passage citable tient seul : sujet nommé, affirmation précise, condition ou limite, source. Évitez les pronoms sans antécédent (« il », « cela ») en début de paragraphe : l'extrait sera lu hors contexte. Reprenez ensuite la logique de l'[AEO](/blog/aeo-answer-engine-optimization-guide-2026/).\n\n## Suivre les citations\n\nDéfinissez une liste fixe de vingt questions métier, interrogez les mêmes assistants chaque mois et consignez : page citée ou non, source concurrente, formulation. Les réponses varient d'une session à l'autre ; seule la tendance sur plusieurs relevés est exploitable.\n\n## Sources\n\n- [OpenAI : documentation des robots](https://platform.openai.com/docs/bots)\n- [Google Search Central : fonctionnalités IA](https://developers.google.com/search/docs/appearance/ai-features)\n\n## À lire aussi\n\n- [AEO : optimiser un site pour les moteurs de réponses en 2026](/blog/aeo-answer-engine-optimization-guide-2026)\n- [llms.txt : comment le créer et à quoi il sert vraiment](/blog/llms-txt-guide-creation-usage-2026)",
    "date": "2026-12-09",
    "updatedDate": "2026-12-09",
    "views": 0,
    "noindex": false,
    "faq": [
      {
        "question": "Le GEO garantit-il d'être cité ?",
        "answer": "Non. Il augmente la lisibilité de la page pour les systèmes génératifs, sans promesse de citation."
      },
      {
        "question": "Faut-il autoriser tous les robots IA ?",
        "answer": "C'est un choix éditorial. Distinguez les robots de recherche (qui peuvent vous citer) des robots d'entraînement."
      },
      {
        "question": "GEO et AEO, quelle différence ?",
        "answer": "L'AEO vise la réponse directe, le GEO l'ensemble des réponses générées par IA. Les actions se recoupent largement."
      }
    ]
  },
  {
    "id": 930003,
    "title": "llms.txt : comment le créer et à quoi il sert vraiment",
    "seoTitle": "llms.txt : comment le créer et à quoi il sert vraiment",
    "slug": "llms-txt-guide-creation-usage-2026",
    "category": "SEO",
    "status": "published",
    "lang": "fr",
    "keywords": "GEO, SEO IA",
    "meta": "Format du fichier llms.txt, contenu recommandé, miroir Markdown, limites : Google ne l'utilise pas pour son classement.",
    "image": "/images/generated/seo-true-ai-analytics.png",
    "imageAlt": "Visuel éditorial SEO-True : llms.txt : comment le créer et à quoi il sert vraiment",
    "body": "> **Réponse courte :** llms.txt est un fichier texte à la racine du site qui présente en Markdown les pages clés à destination des agents IA. C'est une aide de lecture, pas un facteur de classement : Google ne l'utilise pas pour la recherche.\n\n## Structure du fichier\n\nUn titre H1 avec le nom du site, un court paragraphe de description, puis des sections H2 contenant des listes de liens avec une phrase de résumé par lien. Placez-le à `/llms.txt`, servi en `text/plain` ou `text/markdown`.\n\n## Que mettre dedans\n\n- Les pages qui définissent l'activité : méthode, outils, cas, à propos.\n- Les guides de référence à jour.\n- Un lien vers le sitemap et vers un éventuel `llms-full.txt`.\nÉvitez d'y lister des centaines d'URL : la sélection est la valeur du fichier.\n\n## Version Markdown des pages\n\nProposer chaque page en Markdown propre (sans navigation ni scripts) réduit le bruit pour les agents. Sur ce site, la version Markdown d'une page est disponible sous `/md/<chemin>.md`.\n\n## Limites à connaître\n\nAucun grand moteur ne s'est engagé à suivre ce fichier. Traitez-le comme une bonne pratique à faible coût, après les fondamentaux : [checklist GEO](/blog/geo-generative-engine-optimization-checklist-2026/).\n\n## Sources\n\n- [Proposition de format llms.txt](https://llmstxt.org/)\n- [Google Search Central : robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)\n\n## À lire aussi\n\n- [GEO : checklist pour être cité par ChatGPT, Gemini et Perplexity](/blog/geo-generative-engine-optimization-checklist-2026)\n- [AEO : optimiser un site pour les moteurs de réponses en 2026](/blog/aeo-answer-engine-optimization-guide-2026)",
    "date": "2026-12-09",
    "updatedDate": "2026-12-09",
    "views": 0,
    "noindex": false,
    "faq": [
      {
        "question": "llms.txt améliore-t-il le référencement Google ?",
        "answer": "Non, Google ne l'utilise pas pour classer les pages."
      },
      {
        "question": "Faut-il aussi un llms-full.txt ?",
        "answer": "C'est optionnel : il regroupe le contenu ou le détail des pages pour les agents qui veulent tout lire d'un coup."
      },
      {
        "question": "À quelle fréquence le mettre à jour ?",
        "answer": "À chaque publication ou suppression d'une page clé."
      }
    ]
  },
  {
    "id": 930004,
    "title": "FAQPage en JSON-LD : bien baliser sa FAQ en 2026",
    "seoTitle": "FAQPage en JSON-LD : bien baliser sa FAQ en 2026",
    "slug": "faq-schema-json-ld-reponses-ia-2026",
    "category": "SEO",
    "status": "published",
    "lang": "fr",
    "keywords": "Schema, SEO IA",
    "meta": "Quand et comment utiliser le balisage FAQPage : correspondance exacte avec le texte visible, exemple JSON-LD, limites d'affichage dans Google.",
    "image": "/images/generated/seo-true-ai-analytics.png",
    "imageAlt": "Visuel éditorial SEO-True : FAQPage en JSON-LD : bien baliser sa FAQ en 2026",
    "body": "> **Réponse courte :** Le balisage FAQPage décrit en JSON-LD les questions et réponses déjà visibles sur la page. Il doit reproduire exactement le texte affiché. Google limite l'affichage de ces résultats enrichis, mais le balisage reste lisible par d'autres systèmes.\n\n## Règles de base\n\n- Chaque question et chaque réponse du JSON-LD existe telle quelle dans le HTML visible.\n- Une seule FAQ par page, sur le sujet de la page.\n- Aucune publicité ni appel commercial déguisé en réponse.\n\n## Exemple minimal\n\n```json\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [{\n    \"@type\": \"Question\",\n    \"name\": \"Qu'est-ce que l'AEO ?\",\n    \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Structurer une page pour fournir une réponse courte et citable.\"\n    }\n  }]\n}\n```\n\n## Ce que le balisage ne fait pas\n\nIl n'améliore pas à lui seul le classement et n'assure pas une mise en avant. Google a réduit l'affichage des résultats enrichis FAQ ; la valeur principale est la clarté de la structure. Associez-le au schéma Article et Organization décrits dans [cet article](/blog/schema-article-organization-seo-ia/).\n\n## Contrôle avant publication\n\nValidez le JSON, comparez les textes avec la page rendue, puis testez l'URL avec l'outil de test des résultats enrichis. Relancez ce contrôle à chaque modification de la FAQ. Voir aussi l'[approche AEO](/blog/aeo-answer-engine-optimization-guide-2026/).\n\n## Sources\n\n- [Google Search Central : FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage)\n- [schema.org : FAQPage](https://schema.org/FAQPage)\n\n## À lire aussi\n\n- [AEO : optimiser un site pour les moteurs de réponses en 2026](/blog/aeo-answer-engine-optimization-guide-2026)\n- [Schéma Article et Organization pour le SEO IA](/blog/schema-article-organization-seo-ia)",
    "date": "2026-12-09",
    "updatedDate": "2026-12-09",
    "views": 0,
    "noindex": false,
    "faq": [
      {
        "question": "Le FAQPage donne-t-il des étoiles ou un encart dans Google ?",
        "answer": "Plus en général : l'affichage est très restreint. Ne le comptez pas comme levier de clics."
      },
      {
        "question": "Puis-je mettre du HTML dans les réponses ?",
        "answer": "Oui, un HTML limité (liens, listes, gras) est accepté dans le champ text."
      },
      {
        "question": "Faut-il baliser une FAQ générée automatiquement ?",
        "answer": "Seulement si elle est relue et utile au lecteur."
      }
    ]
  }
]
