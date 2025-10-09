import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollReveal from "../components/ScrollReveal";
import { 
  ArrowRight, 
  CheckCircle, 
  Users,
  Zap,
  Brain,
  Star,
  TrendingUp,
  Clock,
  Shield,
  Rocket,
  Award,
  Target,
  BarChart3,
  Sparkles
} from "lucide-react";
import { premiumServices, testimonials } from "../mockData";

const ServicesPremiumPage = () => {
  const [selectedPlan, setSelectedPlan] = useState("pro");

  const getServiceIcon = (iconName) => {
    const icons = {
      users: Users,
      zap: Zap,
      brain: Brain
    };
    return icons[iconName] || Brain;
  };

  const pricingPlans = [
    {
      id: "starter",
      name: "🚀 PACK PRIMER",
      price: "1,500€",
      duration: "/mois",
      description: "Parfait pour débuter avec l'automatisation",
      features: [
        "1 solution d'automatisation",
        "Chatbot basique avec IA",
        "Support par email",
        "Rapports mensuels",
        "Formation initiale incluse"
      ],
      popular: false
    },
    {
      id: "pro",
      name: "⭐ PACK REVOLUTION",
      price: "2,800€",
      duration: "/mois",
      description: "Solution complète pour entreprises ambitieuses",
      features: [
        "3 solutions d'automatisation",
        "IA avancée personnalisée",
        "Support prioritaire 24/7",
        "Rapports en temps réel",
        "Formation équipe complète",
        "Intégrations illimitées",
        "Consultant dédié"
      ],
      popular: true
    },
    {
      id: "enterprise",
      name: "💎 PACK ELITE",
      price: "Sur mesure",
      duration: "",
      description: "Solution d'automatisation sur-mesure",
      features: [
        "Solutions illimitées",
        "IA sur mesure développée",
        "Support dédié premium",
        "Analytics prédictifs",
        "Formation continue",
        "Intégrations personnalisées",
        "Équipe dédiée",
        "SLA garanti"
      ],
      popular: false
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* React 19 Native SEO Metadata */}
      <title>CRM Intelligent & Génération de Leads Automatisée | Agence IA Premium</title>
      <meta name="description" content="Solutions premium d'intelligence artificielle : CRM intelligent, génération de leads automatisée, optimisation des ventes par l'IA. Funnel de conversion intelligent et stratégies marketing automatisées pour enterprises." />
      <meta name="keywords" content="CRM intelligent, génération de leads automatisée, optimisation des ventes par l'IA, funnel de conversion intelligent, agence d'intelligence artificielle, stratégie marketing automatisée, automatisation des tâches commerciales" />
      <meta name="author" content="NEOMARK AGENCY" />
      <link rel="canonical" href={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/services-premium`} />
      
      {/* Open Graph tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/services-premium`} />
      <meta property="og:title" content="CRM Intelligent & Génération de Leads Automatisée | Agence IA Premium" />
      <meta property="og:description" content="Solutions premium d'intelligence artificielle : CRM intelligent, génération de leads automatisée, optimisation des ventes par l'IA. Funnel de conversion intelligent et stratégies marketing automatisées pour enterprises." />
      <meta property="og:image" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/images/neomark-premium.jpg`} />
      <meta property="og:site_name" content="NEOMARK AGENCY" />
      
      {/* Twitter Cards */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content="CRM Intelligent & Génération de Leads Automatisée" />
      <meta property="twitter:description" content="Solutions premium d'intelligence artificielle : CRM intelligent, génération de leads automatisée, optimisation des ventes par l'IA." />
      
      {/* Advanced Neural Network Background */}
      <div className="fixed inset-0 opacity-15">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          {[...Array(35)].map((_, i) => (
            <g key={i}>
              <line
                x1={Math.random() * 1200}
                y1={Math.random() * 800}
                x2={Math.random() * 1200}
                y2={Math.random() * 800}
                stroke="url(#premiumNeuralGradient)"
                strokeWidth="1.5"
                opacity="0.6"
                className="animate-pulse"
                style={{animationDelay: `${Math.random() * 5}s`}}
              />
              <circle
                cx={Math.random() * 1200}
                cy={Math.random() * 800}
                r="3"
                fill="#fbbf24"
                className="animate-ping"
                style={{animationDelay: `${Math.random() * 4}s`}}
              />
            </g>
          ))}
          <defs>
            <linearGradient id="premiumNeuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Particles removed as requested */}

      {/* Quantum Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, #fbbf24 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, #f59e0b 1px, transparent 1px),
              radial-gradient(circle at 50% 50%, #d97706 1.5px, transparent 1.5px)
            `,
            backgroundSize: '80px 80px, 120px 120px, 100px 100px'
          }}>
        </div>
      </div>

      {/* Hero Section - Enhanced */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-32 relative overflow-hidden">
        {/* Background effects removed as requested */}
        
        {/* Holographic UI Elements */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className="w-96 h-96 border-2 border-yellow-400 rounded-full animate-spin-slow" style={{animationDuration: '30s'}}></div>
          <div className="absolute w-80 h-80 border border-orange-400 rounded-full animate-spin-slow" style={{animationDuration: '25s', animationDirection: 'reverse'}}></div>
          <div className="absolute w-64 h-64 border border-yellow-300 rounded-full animate-pulse"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-8 py-4 mb-8 text-xl font-black shadow-2xl animate-pulse-glow">
            <Sparkles className="h-6 w-6 mr-3" />
            🚀 Solutions Premium IA
          </Badge>
          <h1 className="text-6xl lg:text-8xl font-black mb-8 leading-tight">
            Révolutionnez votre Business avec <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 bg-clip-text text-transparent animate-gradient">l'Intelligence Artificielle</span>
          </h1>
          <p className="text-2xl text-slate-200 max-w-4xl mx-auto mb-8 leading-relaxed">
            Nos solutions premium intègrent l'IA la plus avancée pour automatiser vos processus, 
            multiplier vos leads et propulser votre croissance de manière exponentielle.
          </p>
          
          {/* Enhanced Key Stats with holographic effect */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { value: "+450%", label: "ROI Moyen", color: "from-yellow-400 to-orange-500" },
              { value: "90%", label: "Tâches Automatisées", color: "from-orange-400 to-red-500" },
              { value: "24h", label: "Délai de Réponse IA", color: "from-red-400 to-pink-500" }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-yellow-400/30 hover:border-yellow-400/70 transition-all duration-500 transform hover:scale-105">
                <div className={`text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-slate-300 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <Link to="/contact">
            <Button className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-12 py-6 text-2xl font-black rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110 btn-magnetic">
              <Rocket className="mr-3 h-8 w-8 group-hover:rotate-12 transition-transform duration-300" />
              Consultation Gratuite IA
              <ArrowRight className="ml-3 h-8 w-8 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Services Premium Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Nos Solutions Automatisation Premium
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Trois piliers fondamentaux pour transformer votre entreprise avec l'intelligence artificielle
            </p>
          </div>

          <div className="space-y-16">
            {premiumServices.map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              const isEven = index % 2 === 0;
              
              return (
                <div key={service.id} className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content */}
                  <div className={isEven ? 'lg:pr-8' : 'lg:pl-8'}>
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mr-4">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      {service.popular && (
                        <Badge className="bg-yellow-500 text-black font-bold">
                          ⭐ Plus Populaire
                        </Badge>
                      )}
                    </div>
                    
                    <h3 className="text-3xl font-bold text-slate-900 mb-4 min-h-[80px] flex items-center">{service.title}</h3>
                    <p className="text-lg text-slate-600 mb-6 leading-relaxed min-h-[120px]">{service.description}</p>
                    
                    <div className="mb-8 min-h-[100px]">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-3xl font-bold text-blue-600">{service.price}</div>
                        {service.originalPrice && (
                          <div className="text-lg text-slate-400 line-through">{service.originalPrice}</div>
                        )}
                      </div>
                      {service.promoText && (
                        <div className="text-sm text-green-600 font-semibold mb-1">{service.promoText}</div>
                      )}
                      <div className="text-slate-500">{service.duration}</div>
                    </div>

                    {/* Benefits */}
                    <div className="space-y-4 mb-8">
                      <h4 className="font-semibold text-slate-800 mb-3">Bénéfices Clés :</h4>
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-slate-700">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <Link to="/contact" state={{ selectedService: service.title }}>
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                        En Savoir Plus
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  </div>

                  {/* Features Card */}
                  <div className={!isEven ? 'lg:col-start-1' : ''}>
                    <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-50 to-white">
                      <CardHeader>
                        <CardTitle className="text-xl font-bold text-slate-800">Fonctionnalités Incluses</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start">
                              <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section SEO - Automatisation pour entreprises */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Pourquoi l'Automatisation est Essentielle pour Votre Entreprise ?
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                L'automatisation des processus métier et la génération de leads automatisée permettent aux entreprises 
                d'économiser jusqu'à 60% de temps sur les tâches répétitives et d'augmenter leur chiffre d'affaires de 40% en moyenne.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Génération de Leads Automatisée</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Nos systèmes de génération de leads automatisée capturent et qualifient vos prospects 24h/24. 
                Chatbots intelligents, landing pages optimisées et séquences email automatisées pour 
                convertir plus de visiteurs en clients qualifiés.
              </p>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>• 300% d'augmentation des leads qualifiés</li>
                <li>• Réduction de 70% du temps de qualification</li>
                <li>• ROI moyen de 450% sur 6 mois</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Automatisation des Tâches Chronophages</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Libérez votre équipe des tâches répétitives grâce à l'automatisation intelligente. 
                Gestion automatique des emails, facturation, relances clients, reporting et workflows personnalisés 
                pour optimiser votre productivité.
              </p>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>• Économie de 60% du temps opérationnel</li>
                <li>• Réduction des erreurs humaines de 85%</li>
                <li>• Amélioration de la satisfaction client</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Solutions IA pour Entreprises</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Intelligence artificielle sur mesure pour analyser vos données, prédire les tendances et 
                optimiser vos décisions business. Chatbots avancés, analyse prédictive et automatisation 
                intelligente des processus métier.
              </p>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>• Analyse prédictive des ventes</li>
                <li>• Optimisation automatique des prix</li>
                <li>• Support client intelligent 24/7</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section SEO - Études de cas et résultats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Résultats Concrets de nos Solutions d'Automatisation
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                Découvrez comment nos clients ont transformé leur business grâce à l'automatisation intelligente, 
                la génération de leads automatisée et les solutions IA sur mesure.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Étude de Cas : E-commerce Mode</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">+285%</div>
                      <div className="text-blue-100">Leads qualifiés générés</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <Target className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">-65%</div>
                      <div className="text-blue-100">Temps consacré aux tâches admin</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <Star className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">+420%</div>
                      <div className="text-blue-100">Retour sur investissement</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl shadow-lg">
                <h4 className="text-xl font-bold text-slate-900 mb-4">Secteur B2B Services</h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Entreprise de conseil en transformation digitale qui a automatisé sa prospection et 
                  sa génération de leads grâce à nos solutions IA.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">150%</div>
                    <div className="text-sm text-slate-600">Croissance CA</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">3 mois</div>
                    <div className="text-sm text-slate-600">ROI positif</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl shadow-lg">
                <h4 className="text-xl font-bold text-slate-900 mb-4">Industrie Manufacturing</h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  PME industrielle qui a optimisé ses processus de production et de relation client 
                  avec nos solutions d'automatisation intelligente.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">80%</div>
                    <div className="text-sm text-slate-600">Temps économisé</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">95%</div>
                    <div className="text-sm text-slate-600">Satisfaction client</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-800 px-4 py-2 mb-6">
              💎 Plans Tarifaires
            </Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Choisissez votre Niveau d'Innovation
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Des solutions flexibles adaptées à chaque étape de votre croissance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id}
                className={`border-0 shadow-xl transition-all duration-300 transform hover:scale-105 ${
                  plan.popular 
                    ? 'ring-2 ring-yellow-500 shadow-2xl scale-105 bg-gradient-to-br from-yellow-50 to-orange-50' 
                    : 'hover:shadow-2xl bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-center py-3 font-bold">
                    🏆 RECOMMANDÉ
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-blue-600">{plan.price}</span>
                    <span className="text-slate-500">{plan.duration}</span>
                  </div>
                  <p className="text-slate-600">{plan.description}</p>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to="/contact" state={{ selectedPlan: plan.name }}>
                    <Button 
                      className={`w-full py-3 font-semibold rounded-xl transition-all duration-300 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black shadow-lg'
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                      }`}
                    >
                      {plan.id === 'enterprise' ? 'Nous Contacter' : 'Commencer Maintenant'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies & Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Technologies de Pointe
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Nous utilisons les dernières innovations en intelligence artificielle 
              pour créer des solutions sur mesure à la pointe de la technologie.
            </p>
          </div>

          <Tabs defaultValue="ai" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-12">
              <TabsTrigger value="ai" className="text-lg py-3">🧠 Intelligence Artificielle</TabsTrigger>
              <TabsTrigger value="automation" className="text-lg py-3">⚡ Automatisation</TabsTrigger>
              <TabsTrigger value="analytics" className="text-lg py-3">📊 Analytics Avancés</TabsTrigger>
            </TabsList>
            
            <TabsContent value="ai">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">IA Conversationnelle</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <Badge className="bg-blue-100 text-blue-800 mr-3">GPT-4</Badge>
                          <span>Traitement du langage naturel</span>
                        </div>
                        <div className="flex items-center">
                          <Badge className="bg-green-100 text-green-800 mr-3">Claude</Badge>
                          <span>Analyse contextuelle avancée</span>
                        </div>
                        <div className="flex items-center">
                          <Badge className="bg-purple-100 text-purple-800 mr-3">Custom</Badge>
                          <span>Modèles sur mesure</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">Machine Learning</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <Badge className="bg-orange-100 text-orange-800 mr-3">TensorFlow</Badge>
                          <span>Apprentissage automatique</span>
                        </div>
                        <div className="flex items-center">
                          <Badge className="bg-red-100 text-red-800 mr-3">PyTorch</Badge>
                          <span>Réseaux de neurones</span>
                        </div>
                        <div className="flex items-center">
                          <Badge className="bg-yellow-100 text-yellow-800 mr-3">Scikit</Badge>
                          <span>Analyse prédictive</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="automation">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-semibold mb-2">Workflows Intelligents</h4>
                      <p className="text-slate-600 text-sm">Automatisation complète des processus métier</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-semibold mb-2">Lead Scoring IA</h4>
                      <p className="text-slate-600 text-sm">Qualification automatique des prospects</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shield className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-semibold mb-2">Sécurité Avancée</h4>
                      <p className="text-slate-600 text-sm">Protection des données et conformité</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="analytics">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">Analytics Prédictifs</h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <BarChart3 className="h-6 w-6 text-blue-500 mr-3" />
                          <div>
                            <div className="font-medium">Prévisions de Conversion</div>
                            <div className="text-sm text-slate-600">Anticipez les performances futures</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-6 w-6 text-green-500 mr-3" />
                          <div>
                            <div className="font-medium">Optimisation Continue</div>
                            <div className="text-sm text-slate-600">Amélioration automatique des campagnes</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Award className="h-6 w-6 text-purple-500 mr-3" />
                          <div>
                            <div className="font-medium">ROI Tracking</div>
                            <div className="text-sm text-slate-600">Mesure précise de la rentabilité</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
                        <div className="text-slate-600 mb-4">Précision des Prédictions</div>
                        <div className="w-full bg-blue-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full" style={{width: '95%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Succès Clients Premium
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Découvrez comment nos solutions IA ont transformé des entreprises
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-slate-700 mb-6 italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center space-x-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-slate-900">{testimonial.name}</div>
                      <div className="text-slate-600 text-sm">{testimonial.role}</div>
                      <div className="text-slate-500 text-sm">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Rocket className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Prêt pour l'Avenir avec l'IA ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Ne laissez pas vos concurrents prendre l'avantage. Découvrez dès aujourd'hui 
            comment nos solutions Automatisation premium peuvent révolutionner votre business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-10 py-4 text-xl font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                Consultation Stratégique Gratuite
              </Button>
            </Link>
            <Link to="/services-base">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300">
                Voir les Services de Base
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default ServicesPremiumPage;