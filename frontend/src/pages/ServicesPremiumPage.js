import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import WhatsAppButton from "../components/WhatsAppButton";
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
      name: "Starter IA",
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
      name: "Pro Business",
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
      name: "Enterprise",
      price: "Sur mesure",
      duration: "",
      description: "Solutions IA sur mesure pour grandes entreprises",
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
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"1\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
        
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <Badge className="bg-yellow-500 text-black px-6 py-3 text-lg font-bold mb-8">
            🚀 Solutions Premium IA
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            Révolutionnez votre Business avec <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">l'Intelligence Artificielle</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto mb-8 leading-relaxed">
            Nos solutions premium intègrent l'IA la plus avancée pour automatiser vos processus, 
            multiplier vos leads et propulser votre croissance de manière exponentielle.
          </p>
          
          {/* Key Stats */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">+450%</div>
              <div className="text-slate-300">ROI Moyen</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">90%</div>
              <div className="text-slate-300">Tâches Automatisées</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">24h</div>
              <div className="text-slate-300">Délai de Réponse</div>
            </div>
          </div>
          
          <Link to="/contact">
            <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-10 py-4 text-xl font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
              Consultation Gratuite
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Services Premium Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Nos Solutions IA Premium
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
                    
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h3>
                    <p className="text-lg text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                    
                    <div className="mb-8">
                      <div className="text-3xl font-bold text-blue-600 mb-2">{service.price}</div>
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
                          <span className="text-slate-700 font-medium">{benefit}</span>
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
            comment nos solutions IA premium peuvent révolutionner votre business.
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