// Mock data for Néomark Agency website

export const agencyInfo = {
  name: "Néomark_Agency",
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
    title: "Création de Sites Web",
    description: "Sites web sur mesure, responsives et optimisés SEO pour convertir vos visiteurs en clients.",
    icon: "globe",
    features: ["Design responsive", "Optimisation SEO", "Interface admin", "Support technique"],
    price: "À partir de 1 200€",
    duration: "2-4 semaines"
  },
  {
    id: 2,
    title: "Publicités Meta & Google",
    description: "Campagnes publicitaires ciblées sur Facebook, Instagram et Google pour maximiser votre ROI.",
    icon: "target",
    features: ["Ciblage précis", "Création visuelle", "Optimisation ROI", "Rapports détaillés"],
    price: "À partir de 800€/mois",
    duration: "Campaign continue"
  },
  {
    id: 3,
    title: "SEO & Référencement",
    description: "Améliorez votre visibilité sur Google et attirez plus de clients qualifiés.",
    icon: "search",
    features: ["Audit SEO", "Optimisation technique", "Content marketing", "Link building"],
    price: "À partir de 600€/mois",
    duration: "3-6 mois"
  },
  {
    id: 4,
    title: "Gestion Réseaux Sociaux",
    description: "Développez votre présence sur les réseaux sociaux avec du contenu engageant.",
    icon: "share2",
    features: ["Stratégie content", "Création visuels", "Community management", "Analytics"],
    price: "À partir de 500€/mois",
    duration: "Gestion continue"
  },
  {
    id: 5,
    title: "Email Marketing",
    description: "Créez des campagnes email personnalisées pour fidéliser et convertir vos prospects.",
    icon: "mail",
    features: ["Templates design", "Segmentation", "Automatisation", "A/B testing"],
    price: "À partir de 300€/mois",
    duration: "Campaign continue"
  },
  {
    id: 6,
    title: "Analytics & Reporting",
    description: "Suivez et analysez vos performances digitales avec des rapports détaillés.",
    icon: "barChart3",
    features: ["Dashboard custom", "KPI tracking", "Rapports mensuels", "Recommandations"],
    price: "À partir de 200€/mois",
    duration: "Suivi continu"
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