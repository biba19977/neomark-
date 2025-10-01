// Mock data for Néomark Agency website

export const agencyInfo = {
  name: "NEOMARK AGENCY",
  tagline: "Votre Partenaire Digital de Confiance",
  description: "Agence digitale spécialisée dans la création de sites web, le marketing digital et l'automatisation intelligente pour propulser votre entreprise vers le succès.",
  
  contact: {
    email: "contact@neomark-agency.com",
    phone: "+33 1 23 45 67 89",
    whatsapp: "+33 6 12 34 56 78",
    address: "123 Avenue de l'Innovation, 75001 Paris",
    hours: "Lun-Ven: 9h-18h",
    socialMedia: {
      linkedin: "https://linkedin.com/company/neomark-agency",
      instagram: "https://instagram.com/neomark.agency",
      facebook: "https://facebook.com/neomarkagency"
    }
  },

  stats: {
    projects: "200+",
    clients: "150+",
    experience: "5+",
    satisfaction: "98%"
  }
};

export const basicServices = [
  {
    id: 1,
    title: "PACK ESSENTIAL",
    description: "Création complète du site internet vitrine avec optimisation SEO basique et hébergement sécurisé.",
    icon: "globe",
    features: [
      "Création complète du site internet vitrine (jusqu'à 5 pages)",
      "Achat et configuration du nom de domaine",
      "Mise en place d'un hébergement sécurisé (serveur rapide et fiable)",
      "Intégration d'un certificat SSL (HTTPS)",
      "Système de sauvegarde automatique du site",
      "Rédaction de contenu optimisé pour le référencement",
      "Intégration de mots-clés pertinents",
      "Optimisation des balises (titres, meta, Hn)",
      "Suivi mensuel basique du référencement"
    ],
    price: "145€/mois",
    duration: "Service continu"
  },
  {
    id: 2,
    title: "PACK STRATEGY",
    description: "Tout le contenu du Pack Essential avec SEO & Référencement avancé et optimisé.",
    icon: "search",
    features: [
      "Tout le contenu du Pack Essential",
      "Analyse concurrentielle avec nos logiciels experts",
      "Étude de mots-clés à fort potentiel",
      "Optimisation technique (vitesse, indexation, maillage interne)",
      "Création de backlinks de qualité",
      "Suivi et reporting détaillé de la performance SEO",
      "Audit SEO mensuel complet",
      "Stratégie de contenu SEO personnalisée",
      "Tracking des positions et ROI"
    ],
    price: "235€/mois",
    duration: "Service continu"
  },
  {
    id: 3,
    title: "PACK ADVANCE",
    description: "Mise en place et gestion complète d'une campagne Google Ads optimisée pour maximiser votre ROI.",
    icon: "target",
    features: [
      "Mise en place et gestion d'une campagne Google Ads",
      "Création des annonces (textes + extensions)",
      "Configuration du compte Google Ads et suivi des conversions",
      "Optimisation de la campagne (CPC, ciblage, mots-clés)",
      "Recherche de mots-clés stratégiques",
      "A/B testing des annonces",
      "Rapports de performance détaillés",
      "Ajustements budgétaires optimisés",
      "Support et conseils personnalisés"
    ],
    price: "245€",
    duration: "Mise en place",
    note: "⚠️ Hors budget publicitaire (à la charge du client)"
  },
  {
    id: 4,
    title: "PACK ORGANIC",
    description: "Création et gestion d'un compte Instagram professionnel avec identité visuelle cohérente. 245€ pour 4 posts par mois et 450€ pour 8 posts mensuels.",
    icon: "share2",
    features: [
      "Création et configuration d'un compte Instagram professionnel",
      "Élaboration d'une identité visuelle cohérente (charte graphique adaptée au feed)",
      "Rédaction et publication de posts professionnels",
      "Création de visuels professionnels (images, carrousels, mini-vidéos)",
      "Optimisation des descriptions avec hashtags ciblés",
      "Animation de la communauté (engagement basique)",
      "Planification de contenu mensuel",
      "Analyse des performances et insights",
      "Conseils stratégiques pour l'engagement"
    ],
    price: "À partir de 245€ *",
    priceDetails: "245€ pour 4 posts • 450€ pour 8 posts mensuels",
    duration: "Service mensuel"
  },
  {
    id: 5,
    title: "PACK IMPACT",
    description: "Création et gestion de campagnes publicitaires sur Meta Ads (Facebook & Instagram) pour booster votre visibilité.",
    icon: "target",
    features: [
      "Création et gestion de campagnes publicitaires sur Meta Ads (Facebook & Instagram)",
      "Paramétrage complet du Business Manager",
      "Définition des audiences cibles",
      "Création de visuels et textes publicitaires",
      "Suivi et optimisation de la campagne",
      "Tests A/B des créatives",
      "Retargeting et lookalike audiences",
      "Rapports de performance hebdomadaires",
      "Conseils d'optimisation continue"
    ],
    price: "245€",
    duration: "Mise en place",
    note: "⚠️ Hors budget publicitaire (à la charge du client)"
  },
  {
    id: 6,
    title: "PACK DESIGN",
    description: "Création d'un logo professionnel unique avec charte graphique complète pour votre identité de marque.",
    icon: "barChart3",
    features: [
      "Création d'un logo professionnel unique",
      "Palette de couleurs personnalisée",
      "Typographies officielles", 
      "Règles d'utilisation du logo",
      "Exemples d'application (site, réseaux sociaux, print)",
      "Dossier livré en différents formats (PNG, JPG, PDF, vectoriel)",
      "Adaptation du design à la direction artistique (DA) de l'entreprise",
      "Manuel d'identité visuelle complet",
      "Support après-livraison inclus"
    ],
    price: "400€",
    duration: "Prestation unique"
  }
];

