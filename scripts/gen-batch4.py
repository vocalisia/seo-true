#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Batch 4 — 5 piliers FR + 5 translations EN (IDs 258-267)
Topics: Référencement Local, Core Web Vitals, Données Structurées, SEO Mobile, E-E-A-T
"""

import json
import os

P16 = """# Référencement Local : Guide Complet SEO Local 2026

> **TL;DR :** Le référencement local (ou SEO local) consiste à optimiser votre visibilité sur les recherches géolocalisées — "plombier Paris", "restaurant Lyon", "avocat près de moi". Les leviers principaux : Google Business Profile optimisé, NAP consistant, avis clients, citations locales et contenu géociblé. Ce guide couvre chaque levier avec les actions concrètes à mettre en œuvre.

## Qu'est-ce que le référencement local ?

Le référencement local est la discipline SEO qui cible les requêtes à intention géographique. Ces requêtes déclenchent le **Local Pack** — le bloc de 3 résultats avec carte qui apparaît en haut des SERP.

Le Local Pack capte **44 % des clics** sur les requêtes locales. Être dans ce pack = multiplier par 3 à 5 votre trafic qualifié.

Les 3 facteurs de ranking local selon Google :

1. **Pertinence** — votre fiche correspond-elle à la requête ?
2. **Distance** — quelle est la proximité avec l'utilisateur ?
3. **Notoriété** — êtes-vous reconnu en ligne (avis, liens, citations) ?

Ressource complémentaire : [Référencement Naturel guide complet](/blog/referencement-naturel-guide-complet-2026-seo-debutant-a-expert)

## Google Business Profile : la base du SEO local

### Créer et vérifier votre fiche

1. Rendez-vous sur [business.google.com](https://business.google.com)
2. Créez ou revendiquez votre établissement
3. Vérifiez par carte postale, téléphone ou vidéo
4. Complétez **100 %** des informations

### Les champs critiques à optimiser

**Nom d'entreprise** : utilisez votre vrai nom (sans keyword stuffing — Google pénalise).

**Catégorie principale** : choisissez la plus précise possible. "Pizzeria" > "Restaurant". Ajoutez 2-3 catégories secondaires.

**Description** (750 caractères max) : intégrez naturellement vos mots-clés principaux et votre zone de chalandise.

**Horaires** : maintenez-les à jour — les horaires incorrects coûtent des avis négatifs.

**Photos** :
- Photo de couverture : 1080×608 px
- Logo : 250×250 px
- Photos intérieures, équipe, produits : minimum 10 photos
- Fréquence : 1 nouvelle photo/semaine au minimum

**Google Posts** : publiez chaque semaine (offre, événement, actualité). Durée de vie d'un post : 7 jours.

## NAP : Name, Address, Phone Number

La cohérence du NAP est fondamentale. Votre nom, adresse et téléphone doivent être **identiques** partout :

- Google Business Profile
- Votre site web (footer + page contact)
- Pages des annuaires (Pages Jaunes, Yelp, Tripadvisor, etc.)
- Réseaux sociaux
- Presse locale

**Erreur à éviter** : "15 rue de la Paix" vs "15, rue de la Paix" vs "15 r. de la Paix" — Google interprète ces variations comme des entités distinctes.

### Audit NAP avec des outils

- **Moz Local** : scan des incohérences dans 50+ annuaires
- **BrightLocal** : outil de référence pour les agences SEO locales
- **Whitespark** : spécialisé citations locales

## Les citations locales : construire votre autorité

Une citation est toute mention de votre NAP en ligne, même sans lien.

### Annuaires prioritaires France

| Annuaire | DA | Priorité |
|---|---|---|
| Pages Jaunes (pagesjaunes.fr) | 82 | Obligatoire |
| Yelp.fr | 94 | Obligatoire |
| Tripadvisor (si tourisme/resto) | 93 | Obligatoire |
| Foursquare | 91 | Haute |
| Kompass | 74 | Haute |
| Europages | 68 | Haute |
| Societe.com | 70 | Haute |
| Cylex.fr | 60 | Moyenne |
| Hoodspot | 45 | Moyenne |

**Tactique avancée** : identifiez les annuaires où vos concurrents sont présents mais pas vous. Utilisez BrightLocal > Citation Tracker.

## Avis clients : le signal de confiance n°1

Les avis Google influencent directement le ranking dans le Local Pack.

### Volume et vélocité

- Minimum 10 avis pour apparaître dans le Local Pack
- 50+ avis pour être compétitif sur des marchés disputés
- **Vélocité** : 3-5 nouveaux avis/mois > 50 avis d'un coup puis rien

### Stratégie pour obtenir des avis

1. **Demandez systématiquement** après chaque prestation réussie
2. **Simplifiez le processus** : créez un lien court vers votre formulaire d'avis
3. **Email de suivi** : 48h après la prestation, envoyez un email personnalisé
4. **QR code** sur vos reçus, cartes de visite, vitrine

### Répondre aux avis : obligatoire

- Répondez à **100 % des avis** (positifs et négatifs)
- Délai : sous 48h maximum
- Avis négatif : ne jamais attaquer, reconnaître le problème, proposer une solution en privé

Google valorise les établissements qui s'engagent avec leurs clients.

## Optimisation on-page pour le SEO local

### La page d'accueil

Incluez :
- NAP dans le footer (et de préférence dans le header)
- Ville/région dans le title et la meta description
- Schema.org LocalBusiness (voir section suivante)
- Une section "Zones desservies" si vous intervenez dans plusieurs villes

### Pages de localisation (Location Pages)

Si vous avez plusieurs agences ou intervenez dans plusieurs villes, créez une page dédiée par ville :

- URL : `/[ville]` ou `/services/[ville]`
- Title : "[Service] à [Ville] — [Nom Entreprise]"
- Contenu unique par page (≥ 500 mots, pas de copier-coller entre villes)
- Intégrez Google Maps
- Témoignages clients locaux

**Erreur courante** : créer des dizaines de pages "fantômes" avec le même contenu en changeant juste le nom de la ville. Google pénalise.

### Schema.org LocalBusiness

Implémentez le balisage structuré sur votre page d'accueil et pages locales :

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Votre Entreprise",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "15 rue de la Paix",
    "addressLocality": "Paris",
    "postalCode": "75001",
    "addressCountry": "FR"
  },
  "telephone": "+33-1-23-45-67-89",
  "openingHours": "Mo-Fr 09:00-18:00",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 48.8566,
    "longitude": 2.3522
  }
}
```

Ressource liée : [Données Structurées Schema Markup SEO 2026](/blog/donnees-structurees-guide-schema-markup-seo-2026)

## Contenu local : cibler les requêtes de longue traîne

### Stratégie de contenu géociblé

Créez des articles et pages autour de :
- "[Service] à [Ville]" — ex: "plombier urgence Paris 15"
- "[Problème] + [Ville]" — ex: "fuite d'eau que faire Paris"
- "Meilleur [service] [Ville]" — ex: "meilleure pizzeria Lyon 2026"
- Événements locaux liés à votre activité

### Contenu hyperlocal

- Références aux quartiers, rues, monuments locaux
- Partenariats avec d'autres entreprises locales (cross-linking)
- Presse locale : communiqués, interviews
- Sponsoring d'événements locaux

## Mesurer son SEO local

### KPIs à suivre

| Métrique | Outil | Fréquence |
|---|---|---|
| Position Local Pack | BrightLocal | Hebdo |
| Vues fiche GBP | Google Business Insights | Mensuel |
| Appels depuis GBP | Google Business Insights | Mensuel |
| Itinéraires demandés | Google Business Insights | Mensuel |
| Avis (volume + note) | GBP / BrightLocal | Mensuel |
| Trafic organique local | GA4 | Mensuel |

### Google Search Console pour le SEO local

Filtrez par pays et analysez les requêtes contenant des noms de villes. Identifiez les pages qui se positionnent sur des requêtes locales mais ne sont pas dans le Local Pack.

Ressource : [Google Analytics 4 guide complet](/blog/google-analytics-4-guide-complet-2026-configuration-rapports-kpis)

## Cas concrets : résultats SEO local

**Plombier Île-de-France** : passage de la page 3 au Local Pack en 4 mois → +180 % d'appels entrants. Actions : 47 nouvelles citations, 23 avis Google, 3 pages de localisation.

**Restaurant Lyon** : 4e position Local Pack → 1re position en 2 mois. Actions : optimisation GBP (photos +40, Google Posts hebdo), réponse à 100 % des avis.

**Cabinet dentaire Bordeaux** : 0 présence locale → Local Pack top 3 en 6 mois. Actions : création GBP + 60 citations + contenu local (7 articles de blog géociblés).

## Checklist SEO local 2026

- [ ] Google Business Profile vérifié et complété à 100 %
- [ ] NAP consistant sur tous les annuaires et le site
- [ ] Minimum 20 avis Google (objectif : 50+)
- [ ] Schema.org LocalBusiness implémenté
- [ ] Pages de localisation créées si multi-sites
- [ ] Footer avec NAP complet
- [ ] Présent sur les 5 annuaires prioritaires
- [ ] Google Posts actifs (1/semaine minimum)
- [ ] BrightLocal ou équivalent configuré pour le tracking

## FAQ Référencement Local

**Combien de temps pour apparaître dans le Local Pack ?**
En moyenne 2 à 6 mois selon la concurrence. Sur des marchés peu disputés (villes moyennes, niches spécifiques), des résultats sont visibles dès 4-8 semaines.

**Peut-on faire du SEO local sans boutique physique ?**
Oui, avec un profil Google "Zone de service" (sans adresse publique). Vous indiquez les zones desservies. Moins efficace qu'une adresse physique mais fonctionnel.

**Les avis négatifs détruisent-ils le SEO local ?**
Non, à condition de répondre professionnellement. Une note globale de 4,2 avec des réponses soignées est meilleure qu'une note 5,0 sans aucune réponse.

**Le référencement local fonctionne-t-il sans site web ?**
Partiellement. Un profil GBP seul peut apparaître dans le Local Pack, mais un site web multiplie votre surface de ciblage (longue traîne, pages locales, blog).
"""

P17 = """# Core Web Vitals : Guide Complet pour Améliorer l'Expérience Utilisateur 2026

> **TL;DR :** Les Core Web Vitals sont 3 métriques Google mesurant l'expérience utilisateur réelle : LCP (chargement), INP (interactivité) et CLS (stabilité visuelle). Depuis le Page Experience Update 2021, ils sont facteurs de ranking. Ce guide explique comment mesurer, diagnostiquer et corriger chaque métrique pour passer au vert.

## Qu'est-ce que les Core Web Vitals ?

Les Core Web Vitals (CWV) sont un sous-ensemble des métriques Web Vitals défini par Google en 2020 et mis à jour en 2024. Ils mesurent l'expérience utilisateur **réelle** (données de terrain via le CrUX dataset) et non juste les performances de laboratoire.

Les 3 métriques Core Web Vitals actuelles :

| Métrique | Ce qu'elle mesure | Seuil vert | Seuil rouge |
|---|---|---|---|
| **LCP** — Largest Contentful Paint | Vitesse de chargement du contenu principal | ≤ 2,5 s | > 4 s |
| **INP** — Interaction to Next Paint | Réactivité aux interactions utilisateur | ≤ 200 ms | > 500 ms |
| **CLS** — Cumulative Layout Shift | Stabilité visuelle (sauts de mise en page) | ≤ 0,1 | > 0,25 |

**Changement 2024** : le FID (First Input Delay) a été remplacé par l'INP en mars 2024. L'INP mesure toutes les interactions (pas seulement la première).

Ressource liée : [SEO Technique guide](/blog/audit-seo-technique-40-verifications-essentielles-2026)

## LCP — Largest Contentful Paint

### Ce que Google mesure

Le LCP est le temps nécessaire pour afficher l'élément le plus grand visible dans le viewport :
- Image hero
- Image dans un carousel
- Bloc de texte principal (H1 + paragraphes)
- Vidéo (image de poster)

### Comment diagnostiquer le LCP

```bash
# PageSpeed Insights (données terrain + labo)
https://pagespeed.web.dev/

