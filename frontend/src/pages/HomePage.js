import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import WhatsAppButton from "../components/WhatsAppButton";
import { 
  ArrowRight, 
  CheckCircle, 
  Star, 
  Zap, 
  Users, 
  TrendingUp,
  Globe,
  Target,
  Search,
  Mail,
  BarChart3,
  Share2,
  Brain,
  Quote
} from "lucide-react";
import { agencyInfo, basicServices, premiumServices, testimonials, certifications } from "../mockData";

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getServiceIcon = (iconName) => {
    const icons = {
      globe: Globe,
      target: Target,
      search: Search,
      mail: Mail,
      barChart3: BarChart3,
      share2: Share2,
      users: Users,
      zap: Zap,
      brain: Brain
    };
    return icons[iconName] || Globe;
  };

  return (
    <div className="pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="absolute inset-0 opacity-40" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%236366f1\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"1\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="mb-6">
                <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-4 py-2 text-sm font-medium">
                  🚀 Agence Digitale Premium
                </Badge>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                  {agencyInfo.name}
                </span>
              </h1>
              
              <p className="text-2xl text-slate-700 font-medium mb-4">
                {agencyInfo.tagline}
              </p>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                {agencyInfo.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {Object.entries(agencyInfo.stats).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{value}</div>
                    <div className="text-sm text-slate-600 capitalize">
                      {key === 'projects' ? 'Projets' : 
                       key === 'clients' ? 'Clients' : 
                       key === 'experience' ? 'Ans d\'exp.' : 'Satisfaction'}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    Devis Gratuit
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                
                <Link to="/services-premium">
                  <Button variant="outline" className="w-full sm:w-auto border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300">
                    Découvrir nos Solutions IA
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                {/* Floating Cards */}
                <div className="absolute inset-0">
                  <div className="absolute top-10 left-4 bg-white rounded-2xl shadow-xl p-6 animate-float">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">ROI</div>
                        <div className="text-2xl font-bold text-green-600">+450%</div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-32 right-8 bg-white rounded-2xl shadow-xl p-6 animate-float-delayed">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">Leads</div>
                        <div className="text-2xl font-bold text-blue-600">+300%</div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-20 left-12 bg-white rounded-2xl shadow-xl p-6 animate-float">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Zap className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">Automatisation</div>
                        <div className="text-2xl font-bold text-purple-600">90%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Central Graphic */}
                <div className="relative z-10 w-96 h-96 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
                  <div className="absolute inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-40 animate-spin-slow"></div>
                  <div className="absolute inset-8 bg-white rounded-full shadow-2xl flex items-center justify-center">
                    <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      N
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-800 px-4 py-2 mb-4">
              Nos Expertises
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Solutions Digitales Complètes
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              De la création de votre présence en ligne aux solutions d'automatisation avancées avec IA, 
              nous accompagnons votre transformation digitale.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {basicServices.slice(0, 6).map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              return (
                <Card key={service.id} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-white to-slate-50">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4">{service.description}</p>
                    <div className="text-lg font-bold text-blue-600 mb-2">{service.price}</div>
                    <div className="text-sm text-slate-500">{service.duration}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Link to="/services-base">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Voir tous nos services de base
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Services Highlight */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"1\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-yellow-500 text-black px-4 py-2 mb-4 font-semibold">
              ⭐ Solutions Premium
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Révolutionnez votre Business avec l'IA
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Nos solutions premium intègrent l'intelligence artificielle pour automatiser, 
              optimiser et accélérer votre croissance de manière exponentielle.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {premiumServices.map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              return (
                <Card key={service.id} className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      {service.popular && (
                        <Badge className="bg-yellow-500 text-black">Populaire</Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-200 mb-4">{service.description}</p>
                    <div className="text-2xl font-bold text-yellow-400 mb-2">{service.price}</div>
                    <div className="text-sm text-slate-400 mb-4">{service.duration}</div>
                    
                    {/* Key Benefits */}
                    <div className="space-y-2">
                      {service.benefits.slice(0, 2).map((benefit, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                          <span className="text-slate-200">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Link to="/services-premium">
              <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-8 py-4 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                Découvrir nos Solutions IA Premium
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-800 px-4 py-2 mb-4">
              Témoignages Clients
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Ils nous font confiance
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <Quote className="h-8 w-8 text-slate-300 mb-4" />
                  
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
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Prêt à Transformer votre Business ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Obtenez votre devis gratuit et découvrez comment nos solutions peuvent 
            propulser votre entreprise vers de nouveaux sommets.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Devis Gratuit Personnalisé
              </Button>
            </Link>
            <a href={`tel:${agencyInfo.contact.phone}`}>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300">
                Appelez-nous Maintenant
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
};

export default HomePage;