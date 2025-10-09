import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import ScrollReveal from "../components/ScrollReveal";
import { 
  ArrowRight, 
  Calendar,
  User,
  Clock,
  Brain,
  Zap,
  TrendingUp,
  Target,
  BarChart3,
  MessageCircle,
  Settings
} from "lucide-react";

const BlogPage = () => {
  const blogArticles = [
    {
      id: 1,
      title: "Comment l'IA transforme le marketing digital en 2025",
      excerpt: "Découvrez les dernières innovations en intelligence artificielle qui révolutionnent l'automatisation marketing et la génération de leads.",
      content: "L'intelligence artificielle révolutionne le marketing digital en 2025. Les agences marketing IA comme NEOMARK AGENCY utilisent des algorithmes avancés pour l'automatisation marketing, permettant aux entreprises d'optimiser leurs campagnes en temps réel. La génération de leads automatisée grâce à l'IA permet d'identifier les prospects les plus qualifiés avec une précision de 95%. Les chatbots marketing intelligents répondent automatiquement aux questions des visiteurs et qualifient les prospects 24h/24. Le copywriting avec IA génère du contenu personnalisé à grande échelle, adapté à chaque segment de clientèle.",
      author: "Équipe NEOMARK",
      date: "15 Janvier 2025",
      readTime: "5 min",
      category: "Intelligence Artificielle",
      image: "/images/blog/ai-marketing-2025.jpg",
      tags: ["IA Marketing", "Automatisation", "Growth Marketing"]
    },
    {
      id: 2,
      title: "5 automatisations simples pour gagner 10h par semaine",
      excerpt: "Automatisez vos tâches commerciales répétitives et libérez du temps pour vous concentrer sur la stratégie et la croissance.",
      content: "L'automatisation des tâches commerciales peut vous faire gagner jusqu'à 10 heures par semaine. Voici 5 automatisations essentielles : 1) CRM intelligent qui score automatiquement vos prospects, 2) Email marketing automatisé avec séquences personnalisées, 3) Chatbot marketing pour la qualification des leads, 4) Automatisation des réseaux sociaux avec publication programmée, 5) Rapports automatiques de performance. Ces automatisations marketing permettent à votre équipe de se concentrer sur les tâches à forte valeur ajoutée.",
      author: "Expert Automatisation",
      date: "10 Janvier 2025", 
      readTime: "7 min",
      category: "Automatisation",
      image: "/images/blog/automation-tips.jpg",
      tags: ["Automatisation", "Productivité", "CRM"]
    },
    {
      id: 3,
      title: "Pourquoi votre tunnel de vente doit intégrer l'IA dès maintenant",
      excerpt: "L'optimisation des ventes par l'IA et les funnels de conversion intelligents augmentent les taux de conversion de 300%.",
      content: "Les funnels de conversion intelligents utilisant l'IA transforment radicalement l'optimisation des ventes. Une agence d'intelligence artificielle peut implémenter des systèmes qui analysent le comportement des visiteurs en temps réel et adaptent automatiquement le parcours client. L'IA prédictive identifie les moments optimaux pour présenter une offre, personnalise les messages selon le profil du prospect, et automatise le nurturing des leads. Cette approche d'automatisation marketing augmente les taux de conversion de 300% en moyenne.",
      author: "Spécialiste IA",
      date: "5 Janvier 2025",
      readTime: "6 min", 
      category: "Conversion",
      image: "/images/blog/ai-funnel.jpg",
      tags: ["Funnel IA", "Conversion", "Ventes"]
    },
    {
      id: 4,
      title: "Growth Marketing : Les stratégies IA qui fonctionnent en 2025",
      excerpt: "Découvrez les techniques de growth marketing propulsées par l'intelligence artificielle pour accélérer votre croissance.",
      content: "Le growth marketing en 2025 s'appuie massivement sur l'intelligence artificielle. Les stratégies marketing automatisées permettent de tester et optimiser des centaines de variantes simultanément. L'IA analyse les données comportementales pour identifier les leviers de croissance les plus efficaces. La génération de leads automatisée cible les prospects avec une précision chirurgicale. Le machine learning optimise automatiquement les budgets publicitaires entre les différents canaux pour maximiser le ROI.",
      author: "Growth Expert",
      date: "2 Janvier 2025",
      readTime: "8 min",
      category: "Growth Marketing", 
      image: "/images/blog/growth-marketing-ai.jpg",
      tags: ["Growth Marketing", "IA", "ROI"]
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const categories = ["Tous", "Intelligence Artificielle", "Automatisation", "Conversion", "Growth Marketing"];

  const filteredArticles = selectedCategory === "Tous" 
    ? blogArticles 
    : blogArticles.filter(article => article.category === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* React 19 Native SEO Metadata */}
      <title>Blog Marketing IA - Ressources & Guides | Automatisation Marketing NEOMARK</title>
      <meta name="description" content="Découvrez nos articles sur l'agence marketing IA, automatisation marketing, growth marketing et intelligence artificielle. Guides pratiques pour optimiser vos ventes par l'IA et automatiser votre croissance." />
      <meta name="keywords" content="blog marketing IA, automatisation marketing, agence d'intelligence artificielle, growth marketing, génération de leads automatisée, copywriting avec IA, chatbot marketing, CRM intelligent" />
      <meta name="author" content="NEOMARK AGENCY" />
      <link rel="canonical" href={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/blog`} />
      
      {/* Open Graph tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/blog`} />
      <meta property="og:title" content="Blog Marketing IA - Ressources & Guides | Automatisation Marketing NEOMARK" />
      <meta property="og:description" content="Découvrez nos articles sur l'agence marketing IA, automatisation marketing, growth marketing et intelligence artificielle. Guides pratiques pour optimiser vos ventes par l'IA et automatiser votre croissance." />
      <meta property="og:image" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/images/neomark-blog.jpg`} />
      <meta property="og:site_name" content="NEOMARK AGENCY" />
      
      {/* Twitter Cards */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content="Blog Marketing IA - Ressources & Guides" />
      <meta property="twitter:description" content="Découvrez nos articles sur l'agence marketing IA, automatisation marketing, growth marketing et intelligence artificielle." />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <Badge className="bg-blue-100 text-blue-800 px-6 py-2 mb-6">
              📚 Ressources & Guides IA Marketing
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Blog Marketing IA & Automatisation
            </h1>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Découvrez les dernières tendances en agence marketing IA, automatisation marketing et intelligence artificielle. 
              Guides pratiques pour transformer votre stratégie digitale avec l'IA.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-blue-50'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredArticles.map((article, index) => (
              <ScrollReveal key={article.id} delay={index * 200}>
                <Card className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      {article.category === "Intelligence Artificielle" && <Brain className="h-24 w-24 text-white/80" />}
                      {article.category === "Automatisation" && <Settings className="h-24 w-24 text-white/80" />}
                      {article.category === "Conversion" && <Target className="h-24 w-24 text-white/80" />}
                      {article.category === "Growth Marketing" && <TrendingUp className="h-24 w-24 text-white/80" />}
                    </div>
                  </div>
                  
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {article.readTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.author}
                      </div>
                    </div>
                    
                    <Badge className="bg-blue-100 text-blue-800 w-fit mb-3">
                      {article.category}
                    </Badge>
                    
                    <CardTitle className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                      {article.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-slate-600 leading-relaxed mb-6">
                      {article.excerpt}
                    </p>
                    
                    <div className="mb-6">
                      <p className="text-sm text-slate-700 leading-relaxed line-clamp-4">
                        {article.content}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {article.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} className="bg-slate-100 text-slate-700">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300 group">
                      Lire l'article complet
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          {/* Call to Action */}
          <ScrollReveal>
            <div className="mt-20 text-center">
              <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl p-12 text-white">
                <h3 className="text-3xl font-bold mb-6">
                  Prêt à transformer votre marketing avec l'IA ?
                </h3>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  Découvrez comment notre agence marketing IA peut automatiser votre croissance 
                  et optimiser vos ventes avec nos solutions d'intelligence artificielle.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 text-lg font-semibold">
                    <Link to="/contact">
                      Consultation Gratuite
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg font-semibold">
                    <Link to="/services-premium">
                      Découvrir nos Services IA
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;