# Chrome DevTools > Performance > Web Vitals
# Lighthouse (CLI) :
npx lighthouse https://votre-site.com --only-categories=performance
```

### Causes fréquentes de LCP lent

1. **Image non optimisée** : format ancien (JPEG/PNG) sans WebP/AVIF, pas de compression
2. **Pas de preload** : le navigateur découvre l'image hero trop tard
3. **Render-blocking resources** : CSS/JS bloquant l'affichage
4. **TTFB lent** : serveur qui met trop longtemps à répondre
5. **Pas de CDN** : ressources servies depuis un seul datacenter géographique

### Corrections LCP

**Optimiser les images hero**

```html
<!-- Preload de l'image LCP -->
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">

<!-- Format WebP avec fallback -->
<picture>
  <source srcset="/hero.webp" type="image/webp">
  <img src="/hero.jpg" alt="Description" width="1200" height="630" loading="eager">
</picture>
```

**Améliorer le TTFB**

- Activez le cache HTTP (Cache-Control: max-age=31536000)
- Utilisez un CDN (Cloudflare, Fastly, BunnyCDN)
- Passez à un hébergement plus performant

**Éliminer les render-blocking resources**

```html
<!-- CSS critique inline, reste en async -->
<style>/* Critical CSS ici */</style>
<link rel="stylesheet" href="/styles.css" media="print" onload="this.media='all'">

<!-- JS en defer -->
<script src="/app.js" defer></script>
```

## INP — Interaction to Next Paint

### Ce que Google mesure

L'INP mesure la latence de **toutes** les interactions utilisateur sur la page (clics, touches, appuis clavier). Il prend le 75e percentile des interactions enregistrées.

Une interaction = le délai entre le moment où l'utilisateur agit et le moment où le navigateur affiche la réponse visuelle.

### Causes fréquentes d'INP élevé

1. **Long Tasks JavaScript** : tâches JS > 50 ms bloquant le main thread
2. **Handlers lourds** : event listeners avec trop de calculs synchrones
3. **Third-party scripts** : analytics, chat, publicités qui prennent du CPU
4. **Rendu React/Vue non optimisé** : re-renders inutiles sur des composants lourds

### Corrections INP

**Identifier les Long Tasks**

```javascript
// PerformanceObserver pour détecter les Long Tasks
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.warn('Long Task:', entry.duration, 'ms', entry);
  }
});
observer.observe({ type: 'longtask', buffered: true });
```

**Décomposer les tâches lourdes**

```javascript
// Avant : bloque le thread
function heavyTask() {
  // 300ms de calcul synchrone
}

// Après : yield au navigateur entre les chunks
async function lightTask() {
  for (const chunk of chunks) {
    processChunk(chunk);
    await scheduler.yield(); // cède le contrôle au navigateur
  }
}
```

**Charger les third-party scripts en différé**

```javascript
// Charger l'analytics seulement après interaction utilisateur
document.addEventListener('click', () => {
  loadScript('https://analytics.example.com/script.js');
}, { once: true });
```

## CLS — Cumulative Layout Shift

### Ce que Google mesure

Le CLS mesure la somme des décalages visuels inattendus pendant toute la durée de vie de la page. Un décalage = un élément qui se déplace sans interaction utilisateur.

Score CLS = impact fraction × distance fraction

**Exemples de décalages** :
- Une image sans dimensions définies qui se charge et pousse le contenu
- Une pub qui apparaît au-dessus du texte que vous alliez lire
- Une police web qui se charge et modifie la taille du texte

### Corrections CLS

**Toujours définir les dimensions des images**

```html
<!-- Évite le layout shift -->
<img src="photo.jpg" alt="..." width="800" height="450">

<!-- En CSS : ratio box -->
.image-container {
  aspect-ratio: 16/9;
  width: 100%;
}
```

**Réserver l'espace pour les pubs**

```css
.ad-container {
  min-height: 250px; /* hauteur minimale réservée */
  width: 300px;
}
```

**Font display swap**

```css
@font-face {
  font-family: 'MaPolice';
  src: url('/fonts/mapolice.woff2') format('woff2');
  font-display: swap; /* affiche la police système en attendant */
}
```

## Outils de mesure Core Web Vitals

### Données terrain (Field Data) — à privilégier

Google utilise les données terrain (CrUX) pour le ranking, pas les données de laboratoire.

- **Google Search Console** → Expérience > Web Vitals (segmenté mobile/desktop)
- **CrUX Dashboard** (Looker Studio) : évolution sur 28 jours
- **Chrome UX Report API** : données brutes pour n'importe quelle URL

### Données de laboratoire (Lab Data) — pour le diagnostic

- **PageSpeed Insights** : données terrain + simulation Lighthouse
- **Chrome DevTools** : onglet Performance, panel Web Vitals
- **Lighthouse** : audit complet en CLI ou via DevTools
- **WebPageTest** : tests depuis différentes localisations, waterfall détaillé

### Monitoring en production

```javascript
// web-vitals library (Google)
import { onCLS, onINP, onLCP } from 'web-vitals';

onCLS(console.log);
onINP(console.log);
onLCP(console.log);
```

## Impact SEO des Core Web Vitals

Les CWV font partie du **Page Experience Signal** qui comprend également :
- HTTPS
- Absence d'interstitiels intrusifs
- Safe Browsing
- Mobile-friendliness

**Données de corrélation** (Searchmetrics 2024) :
- Les pages en vert sur les 3 CWV ont un CTR moyen 12 % supérieur
- Corrélation positive entre LCP < 2,5s et positions top 5

**Attention** : les CWV ne sont pas un signal de ranking dominant. Un contenu de qualité avec des CWV moyens peut dépasser un contenu pauvre avec des CWV parfaits.

Ressource liée : [SEO Mobile guide complet](/blog/seo-mobile-guide-complet-mobile-first-indexing-2026)

## Plan d'action prioritaire

1. **Audit initial** : PageSpeed Insights sur vos 10 pages les plus trafiquées
2. **Priorisez** : commencez par les pages qui ont à la fois fort trafic ET mauvais scores
3. **LCP en premier** : c'est généralement le plus impactant et le plus corrigeable
4. **Mesurez avant/après** : attendez 28 jours pour voir l'impact dans le CrUX

## FAQ Core Web Vitals

**Les Core Web Vitals impactent-ils directement le ranking ?**
Oui, mais c'est un facteur de départage. À contenu équivalent, les pages avec de meilleurs CWV seront favorisées. En pratique, l'impact varie selon la concurrence.

**Comment améliorer les CWV sur WordPress ?**
Plugins recommandés : WP Rocket (performance globale), Imagify (images WebP), Autoptimize (CSS/JS), WP-Optimize (cache). Thème léger : GeneratePress ou Kadence.

**Mon site a de bons scores Lighthouse mais de mauvais CWV. Pourquoi ?**
Lighthouse simule des conditions de laboratoire. Le CrUX mesure vos vrais visiteurs sur leurs vrais appareils. Si vos visiteurs utilisent des appareils Android anciens avec des connexions 3G, vos CWV terrain seront moins bons que les scores Lighthouse.
"""

P18 = """# Données Structurées : Guide Schema Markup SEO 2026

> **TL;DR :** Les données structurées (schema markup) permettent aux moteurs de recherche de comprendre précisément le contenu de vos pages et d'afficher des rich snippets (étoiles, FAQ, prix, recettes, événements). Résultat : CTR moyen +20 à +30 % sur les SERP. Ce guide couvre les types les plus impactants et leur implémentation technique.

## Qu'est-ce que les données structurées ?

Les données structurées sont un vocabulaire standardisé (Schema.org) pour baliser votre contenu HTML. Vous ajoutez des métadonnées invisibles pour l'utilisateur mais lisibles par les moteurs de recherche.

Google utilise ces données pour :
1. **Mieux comprendre** votre contenu (entités, relations)
2. **Afficher des rich snippets** dans les SERP
3. **Alimenter le Knowledge Graph**
4. **Optimiser les réponses des IA** (SGE, Gemini)

Ressource complémentaire : [Référencement Naturel guide complet](/blog/referencement-naturel-guide-complet-2026-seo-debutant-a-expert)

## Les 3 formats de données structurées

### JSON-LD (recommandé par Google)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Mon titre d'article",
  "author": {
    "@type": "Person",
    "name": "Laurent Duplat"
  }
}
</script>
```

