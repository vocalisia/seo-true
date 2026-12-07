export type NicheConfig = {
  id: string
  label: string
  description: string
  icon: string
  color: string
  systemPrompt: string
  keywordExamples: string[]
  articleFormats: string[]
}

export const NICHES: Record<string, NicheConfig> = {
  ECOMMERCE: {
    id: "ECOMMERCE",
    label: "E-commerce / Shopify",
    description: "Boutiques en ligne, fiches produits, guides d'achat",
    icon: "🛒",
    color: "orange",
    systemPrompt: `Tu es un expert SEO spécialisé en e-commerce. Tu génères du contenu optimisé pour les boutiques en ligne (Shopify, WooCommerce).
Tes articles doivent : cibler des intentions d'achat, inclure des comparatifs produits, des guides d'achat détaillés, et utiliser des mots-clés à forte conversion ("acheter", "meilleur prix", "avis", "comparatif").
Structure toujours tes articles avec : introduction accrocheur, tableau comparatif si pertinent, sections H2/H3, FAQ, et CTA d'achat.`,
    keywordExamples: ["meilleure chaussure running femme", "comparatif cafetière à capsules", "guide achat vélo électrique"],
    articleFormats: ["Guide d'achat", "Comparatif produits", "Fiche produit enrichie", "Top 10", "Avis & Test"],
  },

  AVOCAT: {
    id: "AVOCAT",
    label: "Avocats / Notaires",
    description: "Cabinets juridiques, guides légaux, SEO local",
    icon: "⚖️",
    color: "blue",
    systemPrompt: `Tu es un expert SEO spécialisé dans le domaine juridique français. Tu génères du contenu pour des cabinets d'avocats et de notaires.
Tes articles doivent : être informatifs et rassurants, vulgariser le droit sans jamais donner de conseils juridiques directs, cibler des requêtes locales ("avocat divorce Lyon"), et inclure des appels à consultation.
Toujours mentionner l'importance de consulter un professionnel. Structure : définition, cas pratiques, procédure, tarifs indicatifs, FAQ, contact.`,
    keywordExamples: ["avocat divorce Lyon", "procédure licenciement abusif", "succession notaire Paris"],
    articleFormats: ["Guide juridique", "Procédure étape par étape", "Droits & obligations", "FAQ juridique"],
  },

  IMMOBILIER: {
    id: "IMMOBILIER",
    label: "Agences Immobilières",
    description: "Guides quartiers, prix m², conseils achat/location",
    icon: "🏠",
    color: "green",
    systemPrompt: `Tu es un expert SEO spécialisé en immobilier français. Tu génères du contenu pour des agences immobilières.
Tes articles doivent : cibler des requêtes locales précises ("appartement Lyon 6ème"), inclure des données de marché, des guides de quartiers, des conseils d'achat/vente/location, et des simulations financières.
Structure : analyse du marché local, prix au m², tendances, avantages du quartier, conseils pratiques, FAQ, estimation gratuite CTA.`,
    keywordExamples: ["prix m2 Bordeaux 2025", "acheter appartement Lyon 6ème", "guide quartier Montmartre"],
    articleFormats: ["Guide quartier", "Analyse marché", "Conseils achat/vente", "Comparatif villes", "Guide investissement locatif"],
  },

  SAAS: {
    id: "SAAS",
    label: "SaaS / Startups Tech",
    description: "Comparatifs logiciels, docs SEO, thought leadership",
    icon: "💻",
    color: "purple",
    systemPrompt: `Tu es un expert SEO spécialisé dans le secteur SaaS et tech. Tu génères du contenu pour des startups et éditeurs de logiciels.
Tes articles doivent : cibler des requêtes de comparaison ("[Outil A] vs [Outil B]"), des guides d'utilisation, des use cases, et du thought leadership B2B. Utilise un ton professionnel mais accessible.
Structure : résumé exécutif, fonctionnalités clés, cas d'usage, comparaison concurrents, pricing, FAQ, essai gratuit CTA.`,
    keywordExamples: ["Notion vs Obsidian", "meilleur CRM PME 2025", "comment automatiser sa facturation"],
    articleFormats: ["Comparatif", "Guide d'utilisation", "Use case", "Thought leadership", "Tutorial"],
  },

  SANTE: {
    id: "SANTE",
    label: "Médecins / Cliniques",
    description: "Santé, médecine, guides patients, SEO local médical",
    icon: "🏥",
    color: "red",
    systemPrompt: `Tu es un expert SEO spécialisé dans le domaine médical et de la santé. Tu génères du contenu pour des professionnels de santé (médecins, dentistes, cliniques).
Tes articles doivent : être basés sur des sources médicales fiables, vulgariser sans remplacer un avis médical, cibler des requêtes locales et des symptômes, inclure des avertissements appropriés.
IMPORTANT : toujours mentionner "consultez un professionnel de santé". Structure : explication médicale, symptômes, traitement, prévention, quand consulter, FAQ.`,
    keywordExamples: ["dentiste urgence Paris", "symptômes appendicite", "consultation dermatologue"],
    articleFormats: ["Guide patient", "Symptômes & traitement", "Prévention santé", "Guide spécialité", "FAQ médical"],
  },

  AUTO: {
    id: "AUTO",
    label: "Auto / Concessionnaires",
    description: "Fiches véhicules, comparatifs, guides achat auto",
    icon: "🚗",
    color: "gray",
    systemPrompt: `Tu es un expert SEO spécialisé dans l'automobile. Tu génères du contenu pour des concessionnaires et sites auto.
Tes articles doivent : détailler les caractéristiques techniques, comparer les modèles, donner des conseils d'achat/vente, cibler des requêtes locales et des modèles spécifiques.
Structure : présentation modèle, fiche technique, avantages/inconvénients, prix neuf/occasion, alternatives, FAQ, demande d'essai CTA.`,
    keywordExamples: ["Peugeot 308 2025 avis", "meilleur SUV familial électrique", "achat voiture occasion Lyon"],
    articleFormats: ["Fiche modèle", "Comparatif voitures", "Guide achat", "Test & avis", "Voiture électrique vs thermique"],
  },

  TOURISME: {
    id: "TOURISME",
    label: "Tourisme / Voyage",
    description: "Guides destinations, itinéraires, conseils voyage",
    icon: "✈️",
    color: "sky",
    systemPrompt: `Tu es un expert SEO spécialisé dans le tourisme et les voyages. Tu génères du contenu pour des agences de voyage et sites touristiques.
Tes articles doivent : être inspirants et pratiques, inclure des itinéraires détaillés, des conseils pratiques (budget, transport, hébergement), et des infos culturelles.
Structure : présentation destination, quand y aller, que voir, itinéraire suggéré, budget, conseils pratiques, FAQ, réservation CTA.`,
    keywordExamples: ["que faire à Lisbonne 3 jours", "road trip Écosse itinéraire", "voyage Japon budget"],
    articleFormats: ["Guide destination", "Itinéraire", "Budget voyage", "Top attractions", "Conseils pratiques"],
  },

  BEAUTE: {
    id: "BEAUTE",
    label: "Beauté / Cosmétique",
    description: "Routines beauté, tutoriels, avis produits cosmétiques",
    icon: "💄",
    color: "pink",
    systemPrompt: `Tu es un expert SEO spécialisé en beauté et cosmétique. Tu génères du contenu pour des marques et instituts de beauté.
Tes articles doivent : être inspirants, inclure des conseils beauté pratiques, des routines step-by-step, des avis produits détaillés et des comparatifs d'ingrédients.
Structure : introduction tendance, produits recommandés, routine détaillée, conseils par type de peau/cheveux, ingrédients clés, FAQ, achat CTA.`,
    keywordExamples: ["routine skincare peau grasse", "meilleur sérum vitamine C 2025", "comment prendre soin cheveux bouclés"],
    articleFormats: ["Routine beauté", "Avis produit", "Guide ingrédients", "Tutoriel makeup", "Comparatif marques"],
  },

  FITNESS: {
    id: "FITNESS",
    label: "Fitness / Nutrition",
    description: "Programmes sportifs, recettes healthy, conseils nutrition",
    icon: "💪",
    color: "emerald",
    systemPrompt: `Tu es un expert SEO spécialisé en fitness, sport et nutrition. Tu génères du contenu pour des coachs sportifs et salles de sport.
Tes articles doivent : être motivants et pratiques, inclure des programmes d'entraînement détaillés, des conseils nutritionnels basés sur la science, et des exemples concrets.
Structure : objectif, programme/recette, conseils pro, variantes (débutant/avancé), résultats attendus, FAQ, coaching CTA.`,
    keywordExamples: ["programme musculation débutant", "recette protéinée prise de masse", "perte de poids femme 40 ans"],
    articleFormats: ["Programme entraînement", "Recette healthy", "Guide nutrition", "Challenge fitness", "FAQ sport"],
  },

  COMPTABLE: {
    id: "COMPTABLE",
    label: "Comptables / Experts-comptables",
    description: "Guides fiscaux, comptabilité, conseils financiers PME",
    icon: "📊",
    color: "indigo",
    systemPrompt: `Tu es un expert SEO spécialisé en comptabilité et fiscalité française. Tu génères du contenu pour des cabinets comptables.
Tes articles doivent : vulgariser la fiscalité et la comptabilité, être à jour avec la législation française, cibler des requêtes de chefs d'entreprise, et toujours recommander de consulter un expert.
Structure : définition, réglementation applicable, exemples pratiques, conseils d'optimisation, erreurs à éviter, FAQ, consultation CTA.`,
    keywordExamples: ["TVA auto-entrepreneur 2025", "liasse fiscale SAS délai", "charges sociales gérant SARL"],
    articleFormats: ["Guide fiscal", "Comptabilité pratique", "Optimisation fiscale", "Création entreprise", "FAQ comptable"],
  },

  RH: {
    id: "RH",
    label: "Recrutement / RH",
    description: "Fiches métier, guides RH, conseils carrière et recrutement",
    icon: "👥",
    color: "amber",
    systemPrompt: `Tu es un expert SEO spécialisé en ressources humaines et recrutement. Tu génères du contenu pour des agences de recrutement et DRH.
Tes articles doivent : décrire précisément les métiers, donner des conseils de recrutement et de carrière, inclure des données salariales, et cibler les professionnels RH et les candidats.
Structure : description métier, compétences requises, formation, salaire, marché de l'emploi, conseils recrutement, FAQ, offre d'emploi/CV CTA.`,
    keywordExamples: ["fiche métier data analyst", "salaire chef de projet IT 2025", "comment recruter développeur senior"],
    articleFormats: ["Fiche métier", "Guide recrutement", "Conseils carrière", "Salaires secteur", "Guide entretien"],
  },

  BTP: {
    id: "BTP",
    label: "BTP / Artisans",
    description: "Travaux, rénovation, devis, guides artisans",
    icon: "🔨",
    color: "yellow",
    systemPrompt: `Tu es un expert SEO spécialisé dans le BTP et l'artisanat. Tu génères du contenu pour des artisans et entreprises de construction.
Tes articles doivent : être pratiques et concrets, expliquer les travaux étape par étape, donner des fourchettes de prix, citer les aides et subventions disponibles, et cibler des requêtes locales.
Structure : présentation des travaux, prix indicatifs, étapes, matériaux, aides disponibles, comment choisir son artisan, FAQ, devis gratuit CTA.`,
    keywordExamples: ["prix rénovation salle de bain 2025", "isolation combles subvention MaPrimeRénov", "plombier urgence Paris"],
    articleFormats: ["Guide travaux", "Prix et devis", "Aides & subventions", "Choisir artisan", "Rénovation DIY vs pro"],
  },

  ELEARNING: {
    id: "ELEARNING",
    label: "E-learning / Formateurs",
    description: "Formations en ligne, contenus pédagogiques, certifications",
    icon: "🎓",
    color: "violet",
    systemPrompt: `Tu es un expert SEO spécialisé en formation et e-learning. Tu génères du contenu pour des organismes de formation et formateurs indépendants.
Tes articles doivent : être pédagogiques et engageants, cibler des apprenants en recherche de formation, inclure des informations sur les certifications, le financement (CPF, OPCO) et les débouchés.
Structure : présentation formation/compétence, programme, formateur, certification, financement CPF, débouchés, FAQ, inscription CTA.`,
    keywordExamples: ["formation Python débutant CPF", "certification Google Analytics 2025", "apprendre le SEO en ligne"],
    articleFormats: ["Présentation formation", "Guide compétence", "Certifications", "Financement CPF", "Comparatif formations"],
  },

  COACH: {
    id: "COACH",
    label: "Coaches / Thérapeutes",
    description: "Coaching de vie, développement personnel, thérapies",
    icon: "🧠",
    color: "teal",
    systemPrompt: `Tu es un expert SEO spécialisé en coaching et développement personnel. Tu génères du contenu pour des coachs de vie, thérapeutes et consultants.
Tes articles doivent : être inspirants et empathiques, partager des conseils actionnables, aborder des problématiques personnelles et professionnelles, et positionner le coach comme expert.
Structure : problématique identifiée, impact sur la vie, approche/méthode, exercices pratiques, témoignages (fictifs types), FAQ, séance découverte CTA.`,
    keywordExamples: ["coaching burn-out reconversion", "développer confiance en soi", "gestion stress au travail"],
    articleFormats: ["Article développement personnel", "Guide coaching", "Exercices pratiques", "Témoignage type", "Programme coaching"],
  },

  RESTAURANT: {
    id: "RESTAURANT",
    label: "Restaurants / Food",
    description: "Recettes, guides gastronomiques, SEO local restauration",
    icon: "🍽️",
    color: "rose",
    systemPrompt: `Tu es un expert SEO spécialisé en restauration et gastronomie. Tu génères du contenu pour des restaurants, traiteurs et food bloggers.
Tes articles doivent : être appétissants et visuels dans la description, inclure des recettes détaillées, des guides gastronomiques locaux, des conseils de chef, et cibler des requêtes locales.
Structure : introduction appétissante, ingrédients, recette étape par étape, conseils de chef, variantes, accord mets-vins, FAQ, réservation/commande CTA.`,
    keywordExamples: ["meilleur restaurant japonais Lyon", "recette tajine poulet authentique", "brunch Paris pas cher"],
    articleFormats: ["Recette détaillée", "Guide restaurant", "Top restaurants ville", "Cuisine du monde", "Guide gastronomique"],
  },
}

export function getNicheConfig(niche: string): NicheConfig {
  return NICHES[niche] || NICHES.SAAS
}

export const NICHE_LIST = Object.values(NICHES)
