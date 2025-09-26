import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import WhatsAppButton from "../components/WhatsAppButton";
import AnimatedBackground from "../components/AnimatedBackground";
import AnimatedCounter from "../components/AnimatedCounter";
import ScrollReveal from "../components/ScrollReveal";
import ParallaxSection from "../components/ParallaxSection";
import MorphingBackground from "../components/MorphingBackground";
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
  Quote,
  Sparkles,
  Rocket,
  Award
} from "lucide-react";
import { agencyInfo, basicServices, premiumServices, testimonials, certifications } from "../mockData";

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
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
    <div className="pt-20 overflow-hidden relative">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <MorphingBackground className="absolute inset-0" />
        
        {/* Mouse Follower Effect */}
        <div 
          className="fixed w-6 h-6 bg-blue-500 rounded-full opacity-20 blur-sm pointer-events-none z-10 transition-transform duration-200 ease-out"
          style={{
            left: mousePosition.x - 12,
            top: mousePosition.y - 12,
            transform: `scale(${Math.sin(Date.now() / 1000) * 0.5 + 1.5})`
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <ScrollReveal direction="left" delay={200}>
              <div className="space-y-8">
                <div className="animate-bounce-in">
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 text-lg font-bold shadow-lg hover-glow">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Agence Digitale Premium
                  </Badge>
                </div>
                
                <div className="space-y-4">
                  <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-tight">
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent animate-gradient text-glow">
                      {agencyInfo.name}
                    </span>
                  </h1>
                  
                  <div className="relative">
                    <p className="text-3xl text-slate-700 font-bold mb-2 animate-slide-in-left animation-delay-300">
                      {agencyInfo.tagline}
                    </p>
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 rounded-full animate-scale-in animation-delay-500"></div>
                  </div>
                  
                  <ScrollReveal delay={600}>
                    <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                      {agencyInfo.description}
                    </p>
                  </ScrollReveal>
                </div>

                {/* Animated Stats */}
                <ScrollReveal delay={800}>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8">
                    {Object.entries(agencyInfo.stats).map(([key, value], index) => (
                      <div key={key} className="text-center group hover-lift">
                        <div className="relative">
                          <div className="text-4xl font-black text-blue-600 mb-2">
                            <AnimatedCounter end={value} suffix={key === 'satisfaction' ? '%' : '+'} />
                          </div>
                          <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
                        </div>
                        <div className="text-sm text-slate-600 font-medium capitalize">
                          {key === 'projects' ? 'Projets' : 
                           key === 'clients' ? 'Clients' : 
                           key === 'experience' ? 'Ans d\'exp.' : 'Satisfaction'}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>

                {/* CTA Buttons */}
                <ScrollReveal delay={1000}>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <Link to="/contact">
                      <Button className="group relative w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-6 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 btn-magnetic overflow-hidden">
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <Rocket className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                        Devis Gratuit
                        <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                      </Button>
                    </Link>
                    
                    <Link to="/services-premium">
                      <Button variant="outline" className="group w-full sm:w-auto border-3 border-slate-300 text-slate-700 hover:bg-slate-50 px-10 py-6 text-xl font-bold rounded-2xl transition-all duration-500 hover-lift hover:border-purple-400">
                        <Brain className="mr-3 h-6 w-6 group-hover:text-purple-600 transition-colors duration-300" />
                        Solutions IA
                      </Button>
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
            </ScrollReveal>

            {/* Right Column - Advanced 3D Visual */}
            <ScrollReveal direction="right" delay={400}>
              <div className="relative h-96 lg:h-[700px] overflow-hidden">
                {/* Main rotating ecosystem */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Outer orbital rings */}
                    <div className="absolute inset-0 w-96 h-96">
                      {/* Ring 1 - Outer most */}
                      <div className="absolute inset-0 border-2 border-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-spin-slow opacity-30" 
                           style={{animationDuration: '30s'}}></div>
                      
                      {/* Ring 2 - Middle */}
                      <div className="absolute inset-8 border-2 border-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-spin-slow opacity-40" 
                           style={{animationDuration: '20s', animationDirection: 'reverse'}}></div>
                      
                      {/* Ring 3 - Inner */}
                      <div className="absolute inset-16 border-3 border-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-spin-slow opacity-50" 
                           style={{animationDuration: '15s'}}></div>
                    </div>
                    
                    {/* Central core with pulsing effect */}
                    <div className="absolute inset-0 w-96 h-96 flex items-center justify-center">
                      <div className="relative w-32 h-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full shadow-2xl animate-pulse-glow">
                        <div className="absolute inset-2 bg-gradient-to-r from-blue-500 to-purple-700 rounded-full flex items-center justify-center overflow-hidden">
                          {/* Logo SVG intégré */}
                          <div className="text-center scale-75">
                            {/* Symbole cerveau */}
                            <svg 
                              viewBox="0 0 60 30" 
                              className="h-6 w-12 mx-auto mb-1"
                              fill="none" 
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path 
                                d="M15 8C10 8 8 12 10 16C12 20 15 22 20 20C25 18 28 16 30 12C32 8 28 6 25 8C22 10 20 8 18 6C16 4 14 6 15 8Z" 
                                stroke="white" 
                                strokeWidth="1.5" 
                                fill="none"
                              />
                              <path 
                                d="M45 8C50 8 52 12 50 16C48 20 45 22 40 20C35 18 32 16 30 12C28 8 32 6 35 8C38 10 40 8 42 6C44 4 46 6 45 8Z" 
                                stroke="white" 
                                strokeWidth="1.5" 
                                fill="none"
                              />
                              <path 
                                d="M20 12C22 14 25 14 28 12M32 12C35 14 38 14 40 12" 
                                stroke="white" 
                                strokeWidth="1" 
                                strokeLinecap="round"
                              />
                            </svg>
                            
                            {/* Texte NEOMARK */}
                            <div className="text-white text-xs font-black leading-none">
                              <div className="mb-0.5">
                                <span className="text-white">NEO</span>
                                <span className="text-cyan-300">M</span>
                                <span className="text-white">A</span>
                                <span className="text-cyan-300">R</span>
                                <span className="text-white">K</span>
                              </div>
                              <div className="text-[8px] font-medium tracking-wider opacity-80">
                                AGENCY
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Inner glow rings */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-ping"></div>
                        <div className="absolute -inset-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-10 animate-ping animation-delay-1000"></div>
                      </div>
                    </div>
                    
                    {/* Orbiting satellites with improved positioning */}
                    <div className="absolute inset-0 w-96 h-96 animate-spin-slow" style={{animationDuration: '40s'}}>
                      {/* Satellite 1 - Top */}
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl shadow-xl flex items-center justify-center animate-float">
                        <TrendingUp className="h-8 w-8 text-white" />
                      </div>
                      
                      {/* Satellite 2 - Right */}
                      <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 w-14 h-14 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl shadow-xl flex items-center justify-center animate-float-delayed">
                        <Zap className="h-7 w-7 text-white" />
                      </div>
                      
                      {/* Satellite 3 - Bottom */}
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-500 rounded-2xl shadow-xl flex items-center justify-center animate-float">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      
                      {/* Satellite 4 - Left */}
                      <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 w-14 h-14 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl shadow-xl flex items-center justify-center animate-float-delayed">
                        <Brain className="h-7 w-7 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Advanced floating metric cards */}
                <ParallaxSection speed={0.3}>
                  <div className="absolute top-16 left-8 group">
                    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-white/20">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="w-14 h-14 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <TrendingUp className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Retour sur Investissement</div>
                          <div className="text-3xl font-black text-emerald-600">
                            <AnimatedCounter end={450} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-emerald-100 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-2 rounded-full animate-pulse" style={{width: '95%'}}></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                <ParallaxSection speed={0.4}>
                  <div className="absolute top-48 right-4 group">
                    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-white/20">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="w-14 h-14 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <Users className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Génération de Leads</div>
                          <div className="text-3xl font-black text-blue-600">
                            +<AnimatedCounter end={300} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-blue-100 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full animate-pulse" style={{width: '85%'}}></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                <ParallaxSection speed={0.2}>
                  <div className="absolute bottom-20 left-16 group">
                    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-white/20">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <Zap className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Automatisation IA</div>
                          <div className="text-3xl font-black text-purple-600">
                            <AnimatedCounter end={90} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-purple-100 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full animate-pulse" style={{width: '90%'}}></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                <ParallaxSection speed={0.5}>
                  <div className="absolute bottom-32 right-12 group">
                    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-white/20">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="w-14 h-14 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <Target className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Taux de Conversion</div>
                          <div className="text-3xl font-black text-orange-600">
                            +<AnimatedCounter end={250} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-orange-100 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full animate-pulse" style={{width: '88%'}}></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                {/* Floating particles for extra dynamism */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-40 animate-float"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 3}s`,
                        animationDuration: `${2 + Math.random() * 3}s`
                      }}
                    />
                  ))}
                </div>

                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/15 to-pink-600/10 rounded-full blur-3xl animate-pulse"></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-32 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/30 to-pink-600/20 animate-gradient"></div>
        
        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 opacity-10" 
             style={{
               backgroundImage: `radial-gradient(circle at 25% 25%, #6366f1 2px, transparent 2px),
                               radial-gradient(circle at 75% 75%, #8b5cf6 1px, transparent 1px),
                               radial-gradient(circle at 50% 50%, #ec4899 1.5px, transparent 1.5px)`,
               backgroundSize: '50px 50px, 80px 80px, 60px 60px'
             }}>
        </div>
        
        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 animate-float blur-xl"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-25 animate-float-delayed blur-lg"></div>
          <div className="absolute bottom-32 left-1/3 w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-20 animate-float blur-lg"></div>
          <div className="absolute top-1/3 right-1/4 w-28 h-28 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-15 animate-float-delayed blur-xl"></div>
        </div>
        
        <MorphingBackground className="absolute inset-0 opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <ScrollReveal delay={200}>
            <div className="text-center mb-20">
              <Badge className="bg-purple-100 text-purple-800 px-6 py-3 mb-8 text-lg font-bold">
                <Award className="h-5 w-5 mr-2" />
                Nos Expertises
              </Badge>
              <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 text-glow">
                Solutions Digitales <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">Complètes</span>
              </h2>
              <p className="text-2xl text-gray-100 max-w-4xl mx-auto leading-relaxed">
                De la création de votre présence en ligne aux solutions d'automatisation avancées avec IA, 
                nous accompagnons votre transformation digitale.
              </p>
            </div>
          </ScrollReveal>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
            {basicServices.slice(0, 6).map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              return (
                <ScrollReveal key={service.id} delay={index * 150} direction="up">
                  <Card className="group border-0 shadow-2xl transition-all duration-500 transform hover:scale-105 bg-gradient-to-br from-white to-slate-50 card-3d overflow-hidden relative">
                    {/* Animated background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                    
                    <CardHeader className="pb-6 relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-xl">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors duration-300">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p className="text-slate-600 mb-6 leading-relaxed text-lg">{service.description}</p>
                      <div className="space-y-3">
                        <div className="text-2xl font-black text-blue-600">{service.price}</div>
                        <div className="text-sm text-slate-500 font-medium">{service.duration}</div>
                      </div>
                    </CardContent>

                    {/* Hover effect particles */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="absolute bottom-6 left-4 w-1 h-1 bg-purple-400 rounded-full animate-bounce animation-delay-500"></div>
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={600}>
            <div className="text-center">
              <Link to="/services-base">
                <Button className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 btn-magnetic">
                  <span className="group-hover:animate-shimmer">Voir tous nos services de base</span>
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Premium Services Highlight */}
      <section className="py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"1\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <ScrollReveal delay={200}>
            <div className="text-center mb-20">
              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 mb-8 text-xl font-black shadow-2xl animate-pulse-glow">
                <Sparkles className="h-6 w-6 mr-3" />
                Solutions Premium
              </Badge>
              <h2 className="text-5xl lg:text-7xl font-black mb-8">
                Révolutionnez votre Business avec <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent animate-gradient">l'IA</span>
              </h2>
              <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                Nos solutions premium intègrent l'intelligence artificielle pour automatiser, 
                optimiser et accélérer votre croissance de manière exponentielle.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-10 mb-16">
            {premiumServices.map((service, index) => {
              const IconComponent = getServiceIcon(service.icon);
              return (
                <ScrollReveal key={service.id} delay={index * 200} direction="up">
                  <Card className="group bg-white/10 backdrop-blur-lg border-white/20 text-white hover:bg-white/20 transition-all duration-500 transform hover:scale-105 card-3d relative overflow-hidden">
                    {service.popular && (
                      <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 text-sm font-bold">
                        ⭐ POPULAIRE
                      </div>
                    )}
                    
                    <CardHeader className="relative">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-2xl">
                          <IconComponent className="h-8 w-8 text-black" />
                        </div>
                      </div>
                      <CardTitle className="text-2xl font-bold group-hover:text-yellow-400 transition-colors duration-300">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-200 mb-6 text-lg leading-relaxed">{service.description}</p>
                      <div className="text-3xl font-black text-yellow-400 mb-3">{service.price}</div>
                      <div className="text-sm text-slate-400 mb-6">{service.duration}</div>
                      
                      {/* Key Benefits */}
                      <div className="space-y-3">
                        {service.benefits.slice(0, 2).map((benefit, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                            <span className="text-slate-200">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>

                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={800}>
            <div className="text-center">
              <Link to="/services-premium">
                <Button className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-12 py-6 text-2xl font-black rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110 btn-magnetic">
                  <Rocket className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="group-hover:animate-shimmer">Découvrir nos Solutions IA Premium</span>
                  <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative">
        <MorphingBackground className="absolute inset-0 opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <ScrollReveal delay={200}>
            <div className="text-center mb-20">
              <Badge className="bg-green-100 text-green-800 px-6 py-3 mb-8 text-lg font-bold">
                <Quote className="h-5 w-5 mr-2" />
                Témoignages Clients
              </Badge>
              <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-8">
                Ils nous font <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">confiance</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.id} delay={index * 200} direction="up">
                <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 bg-white hover:bg-gradient-to-br hover:from-white hover:to-green-50 card-3d relative overflow-hidden">
                  <CardContent className="p-10">
                    <div className="flex items-center mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 text-yellow-400 fill-current animate-bounce" style={{animationDelay: `${i * 0.1}s`}} />
                      ))}
                    </div>
                    
                    <Quote className="h-12 w-12 text-slate-300 mb-6 group-hover:text-green-400 transition-colors duration-300" />
                    
                    <p className="text-slate-700 mb-8 italic leading-relaxed text-lg">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover shadow-lg group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-lg">{testimonial.name}</div>
                        <div className="text-slate-600">{testimonial.role}</div>
                        <div className="text-slate-500 text-sm">{testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>

                  {/* Animated border on hover */}
                  <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg -z-10"></div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white opacity-5 rounded-full animate-blob"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-400 opacity-10 rounded-full animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <ScrollReveal delay={200}>
            <Rocket className="h-20 w-20 text-yellow-400 mx-auto mb-8 animate-bounce" />
            <h2 className="text-5xl lg:text-7xl font-black mb-8 text-glow">
              Prêt à Transformer votre <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Business ?</span>
            </h2>
            <p className="text-2xl mb-12 opacity-90 leading-relaxed max-w-4xl mx-auto">
              Obtenez votre devis gratuit et découvrez comment nos solutions peuvent 
              propulser votre entreprise vers de nouveaux sommets.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Link to="/contact">
                <Button className="group bg-white text-blue-600 hover:bg-gray-100 px-12 py-6 text-2xl font-black rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110 btn-magnetic">
                  <Award className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform duration-300" />
                  Devis Gratuit Personnalisé
                </Button>
              </Link>
              <a href={`tel:${agencyInfo.contact.phone}`}>
                <Button variant="outline" className="group border-4 border-white text-white hover:bg-white hover:text-blue-600 px-12 py-6 text-2xl font-black rounded-2xl transition-all duration-500 transform hover:scale-105">
                  <span className="group-hover:animate-pulse">Appelez-nous Maintenant</span>
                </Button>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
};

export default HomePage;