**Avantages JSON-LD** : s'ajoute dans le head ou body sans modifier le HTML existant. Facile à maintenir.

### Microdata

```html
<div itemscope itemtype="https://schema.org/Person">
  <span itemprop="name">Laurent Duplat</span>
</div>
```

### RDFa

Utilisé principalement pour les articles académiques et gouvernementaux. À éviter pour le SEO commercial courant.

**Recommandation** : utilisez exclusivement JSON-LD.

## Les types Schema les plus impactants SEO

### 1. Article / BlogPosting

Pour tous vos articles de blog et actualités. Génère des rich snippets dans Google Discover et Google News.

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Titre de l'article (max 110 caractères)",
  "description": "Résumé en 150 caractères",
  "image": "https://exemple.com/image.jpg",
  "author": {
    "@type": "Person",
    "name": "Prénom Nom",
    "url": "https://exemple.com/auteur/prenom-nom"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Nom du site",
    "logo": {
      "@type": "ImageObject",
      "url": "https://exemple.com/logo.png"
    }
  },
  "datePublished": "2026-01-15",
  "dateModified": "2026-03-20",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://exemple.com/blog/titre-article"
  }
}
```

### 2. FAQPage

Déclenche les accordéons FAQ directement dans les SERP (CTR +30 % en moyenne).

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Comment optimiser son SEO en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Les 3 piliers SEO en 2026 sont : le contenu E-E-A-T, les Core Web Vitals et les données structurées. Commencez par un audit technique, puis travaillez votre stratégie de contenu."
      }
    },
    {
      "@type": "Question",
      "name": "Combien de temps pour voir des résultats SEO ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "En moyenne 3 à 6 mois pour des résultats mesurables sur des mots-clés concurrentiels. Sur de la longue traîne, 4 à 8 semaines suffisent souvent."
      }
    }
  ]
}
```

### 3. Product (e-commerce)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Nom du produit",
  "image": "https://exemple.com/produit.jpg",
  "description": "Description du produit",
  "brand": {
    "@type": "Brand",
    "name": "Marque"
  },
  "offers": {
    "@type": "Offer",
    "availability": "https://schema.org/InStock",
    "priceCurrency": "EUR"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "247"
  }
}
```

### 4. LocalBusiness

Essentiel pour le SEO local. Voir la section dédiée dans notre guide [Référencement Local 2026](/blog/referencement-local-guide-complet-seo-local-2026).

### 5. BreadcrumbList

Affiche les fil d'Ariane dans les SERP (remplace les URLs par un chemin lisible).

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Accueil",
      "item": "https://exemple.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog SEO",
      "item": "https://exemple.com/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Données Structurées",
      "item": "https://exemple.com/blog/donnees-structurees"
    }
  ]
}
```

### 6. HowTo

Pour les tutoriels et guides étape par étape.

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Comment installer Google Analytics 4",
  "totalTime": "PT15M",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Créer un compte GA4",
      "text": "Rendez-vous sur analytics.google.com et créez un nouveau compte."
    },
    {
      "@type": "HowToStep",
      "name": "Installer le tag via GTM",
      "text": "Dans GTM, créez un tag de type Google Analytics : GA4 Configuration et entrez votre Measurement ID."
    }
  ]
}
```

Ressource liée : [Google Tag Manager guide](/blog/google-tag-manager-guide-complet-2026-installation-balises-triggers)

## Implémenter les données structurées

### Sur Next.js

```tsx
// app/blog/[slug]/page.tsx
export default function BlogPost({ article }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "author": { "@type": "Person", "name": "Richard Cohen" },
    "datePublished": article.date,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* contenu */}
    </>
  );
}
```

### Sur WordPress

Plugins recommandés :
- **Yoast SEO** : génère automatiquement Article, BreadcrumbList, Organization
- **Rank Math** : plus complet sur les types avancés (HowTo, FAQ, Product)
- **Schema Pro** : dédié au schema markup, pour les utilisateurs avancés

## Valider vos données structurées

### Outils de test

1. **Rich Results Test** (Google) : test si une page est éligible aux rich snippets
2. **Schema Markup Validator** (Schema.org) : validation technique du markup
3. **Google Search Console** → Améliorations : erreurs et avertissements détectés

### Erreurs fréquentes

| Erreur | Impact | Correction |
|---|---|---|
| Champ requis manquant | Pas de rich snippet | Ajoutez le champ manquant |
| URL non valide dans `image` | Snippet sans image | Vérifiez l'URL absolue |
| Date mal formatée | Erreur GSC | Utilisez le format ISO 8601 |
| Contenu dupliqué schema/visible | Penalty potentiel | Schema = reflet exact du contenu |

## Mesurer l'impact des rich snippets

Dans Google Search Console :
1. Performance → Filtrez par type de recherche "Web"
2. Comparez le CTR avant/après l'implémentation
3. Recherches rich snippets → filtrez les requêtes avec les types de features

En pratique :
- FAQPage : +15 à +35 % de CTR
- Rating stars : +5 à +15 % de CTR
- Article : impact principalement sur Discover

## FAQ Données Structurées

**Google affiche-t-il toujours les rich snippets si le schema est correctement implémenté ?**
Non. Google décide souverainement d'afficher ou non les rich snippets. Le schema correct est une condition nécessaire mais pas suffisante.

**Peut-on baliser un contenu qui n'est pas visible sur la page ?**
Non. Google pénalise le schema markup qui ne correspond pas au contenu visible (spam schema). Chaque champ du schema doit refléter ce que l'utilisateur voit.

**Combien de types de schema peut-on combiner sur une même page ?**
Autant que nécessaire. Vous pouvez avoir Article + FAQPage + BreadcrumbList + Author sur la même page. Utilisez plusieurs blocs JSON-LD séparés.
"""

P19 = """# SEO Mobile : Guide Complet Mobile-First Indexing 2026

> **TL;DR :** Google utilise la version mobile de votre site pour indexer et classer vos pages (Mobile-First Indexing, actif sur 100 % des sites depuis 2024). Si votre site mobile est dégradé par rapport au desktop, vous perdez du ranking. Ce guide couvre les optimisations critiques : responsive design, vitesse mobile, contenu parity et UX mobile.

## Qu'est-ce que le Mobile-First Indexing ?

Le Mobile-First Indexing (MFI) signifie que Googlebot crawle et indexe principalement la **version mobile** de votre site. La version desktop devient secondaire.

**Timeline** :
- 2018 : déploiement progressif sur les sites mobiles-friendly
- 2021 : actif sur la majorité des sites
- Mars 2024 : **déploiement à 100 %** — tous les sites sont indexés en mobile-first

**Conséquence directe** : si votre version mobile n'affiche pas le même contenu que le desktop, Google ne "voit" que la version mobile. Tout contenu masqué sur mobile est ignoré pour le ranking.

Ressource liée : [Core Web Vitals guide complet](/blog/core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026)

## Vérifier l'état de votre site mobile

### Google Search Console

Navigation : Paramètres → À propos → Exploration : Google explore ce site en tant qu'agent smartphone.

Sinon : Settings → Crawling → vous verrez "Mobile" si le MFI est actif.

### Test de compatibilité mobile (Google)

Rendez-vous sur [search.google.com/test/mobile-friendly](https://search.google.com/test/mobile-friendly) et testez vos pages critiques.

### Chrome DevTools

F12 → icône smartphone (Device Toolbar) → sélectionnez un profil mobile (iPhone 12, Pixel 5, etc.) → rechargez la page.

Vérifiez :
- Le contenu est entièrement accessible
- Les textes sont lisibles sans zoom
- Les éléments cliquables ne sont pas trop proches
- Les images s'adaptent à l'écran

## Les 5 piliers du SEO mobile

### 1. Responsive Design

C'est l'approche recommandée par Google. Un seul code HTML, le CSS s'adapte via media queries.

```css
/* Mobile-first CSS */
.container {
  width: 100%;
  padding: 0 16px;
}

/* Desktop */
@media (min-width: 768px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

**Alternatives** :
- **Dynamic serving** : même URL, HTML différent selon l'agent (plus complexe, risque d'erreurs)
- **URLs séparées** (m.site.com) : à éviter absolument, double gestion + risque de canonical mal configuré

### 2. Contenu parity (parité de contenu)

Le contenu mobile doit être identique au desktop. Google ne pénalise plus le contenu masqué en accordéon sur mobile — mais il doit être présent dans le DOM.

**Vérification** :
```bash
# Comparer le DOM mobile vs desktop
curl -A "Mozilla/5.0 (Linux; Android 11) AppleWebKit/537.36 Mobile Safari/537.36" \
  https://votre-site.com/page | grep -c "<p>"

curl -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" \
  https://votre-site.com/page | grep -c "<p>"
```

Les deux doivent retourner le même nombre (approximativement).

**Erreurs courantes** :
- Menu de navigation sans version mobile complète
- Tableaux tronqués sur mobile
- Sections cachées via `display:none` sur mobile sans présence dans le DOM

### 3. Vitesse de chargement mobile

Les utilisateurs mobiles sont moins patients : **53 % quittent une page qui met plus de 3 secondes à charger** (Google).

Cibles pour mobile (PageSpeed Insights) :
- **LCP** : < 2,5 s (connexion 4G simulée)
- **FCP** : < 1,8 s
- **TBT** : < 200 ms
- **Score Performance** : > 70 (objectif 90+)

**Actions prioritaires** :

**Images** :
```html
<!-- WebP + lazy loading + dimensions -->
<img
  src="/photo.webp"
  alt="Description"
  width="800"
  height="450"
  loading="lazy"
  decoding="async"
>
```

