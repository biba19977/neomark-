import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import WhatsAppButton from "../components/WhatsAppButton";
import AnimatedBackground from "../components/AnimatedBackground";
import ScrollReveal from "../components/ScrollReveal";
import ParallaxSection from "../components/ParallaxSection";
import { 
  ArrowRight, 
  CheckCircle, 
  Globe,
  Target,
  Search,
  Mail,
  BarChart3,
  Share2,
  Clock,
  Users,
  TrendingUp,
  Star,
  Zap,
  Brain,
  Cpu,
  Database,
  Network
} from "lucide-react";
import { basicServices } from "../mockData";

const ServicesBasePage = () => {
  const [selectedService, setSelectedService] = useState(null);

  const getServiceIcon = (iconName) => {
    const icons = {
      globe: Globe,
      target: Target,
      search: Search,
      mail: Mail,
      barChart3: BarChart3,
      share2: Share2
    };
    return icons[iconName] || Globe;
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* React 19 Native SEO Metadata */}
      <title>Automatisation Marketing - Campagnes Intelligentes | Services IA NEOMARK</title>
      <meta name="description" content="Services d'automatisation marketing et création de campagnes avec IA. Chatbot marketing, automatisation des tâches commerciales, copywriting avec IA. Packs ESSENTIAL, STRATEGY, ADVANCE pour PME et startups." />
      <meta name="keywords" content="automatisation marketing, création de campagnes avec IA, chatbot marketing, automatisation des tâches commerciales, copywriting avec IA, agence de création de contenu IA, marketing automation, services marketing IA" />
      <meta name="author" content="NEOMARK AGENCY" />
      <link rel="canonical" href={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/services-base`} />
      
      {/* Open Graph tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/services-base`} />
      <meta property="og:title" content="Automatisation Marketing - Campagnes Intelligentes | Services IA NEOMARK" />
      <meta property="og:description" content="Services d'automatisation marketing et création de campagnes avec IA. Chatbot marketing, automatisation des tâches commerciales, copywriting avec IA." />
      <meta property="og:image" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/images/neomark-services-base.jpg`} />
      <meta property="og:site_name" content="NEOMARK AGENCY" />
      
      {/* Twitter Cards */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content="Automatisation Marketing - Campagnes Intelligentes" />
      <meta property="twitter:description" content="Services d'automatisation marketing et création de campagnes avec IA. Chatbot marketing, automatisation des tâches commerciales, copywriting avec IA." />
      
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Neural Network Background */}
      <div className="fixed inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1000 800">
          {[...Array(25)].map((_, i) => (
            <g key={i}>
              <line
                x1={Math.random() * 1000}
                y1={Math.random() * 800}
                x2={Math.random() * 1000}
                y2={Math.random() * 800}
                stroke="url(#neuralGradientBase)"
                strokeWidth="1"
                opacity="0.4"
                className="animate-pulse"
                style={{animationDelay: `${Math.random() * 4}s`}}
              />
              <circle
                cx={Math.random() * 1000}
                cy={Math.random() * 800}
                r="2"
                fill="#22d3ee"
                className="animate-ping"
                style={{animationDelay: `${Math.random() * 3}s`}}
              />
            </g>
          ))}
          <defs>
            <linearGradient id="neuralGradientBase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Data Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
              boxShadow: '0 0 10px #22d3ee'
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Hexagonal Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 600">
            {[...Array(20)].map((_, i) => (
              <polygon
                key={i}
                points="50,15 85,35 85,65 50,85 15,65 15,35"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="1"
                transform={`translate(${(i % 5) * 200 + 50}, ${Math.floor(i / 5) * 120 + 50}) scale(1.2)`}
                className="animate-pulse"
                style={{animationDelay: `${i * 0.3}s`}}
              />
            ))}
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <ScrollReveal delay={200}>
            <Badge className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 mb-8 text-lg font-bold shadow-2xl animate-pulse-glow">
              <Cpu className="h-6 w-6 mr-3" />
              Services Digitaux Intelligents
            </Badge>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <h1 className="text-6xl lg:text-8xl font-black text-white mb-8 leading-tight">
              Services Digitaux <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">Fondamentaux</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={600}>
            <p className="text-2xl text-slate-200 max-w-4xl mx-auto mb-8 leading-relaxed">
              Établissez une présence digitale solide avec des services éprouvés propulsés par l'intelligence artificielle. 
              De la création de votre site web à l'optimisation de vos campagnes publicitaires.
            </p>
          </ScrollReveal>
          
          {/* Futuristic UI Elements */}
          <ScrollReveal delay={800}>
            <div className="flex items-center justify-center gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-cyan-400/30">
                <div className="flex items-center gap-3">
                  <Brain className="h-6 w-6 text-cyan-400" />
                  <span className="text-white font-semibold">IA Intégrée</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-blue-400/30">
                <div className="flex items-center gap-3">
                  <Database className="h-6 w-6 text-blue-400" />
                  <span className="text-white font-semibold">Data-Driven</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-purple-400/30">
                <div className="flex items-center gap-3">
                  <Network className="h-6 w-6 text-purple-400" />
                  <span className="text-white font-semibold">Smart Analytics</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={1000}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact">
                <Button className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-10 py-4 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 btn-magnetic">
                  <Zap className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                  Demander un Devis
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>
              <Link to="/services-premium">
                <Button variant="outline" className="group border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-10 py-4 text-xl font-bold rounded-2xl transition-all duration-500">
                  <Brain className="mr-3 h-6 w-6 group-hover:text-slate-900 transition-colors duration-300" />
                  Solutions Automatisation Premium
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal delay={200}>
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">
                Services <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Intelligents</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Des solutions digitales complètes pour développer votre entreprise
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 items-stretch">
            {basicServices.map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              const isSelected = selectedService === service.id;
              
              return (
                <ScrollReveal key={service.id} delay={index * 150} direction="up">
                  <Card 
                    className={`group border-0 shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer bg-white/10 backdrop-blur-lg border border-white/20 hover:border-cyan-400/50 relative overflow-hidden h-full flex flex-col ${
                      isSelected ? 'ring-2 ring-cyan-400 shadow-3xl scale-105 border-cyan-400/70' : ''
                    }`}
                    onClick={() => setSelectedService(isSelected ? null : service.id)}
                  >
                    {/* Animated background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Matrix rain effect */}
                    <div className="absolute inset-0 opacity-20">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute bg-gradient-to-b from-cyan-400/30 to-transparent w-0.5 animate-pulse opacity-0 group-hover:opacity-100"
                          style={{
                            left: `${20 + i * 25}%`,
                            height: '100%',
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: '2s'
                          }}
                        />
                      ))}
                    </div>
                    
                    <CardHeader className="pb-6 relative z-10 text-center">
                      <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-2xl">
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 mb-4">
                        {service.title}
                      </CardTitle>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-cyan-400 mb-1">{service.price}</div>
                        {service.priceDetails && (
                          <div className="text-sm text-slate-300 mb-2">{service.priceDetails}</div>
                        )}
                        <div className="text-sm text-slate-300">{service.duration}</div>
                        {service.note && (
                          <div className="text-xs text-orange-400 mt-2 font-medium">{service.note}</div>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="relative z-10 flex-grow flex flex-col">
                      <p className="text-slate-300 mb-6 leading-relaxed text-center">{service.description}</p>
                      
                      {/* Features List */}
                      <div className="space-y-3 mb-6 flex-grow">
                        {service.features.slice(0, 6).map((feature, idx) => (
                          <div key={idx} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-cyan-400 mr-3 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-200 text-sm">{feature}</span>
                          </div>
                        ))}
                        {service.features.length > 6 && (
                          <div className="text-center mt-4">
                            <span className="text-cyan-400 text-sm font-medium">
                              + {service.features.length - 6} autres fonctionnalités
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Expanded Content */}
                      {isSelected && (
                        <div className="border-t border-cyan-400/30 pt-6 animate-fade-in">
                          <h4 className="font-semibold text-cyan-400 mb-3">IA & Automatisation incluses :</h4>
                          <div className="space-y-2 text-sm text-slate-300 mb-4">
                            <div className="flex items-center">
                              <Brain className="h-4 w-4 mr-2 text-cyan-400" />
                              <span>Optimisation automatique par IA</span>
                            </div>
                            <div className="flex items-center">
                              <Database className="h-4 w-4 mr-2 text-blue-400" />
                              <span>Analytics prédictifs avancés</span>
                            </div>
                            <div className="flex items-center">
                              <Zap className="h-4 w-4 mr-2 text-purple-400" />
                              <span>Automatisation des tâches répétitives</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-auto">
                        <Link to="/contact" state={{ selectedService: service.title }}>
                          <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105">
                            Commencer ce projet
                          </Button>
                        </Link>
                      </div>
                    </CardContent>

                    {/* Hover effect particles */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                      <div className="absolute bottom-6 left-4 w-1 h-1 bg-blue-400 rounded-full animate-bounce animation-delay-500"></div>
                      <div className="absolute top-1/2 right-6 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse animation-delay-1000"></div>
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal delay={200}>
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-8">
                Processus <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">IA-Driven</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Une méthodologie révolutionnaire propulsée par l'intelligence artificielle
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Analyse IA",
                description: "Audit automatisé de vos besoins avec algorithmes prédictifs",
                icon: Search,
                color: "from-cyan-400 to-blue-500"
              },
              {
                step: "02", 
                title: "Stratégie Intelligente",
                description: "Génération de stratégie personnalisée par machine learning",
                icon: Brain,
                color: "from-blue-400 to-purple-500"
              },
              {
                step: "03",
                title: "Déploiement Automatisé",
                description: "Mise en œuvre optimisée avec monitoring temps réel par IA",
                icon: Zap,
                color: "from-purple-400 to-pink-500"
              },
              {
                step: "04",
                title: "Optimisation Continue",
                description: "Auto-amélioration par algorithmes d'apprentissage",
                icon: TrendingUp,
                color: "from-pink-400 to-cyan-400"
              }
            ].map((process, index) => {
              const IconComponent = process.icon;
              return (
                <ScrollReveal key={index} delay={index * 200} direction="up">
                  <div className="text-center group">
                    <div className="relative mb-8">
                      <div className={`w-24 h-24 bg-gradient-to-r ${process.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl group-hover:shadow-3xl transition-all duration-500 transform group-hover:scale-110`}>
                        <IconComponent className="h-10 w-10 text-white drop-shadow-lg" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm shadow-lg animate-pulse">
                        {process.step}
                      </div>
                      
                      {/* Neural connections between steps */}
                      {index < 3 && (
                        <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-cyan-400/50 to-transparent animate-pulse"></div>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                      {process.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">{process.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal direction="left">
              <div>
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 mb-6">
                  Avantage Technologique
                </Badge>
                <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">
                  L'Excellence IA au Service de votre <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Réussite</span>
                </h2>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  Avec plus de 5 ans d'expérience et 200+ projets réalisés, 
                  nous maîtrisons l'intégration de l'IA dans chaque aspect du marketing digital moderne.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      title: "IA Predictive Analytics",
                      description: "Prédictions comportementales avec 95% de précision"
                    },
                    {
                      title: "Automatisation Intelligente",
                      description: "Workflows auto-adaptatifs basés sur machine learning"
                    },
                    {
                      title: "Support IA 24/7",
                      description: "Assistance automatique et monitoring temps réel"
                    },
                    {
                      title: "ROI Optimisé par IA",
                      description: "Maximisation automatique des performances"
                    }
                  ].map((benefit, index) => (
                    <ScrollReveal key={index} delay={index * 150} direction="left">
                      <div className="flex items-start space-x-4 group">
                        <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                          <CheckCircle className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                            {benefit.title}
                          </h4>
                          <p className="text-slate-300">{benefit.description}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                {/* AI Visualization */}
                <div className="grid grid-cols-2 gap-6">
                  <Card className="border-0 shadow-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-lg text-white border border-cyan-400/30">
                    <CardContent className="p-8 text-center">
                      <Brain className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold mb-2">200+</div>
                      <div className="text-cyan-200">Projets IA</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-2xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 backdrop-blur-lg text-white border border-green-400/30">
                    <CardContent className="p-8 text-center">
                      <Database className="h-12 w-12 text-green-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold mb-2">98%</div>
                      <div className="text-green-200">Précision IA</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-2xl bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-lg text-white border border-purple-400/30">
                    <CardContent className="p-8 text-center">
                      <Zap className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold mb-2">5+</div>
                      <div className="text-purple-200">Ans Innovation</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-2xl bg-gradient-to-br from-orange-500/20 to-red-600/20 backdrop-blur-lg text-white border border-orange-400/30">
                    <CardContent className="p-8 text-center">
                      <Network className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold mb-2">24/7</div>
                      <div className="text-orange-200">IA Active</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Floating AI Badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-2xl p-4 border-2 border-yellow-200 animate-bounce">
                  <div className="flex items-center space-x-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-black fill-current" />
                    ))}
                  </div>
                  <div className="text-sm font-medium text-black">Certifié IA</div>
                  <div className="text-xs text-black/70">Excellence Tech</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section SEO - Pourquoi choisir nos services digitaux */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Services Digitaux Complets pour Développer Votre Entreprise
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                De la création de site web professionnel au marketing digital, découvrez nos solutions 
                complètes pour optimiser votre présence en ligne et générer plus de business.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">
                  Création de Site Web et Référencement SEO : Nos Expertises
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Nos développeurs web créent des sites professionnels optimisés pour le référencement naturel. 
                  Chaque site inclut l'hébergement sécurisé, le nom de domaine, le certificat SSL et 
                  l'optimisation SEO pour apparaître en première page Google.
                </p>
                <div className="space-y-4">
                  <div className="bg-white shadow-lg rounded-2xl p-6 border border-blue-200">
                    <h4 className="text-blue-700 font-bold mb-2 text-lg">Pack ESSENTIAL - 145€/mois</h4>
                    <p className="text-slate-600">
                      Site vitrine complet avec hébergement, domaine, SSL et SEO basique. 
                      Parfait pour les petites entreprises qui veulent une présence web professionnelle.
                    </p>
                  </div>
                  <div className="bg-white shadow-lg rounded-2xl p-6 border border-purple-200">
                    <h4 className="text-purple-700 font-bold mb-2 text-lg">Pack STRATEGY - 235€/mois</h4>
                    <p className="text-slate-600">
                      Tout l'ESSENTIAL + SEO avancé, analyse concurrentielle et stratégie de contenu. 
                      Idéal pour dominer votre marché local sur Google.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-4">Marketing Digital et Publicité</h4>
                  <p className="mb-4 leading-relaxed">
                    Nos experts en marketing digital optimisent vos campagnes Google Ads, 
                    gèrent vos réseaux sociaux et créent votre identité visuelle pour maximiser votre visibilité.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />
                      <span>Pack ADVANCE - Google Ads optimisés (245€)</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />
                      <span>Pack ORGANIC - Instagram professionnel (245€-450€)</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />
                      <span>Pack DESIGN - Logo et charte graphique (400€)</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section SEO - Comparatif et avantages */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Pourquoi Choisir NEOMARK Plutôt que la Concurrence ?
              </h2>
              <p className="text-xl text-slate-200 max-w-4xl mx-auto">
                Comparaison détaillée entre services digitaux et solutions concurrentes. 
                Découvrez pourquoi plus de 200 entreprises nous font confiance pour leur transformation digitale.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-cyan-400/30">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Agences Traditionnelles</h3>
                <div className="text-3xl font-black text-red-400">2000€+/mois</div>
              </div>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center"><span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>Prix élevés</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>Contrats longs</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>Support limité</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>Frais cachés</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-8 border-2 border-yellow-400 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-yellow-500 text-black font-bold px-4 py-2">
                  ⭐ RECOMMANDÉ
                </Badge>
              </div>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Neomark Agency</h3>
                <div className="text-3xl font-black text-white">145€-450€/mois</div>
              </div>
              <ul className="space-y-3 text-white">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />Prix transparents</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />Contrats flexibles</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />Support 24/7</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-yellow-400 mr-3" />Tout inclus</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-slate-600/30">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-gray-500 to-slate-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Freelances</h3>
                <div className="text-3xl font-black text-slate-400">500-1500€/mois</div>
              </div>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center"><span className="w-2 h-2 bg-slate-400 rounded-full mr-3"></span>Disponibilité limitée</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-slate-400 rounded-full mr-3"></span>Expertise partielle</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-slate-400 rounded-full mr-3"></span>Pas de garanties</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-slate-400 rounded-full mr-3"></span>Suivi aléatoire</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center">
            <ScrollReveal>
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-cyan-400/30">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Garantie Satisfait ou Remboursé 30 jours
                </h3>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Nous sommes tellement convaincus de la qualité de ces services digitaux que nous offrons 
                  une garantie de satisfaction totale. Si vous n'êtes pas entièrement satisfait dans les 30 premiers jours, 
                  nous vous remboursons intégralement.
                </p>
                <div className="flex justify-center items-center space-x-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">98%</div>
                    <div className="text-slate-300">Taux de satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">24h</div>
                    <div className="text-slate-300">Réponse garantie</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">0€</div>
                    <div className="text-slate-300">Frais cachés</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal delay={200}>
            <Zap className="h-20 w-20 text-cyan-400 mx-auto mb-8 animate-bounce" />
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">
              Démarrez votre Transformation <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Digitale IA</span>
            </h2>
            <p className="text-xl text-slate-200 mb-12 opacity-90">
              Consultez gratuitement nos experts IA et obtenez un devis personnalisé 
              pour propulser votre entreprise vers le succès digital automatisé.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact">
                <Button className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-12 py-6 text-2xl font-black rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110 btn-magnetic">
                  <Brain className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform duration-300" />
                  Devis IA Gratuit
                </Button>
              </Link>
              <Link to="/services-premium">
                <Button variant="outline" className="group border-4 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-12 py-6 text-2xl font-black rounded-2xl transition-all duration-500 transform hover:scale-105">
                  <Cpu className="mr-3 h-7 w-7 group-hover:text-slate-900 transition-colors duration-300" />
                  Solutions Premium IA
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default ServicesBasePage;