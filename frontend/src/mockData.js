// Mock data for Néomark Agency logo and branding

export const brandData = {
  agency: {
    name: "Néomark Agency",
    tagline: "Marketing Digital & Automatisation",
    description: "Experts en création de sites web, publicités Meta, génération de leads et automatisation des tâches business."
  },
  
  logo: {
    primary: {
      name: "Logo Principal",
      svg: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <circle cx="25" cy="30" r="20" fill="url(#logoGradient)" />
        <path d="M15 25 L25 35 L35 20" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="55" y="25" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="bold" fill="#1e293b">Néomark</text>
        <text x="55" y="42" fontFamily="Inter, sans-serif" fontSize="12" fill="#64748b">AGENCY</text>
      </svg>`,
      description: "Version principale avec dégradé"
    },
    
    variations: [
      {
        name: "Version Monochrome",
        svg: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
          <circle cx="25" cy="30" r="20" fill="#1e293b" />
          <path d="M15 25 L25 35 L35 20" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="55" y="25" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="bold" fill="#1e293b">Néomark</text>
          <text x="55" y="42" fontFamily="Inter, sans-serif" fontSize="12" fill="#64748b">AGENCY</text>
        </svg>`,
        description: "Version en noir pour impressions"
      },
      
      {
        name: "Version Inversée",
        svg: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="60" fill="#1e293b" rx="8"/>
          <circle cx="25" cy="30" r="20" fill="white" />
          <path d="M15 25 L25 35 L35 20" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="55" y="25" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="bold" fill="white">Néomark</text>
          <text x="55" y="42" fontFamily="Inter, sans-serif" fontSize="12" fill="#94a3b8">AGENCY</text>
        </svg>`,
        description: "Version pour fonds sombres"
      }
    ]
  },
  
  colorPalette: {
    primary: {
      name: "Couleurs Principales",
      colors: [
        { name: "Indigo Principal", hex: "#6366f1", rgb: "rgb(99, 102, 241)", usage: "Boutons primaires, CTA" },
        { name: "Violet Accent", hex: "#8b5cf6", rgb: "rgb(139, 92, 246)", usage: "Accents, liens" },
        { name: "Slate Foncé", hex: "#1e293b", rgb: "rgb(30, 41, 59)", usage: "Textes principaux" },
        { name: "Slate Moyen", hex: "#64748b", rgb: "rgb(100, 116, 139)", usage: "Textes secondaires" }
      ]
    },
    
    secondary: {
      name: "Couleurs Secondaires",
      colors: [
        { name: "Emerald", hex: "#10b981", rgb: "rgb(16, 185, 129)", usage: "Succès, confirmations" },
        { name: "Orange", hex: "#f59e0b", rgb: "rgb(245, 158, 11)", usage: "Alertes, warnings" },
        { name: "Rose", hex: "#ec4899", rgb: "rgb(236, 72, 153)", usage: "Highlights, promotions" },
        { name: "Cyan", hex: "#06b6d4", rgb: "rgb(6, 182, 212)", usage: "Informations, liens" }
      ]
    },
    
    neutral: {
      name: "Neutres",
      colors: [
        { name: "Blanc", hex: "#ffffff", rgb: "rgb(255, 255, 255)", usage: "Fonds, cartes" },
        { name: "Gris Clair", hex: "#f8fafc", rgb: "rgb(248, 250, 252)", usage: "Arrière-plans" },
        { name: "Gris Moyen", hex: "#e2e8f0", rgb: "rgb(226, 232, 240)", usage: "Bordures" },
        { name: "Gris Foncé", hex: "#334155", rgb: "rgb(51, 65, 85)", usage: "Textes" }
      ]
    }
  },
  
  mockups: [
    {
      type: "Carte de Visite",
      description: "Carte de visite recto-verso professionnelle",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=250&fit=crop"
    },
    {
      type: "En-tête Email",
      description: "Template d'email professionnel",
      image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=250&fit=crop"
    },
    {
      type: "Site Web",
      description: "Page d'accueil responsive",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
      type: "Réseaux Sociaux",
      description: "Templates pour Meta et LinkedIn",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop"
    }
  ]
};