**Polices** :
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preload" href="/fonts/main.woff2" as="font" type="font/woff2" crossorigin>
```

**JavaScript** :
```html
<!-- Différer les scripts non-critiques -->
<script src="/analytics.js" defer></script>
<script src="/chat.js" async></script>
```

### 4. UX mobile : les règles Google

Google évalue l'UX mobile avec ces critères :

**Taille des cibles tactiles** : minimum 48×48 px avec 8 px d'espace entre les éléments cliquables.

**Taille de la police** : minimum 16px pour le texte courant. Pas de zoom requis pour lire.

**Viewport configuré** :
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
Sans ce meta tag, Google ne considère pas votre site comme mobile-friendly.

**Pas d'interstitiels intrusifs** :
- Pas de pop-up plein écran au chargement (sauf âge, cookies légaux)
- Pas de bannière occupant > 20 % de l'écran
- Google pénalise les interstitiels bloquant l'accès au contenu

**Scroll horizontal** : absolument interdit. Le contenu doit s'adapter à la largeur de l'écran.

### 5. Métadonnées et balises mobiles

**Open Graph pour les partages mobile** (WhatsApp, Facebook, iMessage) :

```html
<meta property="og:title" content="Titre de la page">
<meta property="og:description" content="Description 150 caractères">
<meta property="og:image" content="https://site.com/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```

**Apple-specific** :
```html
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

## Progressive Web App (PWA) et SEO

Les PWA (Progressive Web Apps) offrent une expérience app-like sur mobile :
- Installables sur l'écran d'accueil
- Fonctionnent hors-ligne (Service Worker)
- Chargement ultra-rapide (cache)

Impact SEO : les PWA bien implémentées obtiennent généralement de meilleurs Core Web Vitals, ce qui améliore indirectement le ranking.

Ressource : [Core Web Vitals guide](/blog/core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026)

## Audit SEO mobile : checklist

- [ ] Test mobile-friendly Google passé (vert)
- [ ] MFI actif confirmé dans GSC
- [ ] Contenu parity vérifié (même contenu mobile et desktop)
- [ ] Meta viewport configuré
- [ ] LCP mobile < 2,5 s
- [ ] Police ≥ 16px sur mobile
- [ ] Cibles tactiles ≥ 48×48 px
- [ ] Pas de scroll horizontal
- [ ] Pas d'interstitiels intrusifs
- [ ] Images avec lazy loading + dimensions
- [ ] Hreflang correct si site multilingue

## Mesurer les performances mobile

### Google Search Console

Performance → Device → Mobile. Analysez :
- CTR mobile vs desktop
- Position moyenne mobile vs desktop
- Impressions mobiles

Si position mobile > position desktop (donc moins bien) : problème SEO mobile à investiguer.

### GA4

Rapports → Tech → Plateformes → Appareil. Comparez :
- Taux d'engagement mobile vs desktop
- Temps d'engagement moyen
- Taux de conversion mobile

Un taux de conversion mobile < 40 % du taux desktop indique généralement une mauvaise UX mobile.

## FAQ SEO Mobile

**Mon site WordPress est-il automatiquement mobile-friendly ?**
Pas nécessairement. Tout dépend du thème. Testez avec l'outil Google. Les thèmes modernes (Astra, GeneratePress, Kadence) sont responsive par défaut.

**Faut-il un site séparé pour mobile (m.site.com) ?**
Non. Cette approche est fortement déconseillée en 2026. Elle crée des problèmes de canonical, double la charge de maintenance et complexifie le MFI. Utilisez le responsive design.

**Le trafic mobile représente quelle part du trafic global ?**
En France, environ 60-65 % du trafic web provient de mobile (2026). Sur certaines niches (mode, lifestyle, food), cela peut atteindre 80 %.
"""

P20 = """# E-E-A-T Google : Comment Construire votre Autorité SEO en 2026

> **TL;DR :** E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) est le cadre d'évaluation de la qualité du contenu utilisé par les Quality Raters de Google. Ce n'est pas un algorithme direct, mais les signaux E-E-A-T influencent fortement le ranking — surtout sur les sujets YMYL (santé, finance, droit). Ce guide explique comment renforcer chaque dimension.

## Qu'est-ce que E-E-A-T ?

E-E-A-T est défini dans les **Google Search Quality Evaluator Guidelines** (168 pages, disponibles publiquement). Il guide les Human Raters qui évaluent la qualité des résultats de recherche — ces évaluations entraînent les algorithmes de Google.

**Historique** :
- 2014 : EAT (Expertise, Authoritativeness, Trustworthiness) introduit
- 2022 : **Experience** ajouté → E-E-A-T
- 2023+ : importance accrue après les mises à jour HCU (Helpful Content Update)

**Les 4 dimensions** :

| Dimension | Définition | Signaux |
|---|---|---|
| **Experience** | Expérience réelle (firsthand) avec le sujet | Cas concrets, résultats, anecdotes vécues |
| **Expertise** | Niveau de connaissance approfondie | Credentials, précision factuelle, profondeur |
| **Authoritativeness** | Reconnaissance par les pairs | Backlinks d'autorité, mentions, citations |
| **Trustworthiness** | Confiance et transparence | HTTPS, mentions légales, politique vie privée, auteur identifié |

Ressource complémentaire : [IA SEO guide](/blog/ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026)

## YMYL : les sujets les plus sensibles

YMYL (Your Money or Your Life) désigne les sujets où un mauvais contenu peut avoir des conséquences réelles sur la santé, les finances ou la sécurité des utilisateurs.

**Catégories YMYL** :
- Santé, médecine, nutrition
- Finance, investissement, fiscalité
- Droit, questions juridiques
- Actualités et informations civiques
- Sécurité (physique, cybersécurité)

Sur ces sujets, Google exige un niveau d'E-E-A-T élevé. Un blog anonyme sur la prise de médicaments sera systématiquement déclassé au profit de sites médicaux avec des auteurs identifiés et des credentials vérifiables.

## Renforcer l'Experience

L'**Experience** (ajoutée en 2022) valorise le contenu basé sur une expérience réelle et directe.

### Signaux d'expérience

- **Cas concrets et chiffres réels** : "j'ai testé 47 outils SEO sur ce site, voici les résultats"
- **Photos et screenshots authentiques** : captures d'écran de vos propres outils, résultats
- **Dates et timeline** : "en mars 2025, j'ai implémenté cette stratégie, et voici les résultats à 6 mois"
- **Erreurs et échecs documentés** : montre que l'expérience est réelle (personne ne réussit tout du premier coup)

### Formats qui signalent l'expérience

- "J'ai testé X pendant Y mois"
- "Voici ce que j'ai appris en [domaine] depuis [N] ans"
- "Cas client : [secteur], résultats obtenus en [temps]"

**Ce que Google déprécie** : le contenu généré sans expérience réelle (synthèses d'autres articles, contenu 100 % IA sans supervision humaine d'expert).

## Renforcer l'Expertise

### Pages auteur détaillées

Chaque auteur doit avoir une page dédiée avec :
- Biographie détaillée (formation, expériences)
- Liens vers des profils tiers (LinkedIn, Twitter, publications)
- Spécialité clairement définie
- Nombre d'articles publiés
- Photo réelle

Exemple de schema Author :

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Richard Cohen",
  "jobTitle": "Consultant SEO",
  "description": "Expert SEO depuis 8 ans, spécialisé en SEO technique et stratégie de contenu.",
  "url": "https://seo-true.com/auteur/richard-cohen",
  "sameAs": [
    "https://www.linkedin.com/in/richard-cohen",
    "https://twitter.com/richardcohen"
  ]
}
```

### Précision et profondeur du contenu

- Citez vos sources primaires (études, rapports officiels, Google Documentation)
- Mettez à jour régulièrement vos articles (ajoutez `dateModified` en schema)
- Traitez les sujets en profondeur plutôt qu'en surface
- Couvrez les nuances et cas particuliers

### Contributions dans la communauté

- Speakers lors de conférences (SMX, BrightonSEO, etc.)
- Auteur invité sur des publications reconnues
- Participations à des podcasts ou vidéos YouTube référencés

## Renforcer l'Authoritativeness

L'autorité se construit par la **reconnaissance externe**.

### Backlinks de qualité

Les liens entrants depuis des sites d'autorité dans votre secteur sont le signal d'autorité le plus puissant.

Stratégies :
- **Guest posting** sur des publications sectorielles → [Guide Guest Posting](/blog/guest-posting-guide-complet-pour-obtenir-des-backlinks-da40-en-2026)
- **Digital PR** : communiqués de presse repris par des médias
- **Études originales** : publiez des données inédites → les autres sites vous citent naturellement
- **Outils gratuits** : créez des outils utiles qui génèrent des liens organiques

### Mentions non-linkées (Unlinked Brand Mentions)

Google détecte les mentions de votre marque même sans lien. Des mentions fréquentes sur des sites d'autorité renforcent votre autorité.

**Tactic** : configurez une alerte Google pour votre nom de marque. Contactez les sites qui vous mentionnent sans lien pour demander l'ajout du lien.

### Wikipedia et Knowledge Panel

Avoir une page Wikipedia ou être référencé dans le Knowledge Graph de Google est un signal d'autorité fort.

## Renforcer le Trustworthiness

La confiance est la dimension la plus importante selon les guidelines Google.

### Signaux de confiance techniques

- **HTTPS** : obligatoire (HTTP = malus SEO + alerte Chrome)
- **Certificat SSL valide** : vérifiez la date d'expiration
- **Pas de popups malveillantes** ou de publicités trompeuses

### Transparence éditoriale

- **À propos** : qui êtes-vous, quelle est votre mission ?
- **Politique de confidentialité** conforme RGPD
- **Mentions légales** complètes (obligatoires en France)
- **Contact** accessible
- **Corrections et mises à jour** documentées dans l'article

### Politique de liens et partenariats

Déclarez clairement :
- Les liens d'affiliation (`rel="sponsored"`)
- Les articles sponsorisés
- Les partenariats commerciaux

Google sanctionne les sites qui ne divulguent pas ces partenariats.

## E-E-A-T et contenu IA

Depuis les mises à jour HCU 2023-2024, Google a clairement signalé que le contenu IA de faible qualité est déclassé.