export const premiumServices = [
  {
    id: 1,
    title: "GENERATION DE LEADS",
    description: "Systèmes avancés de capture et qualification de leads avec IA pour maximiser vos conversions.",
    icon: "users",
    features: [
      "Chatbots intelligents avec IA conversationnelle",
      "Landing pages optimisées pour la conversion",
      "Séquences email automatisées personnalisées",
      "Scoring et qualification automatique des leads",
      "Intégration CRM complète",
      "Rapports prédictifs et analytics avancés"
    ],
    benefits: [
      "Augmentation de 300% des leads qualifiés",
      "Réduction de 70% du temps de qualification",
      "ROI moyen de 450% sur 6 mois"
    ],
    price: "3 495€/mois",
    originalPrice: "3 995€",
    promoText: "(Prix promo jusqu'au 1er janvier 2026)",
    duration: "Setup 2 semaines + gestion continue",
    popular: true
  },
  {
    id: 2,
    title: "Automatisation des Tâches Chronophages",
    description: "Éliminez les tâches répétitives et concentrez-vous sur la croissance avec nos solutions d'automatisation.",
    icon: "zap",
    features: [
      "Automatisation des processus de vente",
      "Gestion automatique des factures et devis",
      "Synchronisation multi-plateformes",
      "Workflows personnalisés selon vos besoins",
      "Notifications intelligentes et alertes",
      "Intégration avec vos outils existants"
    ],
    benefits: [
      "Gain de 20h/semaine par collaborateur",
      "Réduction de 90% des erreurs manuelles",
      "Amélioration de 60% de la productivité"
    ],
    price: "À partir de 1 800€/mois",
    duration: "Setup 3 semaines + maintenance"
  },
  {
    id: 3,
    title: "Solutions IA pour Entreprises",
    description: "Intelligence artificielle sur mesure pour révolutionner vos processus business et prendre une longueur d'avance.",
    icon: "brain",
    features: [
      "Assistants IA personnalisés pour votre secteur",
      "Analyse prédictive des comportements clients",
      "Automatisation du service client avec NLP",
      "Optimisation des prix et stocks par IA",
      "Détection de fraudes et anomalies",
      "Formation et accompagnement de vos équipes"
    ],
    benefits: [
      "Augmentation de 40% de la satisfaction client",
      "Optimisation de 25% des coûts opérationnels",
      "Accélération de 200% des prises de décision"
    ],
    price: "À partir de 3 200€/mois",
    duration: "Setup 4-6 semaines + évolution continue"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    company: "TechStart SAS",
    role: "Directrice Marketing",
    content: "Néomark Agency a transformé notre présence digitale. Leur approche data-driven et leurs solutions d'automatisation nous ont fait gagner un temps précieux.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Marc Dubois",
    company: "InnovCorp",
    role: "CEO",
    content: "Les solutions IA développées par Néomark ont révolutionné notre service client. Un ROI exceptionnel et une équipe à l'écoute.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Claire Rousseau",
    company: "EcoSolutions",
    role: "Responsable Digital",
    content: "Professionnalisme, créativité et résultats au rendez-vous. Je recommande vivement leurs services premium !",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

export const faqs = [
  {
    question: "Combien de temps faut-il pour voir les premiers résultats ?",
    answer: "Les premiers résultats varient selon le service : 2-4 semaines pour un site web, 1-2 mois pour le SEO, et des résultats immédiats pour les campagnes publicitaires. Nos solutions premium montrent des améliorations dès les premières semaines."
  },
  {
    question: "Proposez-vous un suivi après la livraison ?",
    answer: "Absolument ! Nous incluons un support technique, des mises à jour régulières, et un suivi performance dans tous nos services. Nos clients premium bénéficient d'un accompagnement dédié et d'optimisations continues."
  },
  {
    question: "Comment se déroule la mise en place des automatisations ?",
    answer: "Nous commençons par un audit complet de vos processus actuels, puis nous concevons des solutions sur mesure. L'implémentation se fait par étapes avec formation de vos équipes et tests approfondis avant mise en production."
  },
  {
    question: "Vos solutions s'adaptent-elles à toutes les tailles d'entreprise ?",
    answer: "Oui, nous adaptons nos services selon votre taille et budget. Des packages startups aux solutions enterprise, nous avons l'expertise pour accompagner votre croissance à chaque étape."
  }
];

export const certifications = [
  { name: "Google Partner", icon: "🏆" },
  { name: "Meta Business Partner", icon: "🥇" },
  { name: "HubSpot Certified", icon: "⭐" },
  { name: "AWS Advanced", icon: "☁️" }
];