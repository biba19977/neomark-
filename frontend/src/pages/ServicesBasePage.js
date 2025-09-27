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
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 mb-6">
            📊 Services Essentiels
          </Badge>
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            Services Digitaux <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Fondamentaux</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Établissez une présence digitale solide avec nos services éprouvés. 
            De la création de votre site web à l'optimisation de vos campagnes publicitaires, 
            nous couvrons tous vos besoins essentiels.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Demander un Devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services-premium">
              <Button variant="outline" className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3 rounded-xl font-semibold">
                Découvrir nos Solutions Premium
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {basicServices.map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              const isSelected = selectedService === service.id;
              
              return (
                <Card 
                  key={service.id} 
                  className={`border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                    isSelected ? 'ring-2 ring-blue-500 shadow-2xl scale-105' : ''
                  }`}
                  onClick={() => setSelectedService(isSelected ? null : service.id)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{service.price}</div>
                        <div className="text-sm text-slate-500">{service.duration}</div>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800">{service.title}</CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                    
                    {/* Features List */}
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Expanded Content */}
                    {isSelected && (
                      <div className="border-t border-slate-200 pt-6 animate-fade-in">
                        <h4 className="font-semibold text-slate-800 mb-3">Détails du service :</h4>
                        <div className="space-y-2 text-sm text-slate-600 mb-4">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-blue-500" />
                            <span>Délai de livraison : {service.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-2 text-blue-500" />
                            <span>Équipe dédiée de 2-4 experts</span>
                          </div>
                          <div className="flex items-center">
                            <TrendingUp className="h-4 w-4 mr-2 text-blue-500" />
                            <span>Suivi performance inclus</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <Link to="/contact" state={{ selectedService: service.title }}>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300">
                        Commencer ce projet
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Notre Processus de Travail
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Une méthodologie éprouvée pour garantir le succès de votre projet digital
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Analyse & Audit",
                description: "Étude approfondie de vos besoins et de votre marché",
                icon: Search
              },
              {
                step: "02", 
                title: "Stratégie Sur Mesure",
                description: "Conception d'une stratégie personnalisée à vos objectifs",
                icon: Target
              },
              {
                step: "03",
                title: "Mise en Œuvre",
                description: "Développement et déploiement avec suivi en temps réel",
                icon: Globe
              },
              {
                step: "04",
                title: "Optimisation Continue",
                description: "Analyse des performances et optimisations régulières",
                icon: TrendingUp
              }
            ].map((process, index) => {
              const IconComponent = process.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-sm">
                      {process.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{process.title}</h3>
                  <p className="text-slate-600">{process.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="bg-green-100 text-green-800 px-4 py-2 mb-6">
                Pourquoi Nous Choisir ?
              </Badge>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                L'Excellence au Service de votre Réussite
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Avec plus de 5 ans d'expérience et 200+ projets réalisés, 
                nous maîtrisons chaque aspect du marketing digital moderne.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "Expertise Technique Avancée",
                    description: "Maîtrise des dernières technologies et frameworks"
                  },
                  {
                    title: "Approche Data-Driven",
                    description: "Décisions basées sur l'analyse de données réelles"
                  },
                  {
                    title: "Support Client Premium",
                    description: "Accompagnement personnalisé tout au long du projet"
                  },
                  {
                    title: "ROI Mesurable",
                    description: "Résultats quantifiables et rapports détaillés"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{benefit.title}</h4>
                      <p className="text-slate-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold mb-2">200+</div>
                    <div className="text-blue-100">Projets Réalisés</div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold mb-2">98%</div>
                    <div className="text-green-100">Satisfaction Client</div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-red-500 text-white">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold mb-2">5+</div>
                    <div className="text-orange-100">Ans d'Expérience</div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-pink-600 text-white">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold mb-2">24/7</div>
                    <div className="text-purple-100">Support Client</div>
                  </CardContent>
                </Card>
              </div>

              {/* Floating Reviews */}
              <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-xl p-4 border-2 border-yellow-200">
                <div className="flex items-center space-x-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-sm font-medium text-slate-800">Avis clients</div>
                <div className="text-xs text-slate-600">4.9/5 sur Google</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Démarrez votre Transformation Digitale
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Consultez gratuitement nos experts et obtenez un devis personnalisé 
            pour propulser votre entreprise vers le succès digital.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Devis Gratuit Personnalisé
              </Button>
            </Link>
            <Link to="/services-premium">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300">
                Voir les Solutions Premium
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default ServicesBasePage;