**Ce qui est acceptable** :
- Contenu IA révisé, enrichi et validé par un expert humain
- Ajout d'expériences réelles et d'exemples originaux
- Signature par un auteur identifié avec une expertise vérifiable

**Ce qui est pénalisé** :
- Contenu 100 % IA publié sans relecture
- Contenu générique sans valeur ajoutée
- Faits inexacts ou non vérifiés
- Pas d'auteur identifié sur des sujets YMYL

Ressource liée : [ChatGPT et SEO guide](/blog/chatgpt-et-seo-comment-utiliser-lia-pour-le-referencement)

## Mesurer l'impact E-E-A-T

L'E-E-A-T n'a pas de métrique directe. Vous mesurez son impact via :

| Signal proxy | Outil | Interprétation |
|---|---|---|
| Evolution du DR/DA | Ahrefs / Moz | Autorité domaine en croissance |
| Backlinks référents | Google Search Console | Mentions et liens gagnés |
| Positions sur YMYL | GSC Performance | Ranking sur sujets sensibles |
| Taux de rebond | GA4 | Les utilisateurs font-ils confiance au contenu ? |
| Mentions brand | Google Alerts | Reconnaissance externe |

## Plan d'action E-E-A-T

**Mois 1** : fondations
- Créer/améliorer les pages auteur
- Implémenter schema Person + Organization
- Vérifier HTTPS + mentions légales + politique vie privée

**Mois 2-3** : contenu
- Auditer vos 20 articles les plus trafiqués → ajouter expérience réelle
- Mettre à jour les articles > 12 mois
- Documenter des cas concrets avec résultats chiffrés

**Mois 4-6** : autorité
- Lancer une campagne de guest posting (objectif : 5 liens DA50+)
- Publier une étude originale dans votre secteur
- Optimiser vos profils LinkedIn et Twitter

## FAQ E-E-A-T

**E-E-A-T est-il un facteur de ranking direct ?**
Non, ce n'est pas une variable dans l'algorithme PageRank. C'est un cadre d'évaluation. Mais les signaux qui composent l'E-E-A-T (backlinks, contenus de qualité, autorité auteur) sont des facteurs de ranking.

**Comment améliorer son E-E-A-T rapidement ?**
La "quick win" la plus efficace : créer des pages auteur détaillées avec schema Person. L'impact sur le ranking des articles YMYL peut être visible en 4-8 semaines.

**Le contenu IA peut-il avoir un bon E-E-A-T ?**
Oui, si un expert humain le valide, l'enrichit de son expérience réelle et signe l'article avec ses credentials vérifiables.
"""

# ── EN translations ────────────────────────────────────────────────────────────

E16 = """# Local SEO: Complete Guide 2026 — Strategy, Citations & Google Business

> **TL;DR:** Local SEO optimizes your visibility for geo-targeted searches — "plumber London," "restaurant near me," "lawyer Manchester." The core levers: fully optimized Google Business Profile, consistent NAP, customer reviews, local citations, and geo-targeted content. This guide covers every lever with actionable steps.

## What Is Local SEO?

Local SEO targets queries with geographic intent. These queries trigger the **Local Pack** — the block of 3 results with a map that appears at the top of the SERPs.

The Local Pack captures **44% of clicks** on local queries. Ranking in this pack means 3x–5x more qualified traffic.

Google's 3 local ranking factors:

1. **Relevance** — does your listing match the query?
2. **Distance** — how close are you to the user?
3. **Prominence** — are you recognized online (reviews, links, citations)?

Related resource: [Complete SEO Guide for Beginners](/blog/seo-pour-debutants-les-10-premieres-actions-a-faire)

## Google Business Profile: The Foundation of Local SEO

### Create and Verify Your Listing

1. Go to [business.google.com](https://business.google.com)
2. Create or claim your business
3. Verify via postcard, phone, or video
4. Complete **100%** of the information fields

### Critical Fields to Optimize

**Business Name**: use your real name (no keyword stuffing — Google penalizes this).

**Primary Category**: choose the most precise one. "Pizza Restaurant" > "Restaurant." Add 2–3 secondary categories.

**Description** (750 characters): naturally incorporate your main keywords and service area.

**Hours**: keep them updated — incorrect hours cause negative reviews.

**Photos**:
- Cover photo: 1080×608 px
- Logo: 250×250 px
- Interior, team, product photos: minimum 10 photos
- Frequency: 1 new photo/week minimum

**Google Posts**: publish every week (offer, event, news). Post lifespan: 7 days.

## NAP: Name, Address, Phone Number

NAP consistency is fundamental. Your name, address, and phone must be **identical** everywhere:

- Google Business Profile
- Your website (footer + contact page)
- Directory listings (Yelp, Yellow Pages, etc.)
- Social media profiles

**Mistake to avoid**: "15 Market Street" vs "15, Market St." vs "15 Market St" — Google treats these variations as separate entities.

## Local Citations: Building Your Authority

A citation is any online mention of your NAP, even without a link.

### Priority Directories (UK/US)

| Directory | DA | Priority |
|---|---|---|
| Google Business Profile | 100 | Mandatory |
| Yelp | 94 | Mandatory |
| Tripadvisor (hospitality) | 93 | Mandatory |
| Facebook | 96 | High |
| Foursquare | 91 | High |
| Apple Maps | 100 | High |
| Bing Places | 100 | High |
| Yellow Pages | 72 | Medium |

**Advanced tactic**: identify directories where your competitors appear but you don't. Use BrightLocal > Citation Tracker.

## Customer Reviews: #1 Trust Signal

Google reviews directly influence Local Pack ranking.

### Volume and Velocity

- Minimum 10 reviews to appear in the Local Pack
- 50+ reviews to compete in contested markets
- **Velocity**: 3–5 new reviews/month > 50 at once then nothing

### Strategy to Get Reviews

1. **Ask systematically** after every successful service
2. **Simplify the process**: create a short link to your review form
3. **Follow-up email**: 48 hours after the service
4. **QR code** on receipts, business cards, storefront

### Responding to Reviews: Mandatory

- Respond to **100% of reviews** (positive and negative)
- Response time: within 48 hours maximum
- Negative review: never attack, acknowledge the issue, offer a private resolution

## On-Page Optimization for Local SEO

### Homepage

Include:
- NAP in the footer (and ideally header)
- City/region in the title tag and meta description
- Schema.org LocalBusiness markup
- "Areas Served" section if you cover multiple cities

### Location Pages

If you have multiple offices or serve several cities, create a dedicated page per city:

- URL: `/[city]` or `/services/[city]`
- Title: "[Service] in [City] — [Business Name]"
- Unique content per page (500+ words, no copy-paste between cities)
- Embed Google Maps
- Local customer testimonials

**Common mistake**: creating dozens of "ghost" pages with the same content, only changing the city name. Google penalizes this.

## Measuring Your Local SEO

### KPIs to Track

| Metric | Tool | Frequency |
|---|---|---|
| Local Pack position | BrightLocal | Weekly |
| GBP views | Google Business Insights | Monthly |
| Calls from GBP | Google Business Insights | Monthly |
| Direction requests | Google Business Insights | Monthly |
| Reviews (volume + rating) | GBP / BrightLocal | Monthly |
| Local organic traffic | GA4 | Monthly |

## Local SEO 2026 Checklist

- [ ] Google Business Profile verified and 100% complete
- [ ] Consistent NAP across all directories and website
- [ ] Minimum 20 Google reviews (target: 50+)
- [ ] Schema.org LocalBusiness implemented
- [ ] Location pages created for multi-location businesses
- [ ] Complete NAP in footer
- [ ] Listed on top 5 priority directories
- [ ] Active Google Posts (minimum 1/week)
- [ ] BrightLocal or equivalent configured for tracking

## FAQ: Local SEO

**How long does it take to appear in the Local Pack?**
On average 2 to 6 months depending on competition. In low-competition markets (small cities, niche services), results can appear within 4–8 weeks.

**Can I do local SEO without a physical location?**
Yes, with a Google "Service Area Business" profile (without a public address). You define the areas you serve. Less effective than a physical address but fully functional.

**Do negative reviews destroy local SEO?**
No, provided you respond professionally. An overall 4.2 rating with thoughtful responses outperforms a 5.0 with no engagement.
"""

E17 = """# Core Web Vitals: Complete Guide to Optimizing User Experience 2026

> **TL;DR:** Core Web Vitals are 3 Google metrics measuring real user experience: LCP (loading), INP (interactivity), and CLS (visual stability). Since the Page Experience Update, they are ranking factors. This guide explains how to measure, diagnose, and fix each metric to hit the green zone.

## What Are Core Web Vitals?

Core Web Vitals (CWV) are a subset of Web Vitals metrics defined by Google in 2020 and updated in 2024. They measure **real user experience** (field data via the CrUX dataset), not just lab performance simulations.

The 3 current Core Web Vitals:

| Metric | What it Measures | Green Threshold | Red Threshold |
|---|---|---|---|
| **LCP** — Largest Contentful Paint | Loading speed of main content | ≤ 2.5 s | > 4 s |
| **INP** — Interaction to Next Paint | Responsiveness to user interactions | ≤ 200 ms | > 500 ms |
| **CLS** — Cumulative Layout Shift | Visual stability (layout jumps) | ≤ 0.1 | > 0.25 |

**2024 change**: FID (First Input Delay) was replaced by INP in March 2024. INP measures all interactions, not just the first one.

Related resource: [Technical SEO Audit Guide](/blog/audit-seo-technique-40-verifications-essentielles-2026)

## LCP — Largest Contentful Paint

### What Google Measures

LCP is the time needed to render the largest visible element in the viewport:
- Hero image
- Image in a carousel
- Main text block (H1 + paragraphs)
- Video (poster image)

### How to Diagnose LCP

```bash
# PageSpeed Insights (field + lab data)
https://pagespeed.web.dev/

# Lighthouse CLI:
npx lighthouse https://your-site.com --only-categories=performance
```

### Common Causes of Slow LCP

1. **Unoptimized image**: old format (JPEG/PNG) without WebP/AVIF, no compression
2. **No preload**: browser discovers the hero image too late
3. **Render-blocking resources**: CSS/JS blocking rendering
4. **Slow TTFB**: server takes too long to respond
5. **No CDN**: resources served from a single geographic datacenter

### LCP Fixes

**Optimize hero images**

```html
<!-- Preload the LCP image -->
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">

<!-- WebP format with fallback -->
<picture>
  <source srcset="/hero.webp" type="image/webp">
  <img src="/hero.jpg" alt="Description" width="1200" height="630" loading="eager">
</picture>
```

**Eliminate render-blocking resources**

```html
<!-- Critical CSS inline, rest async -->
<style>/* Critical CSS here */</style>
<link rel="stylesheet" href="/styles.css" media="print" onload="this.media='all'">

<!-- JS deferred -->
<script src="/app.js" defer></script>
```

## INP — Interaction to Next Paint

### What Google Measures

INP measures the latency of **all** user interactions on the page (clicks, touches, keyboard presses). It takes the 75th percentile of recorded interactions.

An interaction = the delay between when the user acts and when the browser displays the visual response.

### Common Causes of High INP

1. **Long Tasks JavaScript**: JS tasks > 50 ms blocking the main thread
2. **Heavy handlers**: event listeners with too many synchronous computations
3. **Third-party scripts**: analytics, chat, ads consuming CPU
4. **Unoptimized React/Vue rendering**: unnecessary re-renders on heavy components

### INP Fixes

**Break up heavy tasks**

```javascript
// Before: blocks the thread
function heavyTask() {
  // 300ms synchronous computation
}

// After: yield to browser between chunks
async function lightTask() {
  for (const chunk of chunks) {
    processChunk(chunk);
    await scheduler.yield(); // hand control back to browser
  }
}
```

## CLS — Cumulative Layout Shift

### CLS Fixes

**Always define image dimensions**

```html
<!-- Prevents layout shift -->
<img src="photo.jpg" alt="..." width="800" height="450">

<!-- CSS ratio box -->
.image-container {
  aspect-ratio: 16/9;
  width: 100%;
}
```

**Font display swap**

```css
@font-face {
  font-family: 'MyFont';
  src: url('/fonts/myfont.woff2') format('woff2');
  font-display: swap;
}
```

## Measurement Tools

### Field Data (prioritize for SEO)

Google uses field data (CrUX) for ranking, not lab data.

- **Google Search Console** → Experience > Web Vitals (segmented by mobile/desktop)
- **CrUX Dashboard** (Looker Studio): 28-day trend
- **Chrome UX Report API**: raw data for any URL

### Lab Data (for diagnosis)

- **PageSpeed Insights**: field + Lighthouse simulation
- **Chrome DevTools**: Performance tab, Web Vitals panel
- **WebPageTest**: multi-location testing, detailed waterfall

## Action Plan

1. **Initial audit**: PageSpeed Insights on your top 10 traffic pages
2. **Prioritize**: start with high-traffic pages with poor scores
3. **Fix LCP first**: typically most impactful and most fixable
4. **Measure before/after**: wait 28 days to see impact in CrUX

## FAQ: Core Web Vitals

**Do Core Web Vitals directly impact ranking?**
Yes, but as a tiebreaker signal. With equivalent content, pages with better CWV will be favored. In practice, the impact varies by market competitiveness.

**How to improve CWV on WordPress?**
Recommended plugins: WP Rocket (performance), Imagify (WebP images), Autoptimize (CSS/JS), WP-Optimize (cache). Lightweight theme: GeneratePress or Kadence.

**My Lighthouse score is good but field CWV are bad. Why?**
Lighthouse simulates lab conditions. CrUX measures your actual visitors on their actual devices. If your visitors use older Android phones on 3G connections, your field CWV will be worse than Lighthouse scores.
"""

E18 = """# Structured Data: Complete Schema Markup SEO Guide 2026

> **TL;DR:** Structured data (schema markup) enables search engines to precisely understand your content and display rich snippets (stars, FAQ, prices, recipes, events). Average result: +20–30% CTR in SERPs. This guide covers the most impactful types and their technical implementation.

## What Is Structured Data?

Structured data is a standardized vocabulary (Schema.org) for annotating your HTML content. You add metadata invisible to users but readable by search engines.

Google uses this data to:
1. **Better understand** your content (entities, relationships)
2. **Display rich snippets** in SERPs
3. **Feed the Knowledge Graph**
4. **Optimize AI responses** (SGE, Gemini)

Related resource: [Complete SEO Guide 2026](/blog/referencement-naturel-guide-complet-2026-seo-debutant-a-expert)

## The 3 Structured Data Formats

### JSON-LD (Recommended by Google)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "My article title",
  "author": {
    "@type": "Person",
    "name": "Richard Cohen"
  }
}
</script>
```

**JSON-LD advantages**: added in head or body without modifying existing HTML. Easy to maintain.

**Recommendation**: use JSON-LD exclusively.

## Most Impactful Schema Types for SEO

### 1. Article / BlogPosting

For all blog articles and news. Generates rich snippets in Google Discover and Google News.

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Article title (max 110 characters)",
  "description": "150-character summary",
  "author": {
    "@type": "Person",
    "name": "First Last",
    "url": "https://example.com/author/first-last"
  },
  "datePublished": "2026-01-15",
  "dateModified": "2026-03-20"
}
```

### 2. FAQPage

Triggers FAQ accordions directly in SERPs (average CTR +30%).

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does SEO take to show results?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "On average 3 to 6 months for competitive keywords. For long-tail terms, 4–8 weeks often suffices."
      }
    }
  ]
}
```

### 3. BreadcrumbList

Displays breadcrumbs in SERPs (replaces URLs with readable paths).

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://example.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "SEO Blog",
      "item": "https://example.com/blog"
    }
  ]
}
```

### 4. HowTo

For tutorials and step-by-step guides.

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Install Google Analytics 4",
  "totalTime": "PT15M",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Create a GA4 Account",
      "text": "Go to analytics.google.com and create a new account."
    }
  ]
}
```

Related resource: [Google Tag Manager Guide](/blog/google-tag-manager-guide-complet-2026-installation-balises-triggers)

## Implementing Structured Data on Next.js

```tsx
export default function BlogPost({ article }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "author": { "@type": "Person", "name": "Richard Cohen" },
    "datePublished": article.date,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
```

## Validating Structured Data

### Testing Tools

1. **Rich Results Test** (Google): tests if a page is eligible for rich snippets
2. **Schema Markup Validator** (Schema.org): technical markup validation
3. **Google Search Console** → Enhancements: detected errors and warnings

### Common Errors

| Error | Impact | Fix |
|---|---|---|
| Missing required field | No rich snippet | Add the missing field |
| Invalid URL in `image` | Snippet without image | Check absolute URL |
| Wrong date format | GSC error | Use ISO 8601 format |
| Schema/visible content mismatch | Potential penalty | Schema must mirror visible content |

## Measuring Rich Snippet Impact

In Google Search Console:
1. Performance → Filter by "Web" search type
2. Compare CTR before/after implementation
3. Rich snippet searches → filter queries by feature type

In practice:
- FAQPage: +15 to +35% CTR
- Rating stars: +5 to +15% CTR

## FAQ: Structured Data

**Will Google always display rich snippets if schema is correctly implemented?**
No. Google decides whether to display rich snippets. Correct schema is a necessary but not sufficient condition.

**Can I mark up content that isn't visible on the page?**
No. Google penalizes schema markup that doesn't match visible content (schema spam). Every schema field must reflect what users see.

**How many schema types can be combined on one page?**
As many as needed. You can have Article + FAQPage + BreadcrumbList + Author on the same page. Use multiple separate JSON-LD blocks.
"""

E19 = """# Mobile SEO: Complete Guide to Mobile-First Indexing 2026

> **TL;DR:** Google uses the mobile version of your site to index and rank pages (Mobile-First Indexing, active on 100% of sites since 2024). If your mobile site is degraded versus desktop, you lose rankings. This guide covers critical optimizations: responsive design, mobile speed, content parity, and mobile UX.

## What Is Mobile-First Indexing?

Mobile-First Indexing (MFI) means Googlebot crawls and indexes primarily the **mobile version** of your site. The desktop version becomes secondary.

**Timeline**:
- 2018: progressive rollout to mobile-friendly sites
- 2021: active on most sites
- March 2024: **100% rollout** — all sites indexed mobile-first

**Direct consequence**: if your mobile version doesn't show the same content as desktop, Google only "sees" the mobile version. Content hidden on mobile is ignored for ranking.

Related resource: [Core Web Vitals Complete Guide](/blog/core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026)

## Checking Your Mobile Status

### Google Search Console

Settings → About → Crawling: Google crawls this site as a smartphone agent.

### Google Mobile-Friendly Test

Go to [search.google.com/test/mobile-friendly](https://search.google.com/test/mobile-friendly) and test your critical pages.

## The 5 Pillars of Mobile SEO

### 1. Responsive Design

Google's recommended approach. Single HTML codebase, CSS adapts via media queries.

```css
/* Mobile-first CSS */
.container {
  width: 100%;
  padding: 0 16px;
}

/* Desktop */
@media (min-width: 768px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

**Alternatives to avoid**:
- **Separate URLs** (m.site.com): double maintenance + canonical misconfiguration risk
- **Dynamic serving**: same URL, different HTML — complex and error-prone

### 2. Content Parity

Mobile content must be identical to desktop. Google no longer penalizes content hidden in accordions on mobile — but it must be present in the DOM.

**Common mistakes**:
- Navigation menu without complete mobile version
- Tables truncated on mobile
- Sections hidden via `display:none` on mobile without DOM presence

### 3. Mobile Loading Speed

Mobile users are less patient: **53% abandon a page that takes more than 3 seconds to load** (Google).

Mobile targets (PageSpeed Insights):
- **LCP**: < 2.5 s (simulated 4G)
- **FCP**: < 1.8 s
- **Performance Score**: > 70 (target 90+)

**Priority actions**:

```html
<!-- WebP + lazy loading + dimensions -->
<img
  src="/photo.webp"
  alt="Description"
  width="800"
  height="450"
  loading="lazy"
  decoding="async"
>

<!-- Viewport meta tag — mandatory -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### 4. Mobile UX Rules

**Touch target size**: minimum 48×48 px with 8 px spacing between clickable elements.

**Font size**: minimum 16px for body text. No zoom required to read.

**No intrusive interstitials**:
- No full-screen popup on load (except age verification, GDPR consent)
- No banner occupying > 20% of the screen

**No horizontal scroll**: content must fit the screen width.

### 5. Metadata and Mobile Tags

**Open Graph for mobile sharing** (WhatsApp, Facebook, iMessage):

```html
<meta property="og:title" content="Page title">
<meta property="og:description" content="150-character description">
<meta property="og:image" content="https://site.com/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```

## Mobile SEO Audit Checklist

- [ ] Google mobile-friendly test passed (green)
- [ ] MFI confirmed active in GSC
- [ ] Content parity verified (same content mobile and desktop)
- [ ] Viewport meta tag configured
- [ ] Mobile LCP < 2.5 s
- [ ] Font ≥ 16px on mobile
- [ ] Touch targets ≥ 48×48 px
- [ ] No horizontal scroll
- [ ] No intrusive interstitials
- [ ] Images with lazy loading + dimensions

## Measuring Mobile Performance

### Google Search Console

Performance → Device → Mobile. Analyze:
- Mobile CTR vs desktop
- Average mobile position vs desktop
- Mobile impressions

If mobile position > desktop position (i.e., lower ranking): investigate mobile SEO issue.

### GA4

Reports → Tech → Platforms → Device. Compare:
- Mobile engagement rate vs desktop
- Average engagement time
- Mobile conversion rate

A mobile conversion rate < 40% of desktop rate typically indicates poor mobile UX.

## FAQ: Mobile SEO

**Is my WordPress site automatically mobile-friendly?**
Not necessarily. It depends on the theme. Test with Google's tool. Modern themes (Astra, GeneratePress, Kadence) are responsive by default.

**Should I have a separate mobile site (m.site.com)?**
No. This approach is strongly discouraged in 2026. It creates canonical issues, doubles maintenance burden, and complicates MFI. Use responsive design.

**What percentage of traffic comes from mobile?**
Globally, approximately 60–65% of web traffic comes from mobile devices (2026). In niches like fashion, lifestyle, and food, this can reach 80%.
"""

E20 = """# E-E-A-T Google: How to Build Your SEO Authority in 2026

> **TL;DR:** E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) is Google's content quality evaluation framework used by Quality Raters. It's not a direct algorithm signal, but E-E-A-T signals strongly influence ranking — especially on YMYL topics (health, finance, law). This guide explains how to strengthen each dimension.

## What Is E-E-A-T?

E-E-A-T is defined in the **Google Search Quality Evaluator Guidelines** (168 pages, publicly available). It guides Human Raters who assess search results quality — these evaluations train Google's algorithms.

**History**:
- 2014: EAT (Expertise, Authoritativeness, Trustworthiness) introduced
- 2022: **Experience** added → E-E-A-T
- 2023+: increased importance after the HCU (Helpful Content Update) updates

**The 4 dimensions**:

| Dimension | Definition | Signals |
|---|---|---|
| **Experience** | Firsthand experience with the subject | Real cases, results, lived examples |
| **Expertise** | Deep knowledge of the subject | Credentials, factual accuracy, depth |
| **Authoritativeness** | Recognition by peers | Authority backlinks, mentions, citations |
| **Trustworthiness** | Transparency and reliability | HTTPS, legal pages, identified authors |

Related resource: [AI SEO Guide](/blog/ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026)

## YMYL: The Highest-Stakes Topics

YMYL (Your Money or Your Life) refers to topics where poor content can have real consequences on users' health, finances, or safety.

**YMYL categories**:
- Health, medicine, nutrition
- Finance, investment, taxation
- Law, legal questions
- News and civic information
- Safety (physical, cybersecurity)

On these topics, Google requires a high level of E-E-A-T. An anonymous blog about medication will be systematically outranked by medical sites with identified authors and verifiable credentials.

## Strengthening Experience

**Experience signals**:
- **Real cases with actual numbers**: "I tested 47 SEO tools on this site, here are the results"
- **Authentic photos and screenshots**: your own tool dashboards, real results
- **Dates and timelines**: "In March 2025, I implemented this strategy, and here are the 6-month results"
- **Documented errors and failures**: proves real experience (no one succeeds at everything on the first try)

**Formats that signal experience**:
- "I tested X for Y months"
- "Here's what I've learned in [field] over [N] years"
- "Client case: [industry], results achieved in [time]"

**What Google depreciates**: content generated without real experience (syntheses of other articles, 100% AI content without expert human oversight).

## Strengthening Expertise

### Detailed Author Pages

Each author must have a dedicated page with:
- Detailed biography (education, experience)
- Links to third-party profiles (LinkedIn, Twitter, publications)
- Clearly defined specialty
- Number of published articles
- Real photo

Schema Author example:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Richard Cohen",
  "jobTitle": "SEO Consultant",
  "description": "SEO expert for 8 years, specializing in technical SEO and content strategy.",
  "url": "https://seo-true.com/auteur/richard-cohen",
  "sameAs": [
    "https://www.linkedin.com/in/richard-cohen"
  ]
}
```

### Content Accuracy and Depth

- Cite primary sources (studies, official reports, Google Documentation)
- Regularly update articles (add `dateModified` in schema)
- Cover topics in depth rather than superficially
- Address nuances and edge cases

## Strengthening Authoritativeness

Authority is built through **external recognition**.

### Quality Backlinks

Inbound links from authoritative sites in your sector are the most powerful authority signal.

Strategies:
- **Guest posting** on industry publications → [Guest Posting Guide](/blog/guest-posting-guide-complet-pour-obtenir-des-backlinks-da40-en-2026)
- **Digital PR**: press releases picked up by media
- **Original research**: publish unique data → other sites naturally cite you
- **Free tools**: create useful tools that generate organic links

### Unlinked Brand Mentions

Google detects mentions of your brand even without links. Frequent mentions on authoritative sites strengthen your authority.

**Tactic**: set up a Google Alert for your brand name. Contact sites that mention you without a link to request the link addition.

## Strengthening Trustworthiness

Trust is the most important dimension according to Google's guidelines.

### Technical Trust Signals

- **HTTPS**: mandatory (HTTP = SEO penalty + Chrome warning)
- **Valid SSL certificate**: check expiration date
- **No malicious popups** or deceptive advertising

### Editorial Transparency

- **About page**: who you are, what is your mission
- **Privacy policy** compliant with GDPR/CCPA
- **Legal notices** complete and accessible
- **Contact** information accessible
- **Corrections and updates** documented in articles

### Affiliate and Partnership Policy

Clearly disclose:
- Affiliate links (`rel="sponsored"`)
- Sponsored articles
- Commercial partnerships

Google penalizes sites that don't disclose these partnerships.

## E-E-A-T and AI Content

Since the HCU 2023–2024 updates, Google has clearly signaled that low-quality AI content is downranked.

**What is acceptable**:
- AI content reviewed, enriched, and validated by a human expert
- Addition of real experiences and original examples
- Signed by an identified author with verifiable expertise

**What is penalized**:
- 100% AI content published without review
- Generic content without added value
- Inaccurate or unverified facts
- No identified author on YMYL topics

Related resource: [ChatGPT and SEO Guide](/blog/chatgpt-et-seo-comment-utiliser-lia-pour-le-referencement)

## E-E-A-T Action Plan

**Month 1**: foundations
- Create/improve author pages
- Implement schema Person + Organization
- Verify HTTPS + legal notices + privacy policy

**Months 2–3**: content
- Audit your 20 highest-traffic articles → add real experience
- Update articles older than 12 months
- Document concrete cases with measurable results

**Months 4–6**: authority
- Launch a guest posting campaign (target: 5 DA50+ links)
- Publish an original study in your field
- Optimize LinkedIn and Twitter profiles

## FAQ: E-E-A-T

**Is E-E-A-T a direct ranking factor?**
No, it's not a variable in the PageRank algorithm. It's an evaluation framework. But the signals that compose E-E-A-T (backlinks, quality content, author authority) are ranking factors.

**How to improve E-E-A-T quickly?**
The most effective quick win: create detailed author pages with Person schema. The impact on YMYL article rankings can be visible within 4–8 weeks.

**Can AI content have good E-E-A-T?**
Yes, if a human expert validates it, enriches it with real experience, and signs it with verifiable credentials.
"""

articles = [
    {
        "id": 258,
        "title": "Référencement Local : Guide Complet SEO Local 2026",
        "category": "seo",
        "status": "published",
        "lang": "fr",
        "keywords": ["référencement local", "seo local", "google business profile", "citations locales", "local pack"],
        "meta": "Référencement local 2026 : comment apparaître dans le Local Pack Google, optimiser votre Google Business Profile, obtenir des avis et construire des citations locales.",
        "image": "/images/blog/referencement-local-guide-complet-2026.jpg",
        "body": P16,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Combien de temps pour apparaître dans le Local Pack ?", "a": "En moyenne 2 à 6 mois selon la concurrence. Sur des marchés peu disputés, des résultats sont visibles dès 4-8 semaines."},
            {"q": "Peut-on faire du SEO local sans boutique physique ?", "a": "Oui, avec un profil Google 'Zone de service' sans adresse publique. Moins efficace qu'une adresse physique mais fonctionnel."},
            {"q": "Le référencement local fonctionne-t-il sans site web ?", "a": "Partiellement. Un profil GBP seul peut apparaître dans le Local Pack, mais un site web multiplie la surface de ciblage."}
        ]
    },
    {
        "id": 259,
        "title": "Core Web Vitals : Guide Complet pour Améliorer l'Expérience Utilisateur 2026",
        "category": "seo-technique",
        "status": "published",
        "lang": "fr",
        "keywords": ["core web vitals", "lcp", "inp", "cls", "page experience", "vitesse chargement seo"],
        "meta": "Core Web Vitals 2026 : comprendre et optimiser LCP, INP et CLS. Outils de mesure, corrections pratiques et impact sur le ranking Google.",
        "image": "/images/blog/core-web-vitals-guide-complet-2026.jpg",
        "body": P17,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Les Core Web Vitals impactent-ils directement le ranking ?", "a": "Oui, mais c'est un facteur de départage. À contenu équivalent, les pages avec de meilleurs CWV seront favorisées."},
            {"q": "Comment améliorer les CWV sur WordPress ?", "a": "Plugins recommandés : WP Rocket, Imagify (WebP), Autoptimize (CSS/JS), WP-Optimize (cache). Thème léger : GeneratePress ou Kadence."},
            {"q": "Mon site a de bons scores Lighthouse mais de mauvais CWV. Pourquoi ?", "a": "Lighthouse simule des conditions de laboratoire. Le CrUX mesure vos vrais visiteurs sur leurs vrais appareils."}
        ]
    },
    {
        "id": 260,
        "title": "Données Structurées : Guide Schema Markup SEO 2026",
        "category": "seo-technique",
        "status": "published",
        "lang": "fr",
        "keywords": ["données structurées", "schema markup", "rich snippets", "json-ld", "schema.org"],
        "meta": "Données structurées et schema markup 2026 : les types les plus impactants (FAQPage, Article, Product), implémentation JSON-LD et mesure de l'impact sur les rich snippets.",
        "image": "/images/blog/donnees-structurees-schema-markup-seo-2026.jpg",
        "body": P18,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Google affiche-t-il toujours les rich snippets si le schema est correct ?", "a": "Non. Google décide souverainement. Le schema correct est nécessaire mais pas suffisant."},
            {"q": "Peut-on baliser un contenu non visible sur la page ?", "a": "Non. Google pénalise le schema qui ne correspond pas au contenu visible."},
            {"q": "Combien de types de schema peut-on combiner ?", "a": "Autant que nécessaire. Article + FAQPage + BreadcrumbList + Author sur la même page est parfaitement valide."}
        ]
    },
    {
        "id": 261,
        "title": "SEO Mobile : Guide Complet Mobile-First Indexing 2026",
        "category": "seo-technique",
        "status": "published",
        "lang": "fr",
        "keywords": ["seo mobile", "mobile-first indexing", "responsive design", "vitesse mobile", "ux mobile"],
        "meta": "SEO mobile 2026 : tout sur le Mobile-First Indexing de Google, responsive design, parité de contenu, vitesse mobile et UX. Checklist complète.",
        "image": "/images/blog/seo-mobile-guide-complet-mobile-first-indexing-2026.jpg",
        "body": P19,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Mon site WordPress est-il automatiquement mobile-friendly ?", "a": "Pas nécessairement. Tout dépend du thème. Testez avec l'outil Google. Les thèmes modernes sont responsive par défaut."},
            {"q": "Faut-il un site séparé pour mobile (m.site.com) ?", "a": "Non. Cette approche est fortement déconseillée. Elle crée des problèmes de canonical et double la charge de maintenance."},
            {"q": "Le trafic mobile représente quelle part du trafic global ?", "a": "En France, environ 60-65 % du trafic web provient de mobile en 2026."}
        ]
    },
    {
        "id": 262,
        "title": "E-E-A-T Google : Comment Construire votre Autorité SEO en 2026",
        "category": "strategie-seo",
        "status": "published",
        "lang": "fr",
        "keywords": ["e-e-a-t", "eat google", "autorité seo", "expertise google", "ymyl", "trustworthiness"],
        "meta": "E-E-A-T Google 2026 : comprendre Expérience, Expertise, Autorité et Confiance. Comment optimiser chaque dimension pour améliorer votre ranking, surtout sur les sujets YMYL.",
        "image": "/images/blog/e-e-a-t-google-autorite-seo-2026.jpg",
        "body": P20,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "E-E-A-T est-il un facteur de ranking direct ?", "a": "Non, ce n'est pas une variable dans l'algorithme PageRank. C'est un cadre d'évaluation. Mais les signaux qui le composent sont des facteurs de ranking."},
            {"q": "Comment améliorer son E-E-A-T rapidement ?", "a": "La quick win la plus efficace : créer des pages auteur détaillées avec schema Person. L'impact peut être visible en 4-8 semaines."},
            {"q": "Le contenu IA peut-il avoir un bon E-E-A-T ?", "a": "Oui, si un expert humain le valide, l'enrichit de son expérience réelle et signe l'article avec ses credentials vérifiables."}
        ]
    },
    # EN translations
    {
        "id": 263,
        "title": "Local SEO: Complete Guide 2026 — Strategy, Citations & Google Business",
        "category": "seo",
        "status": "published",
        "lang": "en",
        "keywords": ["local seo", "google business profile", "local pack", "citations", "local search ranking"],
        "meta": "Local SEO 2026: how to rank in Google's Local Pack, optimize your Google Business Profile, get reviews, and build local citations. Complete guide with checklist.",
        "image": "/images/blog/local-seo-complete-guide-2026.jpg",
        "body": E16,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "How long does it take to appear in the Local Pack?", "a": "On average 2 to 6 months depending on competition. In low-competition markets, results can appear within 4–8 weeks."},
            {"q": "Can I do local SEO without a physical location?", "a": "Yes, with a Google 'Service Area Business' profile without a public address. Less effective than a physical address but fully functional."},
            {"q": "Do negative reviews destroy local SEO?", "a": "No, provided you respond professionally. An overall 4.2 rating with thoughtful responses outperforms a 5.0 with no engagement."}
        ]
    },
    {
        "id": 264,
        "title": "Core Web Vitals: Complete Guide to Optimizing User Experience 2026",
        "category": "technical-seo",
        "status": "published",
        "lang": "en",
        "keywords": ["core web vitals", "lcp", "inp", "cls", "page experience", "page speed seo"],
        "meta": "Core Web Vitals 2026: understand and optimize LCP, INP, and CLS. Measurement tools, practical fixes, and ranking impact explained.",
        "image": "/images/blog/core-web-vitals-complete-guide-2026.jpg",
        "body": E17,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Do Core Web Vitals directly impact ranking?", "a": "Yes, but as a tiebreaker. With equivalent content, pages with better CWV will be favored. Impact varies by market competitiveness."},
            {"q": "How to improve CWV on WordPress?", "a": "Recommended plugins: WP Rocket, Imagify (WebP), Autoptimize (CSS/JS), WP-Optimize (cache). Lightweight theme: GeneratePress or Kadence."},
            {"q": "My Lighthouse score is good but field CWV are bad. Why?", "a": "Lighthouse simulates lab conditions. CrUX measures your actual visitors on their actual devices."}
        ]
    },
    {
        "id": 265,
        "title": "Structured Data: Complete Schema Markup SEO Guide 2026",
        "category": "technical-seo",
        "status": "published",
        "lang": "en",
        "keywords": ["structured data", "schema markup", "rich snippets", "json-ld", "schema.org seo"],
        "meta": "Structured data & schema markup 2026: most impactful types (FAQPage, Article, Product), JSON-LD implementation, and measuring rich snippet impact.",
        "image": "/images/blog/structured-data-schema-markup-seo-guide-2026.jpg",
        "body": E18,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Will Google always display rich snippets if schema is correct?", "a": "No. Google decides sovereignly. Correct schema is necessary but not sufficient."},
            {"q": "Can I mark up content not visible on the page?", "a": "No. Google penalizes schema that doesn't match visible content (schema spam)."},
            {"q": "How many schema types can be combined on one page?", "a": "As many as needed. Article + FAQPage + BreadcrumbList + Author on the same page is perfectly valid."}
        ]
    },
    {
        "id": 266,
        "title": "Mobile SEO: Complete Guide to Mobile-First Indexing 2026",
        "category": "technical-seo",
        "status": "published",
        "lang": "en",
        "keywords": ["mobile seo", "mobile-first indexing", "responsive design", "mobile page speed", "mobile ux"],
        "meta": "Mobile SEO 2026: everything on Google's Mobile-First Indexing, responsive design, content parity, mobile speed, and UX. Complete checklist included.",
        "image": "/images/blog/mobile-seo-complete-guide-2026.jpg",
        "body": E19,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Is my WordPress site automatically mobile-friendly?", "a": "Not necessarily. It depends on the theme. Test with Google's tool. Modern themes are responsive by default."},
            {"q": "Should I have a separate mobile site (m.site.com)?", "a": "No. This approach is strongly discouraged. Use responsive design instead."},
            {"q": "What percentage of traffic comes from mobile?", "a": "Globally, approximately 60-65% of web traffic comes from mobile devices in 2026."}
        ]
    },
    {
        "id": 267,
        "title": "E-E-A-T Google: How to Build Your SEO Authority in 2026",
        "category": "seo-strategy",
        "status": "published",
        "lang": "en",
        "keywords": ["e-e-a-t", "eat google seo", "seo authority", "google expertise", "ymyl seo", "trustworthiness seo"],
        "meta": "E-E-A-T Google 2026: understand Experience, Expertise, Authoritativeness, and Trustworthiness. How to optimize each dimension to improve your ranking, especially on YMYL topics.",
        "image": "/images/blog/e-e-a-t-google-seo-authority-2026.jpg",
        "body": E20,
        "date": "2026-05-18",
        "views": 0,
        "faq": [
            {"q": "Is E-E-A-T a direct ranking factor?", "a": "No, it's not an algorithm variable. It's an evaluation framework. But the signals composing it (backlinks, quality content) are ranking factors."},
            {"q": "How to improve E-E-A-T quickly?", "a": "The most effective quick win: create detailed author pages with Person schema. Impact on YMYL rankings visible within 4–8 weeks."},
            {"q": "Can AI content have good E-E-A-T?", "a": "Yes, if a human expert validates it, enriches it with real experience, and signs it with verifiable credentials."}
        ]
    }
]

out_path = os.path.join(os.path.dirname(__file__), "..", "lib", "article-batch4.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(articles, f, ensure_ascii=False, indent=2)

print(f"Written {len(articles)} articles to {out_path}")
for a in articles:
    print(f"  {a['id']}: {a['title'][:60]}")
