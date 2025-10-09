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
  Clock,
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
      {/* React 19 Native SEO Metadata */}
      <title>NEOMARK AGENCY - Agence Marketing IA & Automatisation Marketing | Growth Marketing</title>
      <meta name="description" content="Agence marketing IA spécialisée en automatisation marketing et intelligence artificielle. Optimisation des ventes par l'IA, funnel de conversion intelligent, génération de leads automatisée. Boostez votre croissance avec nos stratégies marketing automatisées." />
      <meta name="keywords" content="agence marketing IA, automatisation marketing, agence d'intelligence artificielle, growth marketing, marketing automation, agence digitale IA, stratégie marketing automatisée, optimisation des ventes par l'IA, funnel de conversion intelligent, génération de leads automatisée" />
      <meta name="author" content="NEOMARK AGENCY" />
      <link rel="canonical" href={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/`} />
      
      {/* Open Graph tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/`} />
      <meta property="og:title" content="NEOMARK AGENCY - Agence Marketing IA & Automatisation Marketing" />
      <meta property="og:description" content="Agence marketing IA spécialisée en automatisation marketing et intelligence artificielle. Optimisation des ventes par l'IA, funnel de conversion intelligent, génération de leads automatisée." />
      <meta property="og:image" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/images/neomark-og-image.jpg`} />
      <meta property="og:site_name" content="NEOMARK AGENCY" />
      <meta property="og:locale" content="fr_FR" />
      
      {/* Twitter Cards */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/`} />
      <meta property="twitter:title" content="NEOMARK AGENCY - Agence Marketing IA & Automatisation Marketing" />
      <meta property="twitter:description" content="Agence marketing IA spécialisée en automatisation marketing et intelligence artificielle. Optimisation des ventes par l'IA, funnel de conversion intelligent, génération de leads automatisée." />
      <meta property="twitter:image" content={`${process.env.REACT_APP_BASE_URL || process.env.REACT_APP_BACKEND_URL || 'https://agency-upgrade-1.preview.emergentagent.com'}/images/neomark-og-image.jpg`} />
      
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
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-8xl font-black text-slate-900 leading-tight">
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent animate-gradient text-glow">
                      NEOMARK AGENCY
                    </span>
                    <br />
                    <span className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                      Agence Marketing IA & Automatisation
                    </span>
                  </h1>
                  
                  <div className="relative">
                    <p className="text-xl sm:text-2xl lg:text-3xl text-slate-700 font-bold mb-2 animate-slide-in-left animation-delay-300">
                      {agencyInfo.tagline}
                    </p>
                    <div className="absolute -left-2 sm:-left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 rounded-full animate-scale-in animation-delay-500"></div>
                  </div>
                  
                  <ScrollReveal delay={600}>
                    <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
                      {agencyInfo.description}
                    </p>
                  </ScrollReveal>
                </div>

                {/* Animated Stats */}
                <ScrollReveal delay={800}>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 py-8">
                    {Object.entries(agencyInfo.stats).map(([key, value], index) => (
                      <div key={key} className="text-center group hover-lift">
                        <div className="relative">
                          <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-blue-600 mb-2">
                            <AnimatedCounter end={value} suffix={key === 'satisfaction' ? '%' : '+'} />
                          </div>
                          <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600 font-medium capitalize">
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
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <Link to="/contact" className="w-full sm:w-auto">
                      <Button className="group relative w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 btn-magnetic overflow-hidden">
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <Rocket className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6 group-hover:rotate-12 transition-transform duration-300" />
                        Devis Gratuit
                        <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6 group-hover:translate-x-2 transition-transform duration-300" />
                      </Button>
                    </Link>
                    
                    <Link to="/services-premium" className="w-full sm:w-auto">
                      <Button variant="outline" className="group w-full border-3 border-slate-300 text-slate-700 hover:bg-slate-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-2xl transition-all duration-500 hover-lift hover:border-purple-400">
                        <Brain className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6 group-hover:text-purple-600 transition-colors duration-300" />
                        Solutions IA
                      </Button>
                    </Link>
                  </div>
                </ScrollReveal>
              </div>
            </ScrollReveal>

            {/* Right Column - Futuristic AI Visual */}
            <ScrollReveal direction="right" delay={400}>
              <div className="relative h-64 sm:h-96 lg:h-[700px] overflow-hidden">
                {/* Neural Network Background */}
                <div className="absolute inset-0 opacity-30">
                  <svg className="w-full h-full" viewBox="0 0 800 600">
                    {/* Neural connections */}
                    {[...Array(20)].map((_, i) => (
                      <g key={i}>
                        <line
                          x1={Math.random() * 800}
                          y1={Math.random() * 600}
                          x2={Math.random() * 800}
                          y2={Math.random() * 600}
                          stroke="url(#neuralGradient)"
                          strokeWidth="1"
                          opacity="0.6"
                          className="animate-pulse"
                          style={{animationDelay: `${Math.random() * 3}s`}}
                        />
                        <circle
                          cx={Math.random() * 800}
                          cy={Math.random() * 600}
                          r="2"
                          fill="#60a5fa"
                          className="animate-ping"
                          style={{animationDelay: `${Math.random() * 2}s`}}
                        />
                      </g>
                    ))}
                    <defs>
                      <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="50%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Hexagonal Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 800 600">
                    {[...Array(12)].map((_, i) => (
                      <polygon
                        key={i}
                        points="50,15 85,35 85,65 50,85 15,65 15,35"
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="1"
                        transform={`translate(${(i % 4) * 180 + 50}, ${Math.floor(i / 4) * 150 + 50}) scale(0.8)`}
                        className="animate-pulse"
                        style={{animationDelay: `${i * 0.2}s`}}
                      />
                    ))}
                  </svg>
                </div>

                {/* Floating Data Particles */}
                <div className="absolute inset-0">
                  {[...Array(30)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float opacity-70"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 4}s`,
                        animationDuration: `${3 + Math.random() * 4}s`,
                        boxShadow: '0 0 10px #22d3ee'
                      }}
                    />
                  ))}
                </div>

                {/* Central AI Core */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Outer rotating rings with AI aesthetic */}
                    <div className="absolute inset-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96">
                      {/* Ring 1 - Outer AI ring */}
                      <div className="absolute inset-0 rounded-full animate-spin-slow opacity-40" 
                           style={{
                             animationDuration: '25s',
                             background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)',
                             padding: '2px'
                           }}>
                        <div className="w-full h-full bg-transparent rounded-full border-2 border-dashed border-cyan-400"></div>
                      </div>
                      
                      {/* Ring 2 - Middle data ring */}
                      <div className="absolute inset-8 rounded-full animate-spin-slow opacity-50" 
                           style={{
                             animationDuration: '18s', 
                             animationDirection: 'reverse',
                             background: 'conic-gradient(from 180deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4)',
                             padding: '1px'
                           }}>
                        <div className="w-full h-full bg-transparent rounded-full border border-dotted border-blue-400"></div>
                      </div>
                      
                      {/* Ring 3 - Inner neural ring */}
                      <div className="absolute inset-16 border-2 border-purple-400 rounded-full animate-spin-slow opacity-60" 
                           style={{animationDuration: '12s'}}>
                        {/* Neural nodes on the ring */}
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-ping"
                            style={{
                              top: '50%',
                              left: '50%',
                              transform: `rotate(${i * 45}deg) translateX(60px) translateY(-50%)`,
                              animationDelay: `${i * 0.3}s`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Central AI Core with integrated NEOMARK */}
                    <div className="absolute inset-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 flex items-center justify-center">
                      <div className="relative w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden">
                        {/* Animated background with AI matrix effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900 animate-pulse-glow"></div>
                        
                        {/* Matrix rain effect */}
                        <div className="absolute inset-0 opacity-30">
                          {[...Array(6)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute bg-gradient-to-b from-cyan-400 to-transparent w-0.5 animate-pulse"
                              style={{
                                left: `${15 + i * 15}%`,
                                height: '100%',
                                animationDelay: `${i * 0.5}s`,
                                animationDuration: '2s'
                              }}
                            />
                          ))}
                        </div>
                        
                        {/* Central content */}
                        <div className="absolute inset-2 bg-gradient-to-br from-blue-800/90 via-purple-800/90 to-cyan-800/90 rounded-full flex flex-col items-center justify-center backdrop-blur-sm border border-cyan-400/30">
                          {/* Nouveau Logo Central */}
                          <div className="w-12 h-12 sm:w-16 sm:h-16 mb-2 rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-2xl">
                            <img 
                              src="https://customer-assets.emergentagent.com/job_futuristic-ai-8/artifacts/pv2hwopq_WhatsApp%20Image%202025-10-02%20at%2000.06.38.jpeg"
                              alt="Neomark Agency Logo"
                              className="w-full h-full object-cover animate-pulse"
                            />
                          </div>
                          
                          {/* Agency name removed as requested */}
                          
                          {/* AI Data Flow indicators */}
                          <div className="absolute inset-0">
                            {[...Array(4)].map((_, i) => (
                              <div
                                key={i}
                                className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-60"
                                style={{
                                  top: `${25 + Math.sin(i * Math.PI / 2) * 30}%`,
                                  left: `${50 + Math.cos(i * Math.PI / 2) * 30}%`,
                                  animationDelay: `${i * 0.4}s`,
                                  boxShadow: '0 0 8px #22d3ee'
                                }}
                              />
                            ))}
                          </div>
                        </div>
                        
                        {/* Outer glow rings */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full animate-ping"></div>
                        <div className="absolute -inset-8 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-full animate-ping animation-delay-1000"></div>
                      </div>
                    </div>
                    
                    {/* AI Satellites with tech icons */}
                    <div className="absolute inset-0 w-96 h-96 animate-spin-slow" style={{animationDuration: '40s'}}>
                      {/* AI Processing Satellite */}
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 group">
                        <div className="w-18 h-18 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl shadow-2xl flex items-center justify-center animate-float border-2 border-emerald-300">
                          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 bg-emerald-400 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity animate-pulse"></div>
                      </div>
                      
                      {/* Neural Network Satellite */}
                      <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 group">
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl shadow-2xl flex items-center justify-center animate-float-delayed border-2 border-orange-300">
                          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 bg-orange-400 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity animate-pulse"></div>
                      </div>
                      
                      {/* Machine Learning Satellite */}
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 group">
                        <div className="w-14 h-14 bg-gradient-to-r from-pink-400 to-rose-500 rounded-2xl shadow-2xl flex items-center justify-center animate-float border-2 border-pink-300">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="absolute inset-0 bg-pink-400 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity animate-pulse"></div>
                      </div>
                      
                      {/* Data Analytics Satellite */}
                      <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 group">
                        <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl shadow-2xl flex items-center justify-center animate-float-delayed border-2 border-cyan-300">
                          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 bg-cyan-400 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Advanced AI Metric Cards */}
                <ParallaxSection speed={0.3}>
                  <div className="absolute top-16 left-8 group">
                    <div className="bg-gradient-to-br from-white/95 to-white/85 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-emerald-300/30">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg relative">
                          <TrendingUp className="h-7 w-7 text-white drop-shadow-lg" />
                          <div className="absolute inset-0 bg-emerald-400 rounded-2xl opacity-0 group-hover:opacity-30 animate-pulse"></div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-1">AI-Powered ROI</div>
                          <div className="text-3xl font-black text-emerald-600 leading-none">
                            <AnimatedCounter end={450} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full h-2 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full animate-pulse shadow-lg" style={{width: '95%'}}></div>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                <ParallaxSection speed={0.4}>
                  <div className="absolute top-48 right-4 group">
                    <div className="bg-gradient-to-br from-white/95 to-white/85 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-blue-300/30">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg relative">
                          <Users className="h-7 w-7 text-white drop-shadow-lg" />
                          <div className="absolute inset-0 bg-blue-400 rounded-2xl opacity-0 group-hover:opacity-30 animate-pulse"></div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">Smart Lead Gen</div>
                          <div className="text-3xl font-black text-blue-600 leading-none">
                            +<AnimatedCounter end={300} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full h-2 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 h-full rounded-full animate-pulse shadow-lg" style={{width: '85%'}}></div>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                <ParallaxSection speed={0.2}>
                  <div className="absolute bottom-20 left-16 group">
                    <div className="bg-gradient-to-br from-white/95 to-white/85 backdrop-blur-lg rounded-3xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-purple-300/30">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg relative">
                          <Brain className="h-7 w-7 text-white drop-shadow-lg" />
                          <div className="absolute inset-0 bg-purple-400 rounded-2xl opacity-0 group-hover:opacity-30 animate-pulse"></div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-purple-700 uppercase tracking-wider mb-1">AI Automation</div>
                          <div className="text-3xl font-black text-purple-600 leading-none">
                            <AnimatedCounter end={90} suffix="%" />
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-gradient-to-r from-purple-100 to-pink-100 rounded-full h-2 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 h-full rounded-full animate-pulse shadow-lg" style={{width: '90%'}}></div>
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                </ParallaxSection>

                {/* Holographic effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/10 to-cyan-600/5 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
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
                  <Card className="group border-0 shadow-2xl transition-all duration-500 transform hover:scale-105 bg-gradient-to-br from-white to-slate-50 card-3d overflow-hidden relative h-full flex flex-col">
                    {/* Animated background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                    
                    <CardHeader className="pb-6 relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-xl">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors duration-300 min-h-[60px] flex items-center">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10 flex-1 flex flex-col">
                      <p className="text-slate-600 mb-6 leading-relaxed text-lg flex-1">{service.description}</p>
                      <div className="flex items-center gap-3 mt-auto">
                        <div className="text-2xl font-black text-blue-600">{service.price}</div>
                        <div className="text-sm text-slate-500 font-medium">• {service.duration}</div>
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

      {/* Section SEO - Pourquoi choisir une agence digitale */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Pourquoi Choisir une Agence Digitale Professionnelle ?
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                Dans un monde où la présence digitale détermine le succès d'une entreprise, 
                faire appel à une agence spécialisée devient essentiel pour rester compétitif.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ScrollReveal delay={200}>
              <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Expertise Technique Approfondie</h3>
                <p className="text-slate-600 leading-relaxed">
                  Nos experts maîtrisent les dernières technologies web, SEO, et marketing digital pour 
                  maximiser votre retour sur investissement et améliorer votre visibilité en ligne.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Gain de Temps et d'Efficacité</h3>
                <p className="text-slate-600 leading-relaxed">
                  Concentrez-vous sur votre cœur de métier pendant que nous nous occupons de votre 
                  stratégie digitale. Une approche professionnelle qui vous fait gagner un temps précieux.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Résultats Mesurables et ROI</h3>
                <p className="text-slate-600 leading-relaxed">
                  Avec des outils d'analyse avancés et un suivi constant, nous vous garantissons 
                  des résultats transparents et un retour sur investissement optimisé.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section IA Marketing - Contenu riche SEO */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <Badge className="bg-blue-100 text-blue-800 px-6 py-2 mb-6">
                🚀 Intelligence Artificielle Marketing
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Révolutionnez votre Marketing avec l'Intelligence Artificielle
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                En tant qu'agence marketing IA de pointe, nous intégrons l'automatisation marketing et l'intelligence artificielle 
                pour optimiser vos ventes et créer des stratégies marketing automatisées ultra-performantes.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <ScrollReveal direction="left">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">
                  Automatisation Marketing et Growth Marketing IA
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Notre agence d'intelligence artificielle transforme votre approche marketing grâce à l'automatisation marketing avancée. 
                  Nous créons des funnels de conversion intelligents qui s'adaptent automatiquement aux comportements de vos prospects, 
                  optimisant chaque étape de votre parcours client.
                </p>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  La <Link to="/services-premium" className="text-blue-600 hover:text-blue-800 font-semibold">génération de leads automatisée</Link> devient un jeu d'enfant avec nos algorithmes d'IA qui identifient les prospects 
                  les plus qualifiés et personnalisent automatiquement vos campagnes pour maximiser les conversions.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge className="bg-green-100 text-green-800">Automatisation Marketing</Badge>
                  <Badge className="bg-blue-100 text-blue-800">Growth Marketing</Badge>
                  <Badge className="bg-purple-100 text-purple-800">IA Prédictive</Badge>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white">
                <Brain className="h-16 w-16 mb-6 text-blue-200" />
                <h4 className="text-2xl font-bold mb-4">CRM Intelligent & Optimisation des Ventes par l'IA</h4>
                <p className="mb-6 leading-relaxed">
                  Notre CRM intelligent analyse automatiquement vos données client pour prédire les opportunités de vente 
                  et automatiser vos follow-ups. L'optimisation des ventes par l'IA augmente votre taux de conversion de 300% en moyenne.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Zap className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span>Scoring automatique des prospects par IA</span>
                  </li>
                  <li className="flex items-center">
                    <Zap className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span>Personnalisation des messages en temps réel</span>
                  </li>
                  <li className="flex items-center">
                    <Zap className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span>Prédiction des comportements d'achat</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal delay={200}>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-blue-100">
                <Target className="h-12 w-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-4">Copywriting avec IA</h4>
                <p className="text-slate-600 leading-relaxed">
                  Notre agence de création de contenu IA génère automatiquement des textes performants, 
                  personnalisés selon votre audience et optimisés pour les conversions.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100">
                <Mail className="h-12 w-12 text-purple-600 mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-4">Chatbot Marketing</h4>
                <p className="text-slate-600 leading-relaxed">
                  Automatisez vos conversations client avec nos chatbots marketing intelligents qui qualifient 
                  automatiquement vos prospects et programment des rendez-vous.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
                <BarChart3 className="h-12 w-12 text-green-600 mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-4">Automatisation des Tâches</h4>
                <p className="text-slate-600 leading-relaxed">
                  L'<Link to="/services-base" className="text-green-600 hover:text-green-800 font-semibold">automatisation des tâches commerciales</Link> libère votre équipe des actions répétitives, 
                  permettant de se concentrer sur la stratégie et la relation client. <Link to="/blog" className="text-blue-600 hover:text-blue-800">Découvrez nos guides</Link> pour optimiser vos processus.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section SEO - Services digitaux en détail */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Services Digitaux Complets pour Votre Croissance
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                De la création de site web au référencement naturel SEO, en passant par la publicité Google Ads 
                et la gestion des réseaux sociaux, découvrez comment nous pouvons transformer votre présence digitale.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">
                  Création de Site Web Professionnel et Référencement SEO
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Un site web professionnel est la base de votre succès digital. Nos développeurs créent 
                  des sites responsives, optimisés pour le référencement naturel (SEO) et conçus pour 
                  convertir vos visiteurs en clients.
                </p>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Design responsive adapté à tous les appareils
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Optimisation SEO pour améliorer votre référencement Google
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Temps de chargement optimisé pour une meilleure expérience utilisateur
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    Sécurité renforcée avec certificat SSL inclus
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-4">Marketing Digital et Publicité en Ligne</h4>
                  <p className="mb-6 leading-relaxed">
                    Maximisez votre visibilité avec nos stratégies de marketing digital : 
                    Google Ads, publicités Facebook et Instagram, email marketing et gestion des réseaux sociaux.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 mr-3" />
                      Campagnes Google Ads optimisées pour le ROI
                    </li>
                    <li className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 mr-3" />
                      Publicités Meta (Facebook & Instagram) ciblées
                    </li>
                    <li className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 mr-3" />
                      Stratégies de contenu pour les réseaux sociaux
                    </li>
                    <li className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 mr-3" />
                      Analytics et reporting détaillé des performances
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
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
                      <div className="flex items-center gap-3 mb-6">
                        <div className="text-3xl font-black text-yellow-400">{service.price}</div>
                        <div className="text-sm text-slate-400">• {service.duration}</div>
                      </div>
                      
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
                  <span className="group-hover:animate-shimmer">Découvrir nos Solutions Automatisation Premium</span>
                  <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section SEO - FAQ Agence Digitale */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Questions Fréquentes sur nos Services Digitaux
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                Découvrez tout ce qu'il faut savoir sur la création de site web, le référencement SEO, 
                les campagnes Google Ads et notre accompagnement digital personnalisé.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollReveal direction="left">
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Combien coûte la création d'un site web professionnel ?
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Nos prix commencent à 145€/mois pour un site vitrine complet avec hébergement, nom de domaine, 
                    certificat SSL et optimisation SEO basique. Pour un site plus avancé avec référencement premium, 
                    comptez 235€/mois. Tous nos tarifs incluent la maintenance et les mises à jour de sécurité.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Comment améliorer le référencement naturel SEO de mon site ?
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Notre stratégie SEO comprend l'optimisation technique, la recherche de mots-clés, 
                    la création de contenu optimisé, le netlinking et le suivi des performances. 
                    Nous utilisons des outils professionnels pour analyser la concurrence et positionner 
                    votre site sur Google de manière durable.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Quelle est l'efficacité des campagnes Google Ads ?
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Nos campagnes Google Ads génèrent en moyenne un ROI de 300% à 500%. 
                    Nous optimisons constamment les mots-clés, les annonces et le ciblage pour 
                    maximiser votre retour sur investissement publicitaire et réduire le coût par clic.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Proposez-vous la gestion des réseaux sociaux ?
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Oui ! Notre Pack ORGANIC inclut la création et gestion d'Instagram professionnel, 
                    la création de visuels, la rédaction de posts optimisés avec hashtags ciblés, 
                    et l'animation de communauté. Formules de 4 à 8 posts par mois selon vos besoins.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Combien de temps pour voir les résultats SEO ?
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Les premiers résultats SEO apparaissent généralement entre 3 à 6 mois. 
                    Cependant, l'optimisation technique et l'amélioration de l'expérience utilisateur 
                    ont un impact immédiat. Nous fournissons des rapports mensuels détaillés pour suivre les progrès.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Incluez-vous la formation aux outils digitaux ?
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Absolument ! Tous nos packs incluent une formation personnalisée pour vous permettre 
                    de gérer votre site web, comprendre vos statistiques et optimiser votre présence digitale. 
                    Support technique illimité par email et téléphone.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section SEO - Pourquoi nous choisir localement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Votre Partenaire Digital de Confiance
              </h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                Agence digitale spécialisée dans la création de sites web, le référencement SEO et le marketing digital. 
                Nous accompagnons les entreprises de toutes tailles dans leur transformation numérique avec des solutions personnalisées et efficaces.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-8">
            <ScrollReveal delay={200}>
              <Card className="h-full flex flex-col border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-white">
                <CardContent className="p-8 flex-1">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">200+ Sites Web Créés</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Plus de 200 sites web professionnels créés pour des entreprises de tous secteurs. 
                    De la TPE à la grande entreprise, nous maîtrisons tous les enjeux du web moderne : 
                    responsive design, vitesse de chargement, sécurité et référencement naturel.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <Card className="h-full flex flex-col border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-white">
                <CardContent className="p-8 flex-1">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">ROI Moyen de 400%</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Nos stratégies digitales génèrent un retour sur investissement moyen de 400%. 
                    Grâce à l'optimisation SEO, aux campagnes Google Ads ciblées et à l'automatisation marketing, 
                    vos investissements digitaux deviennent rapidement rentables.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <Card className="h-full flex flex-col border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-white">
                <CardContent className="p-8 flex-1">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Support 24/7</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Équipe dédiée disponible pour répondre à toutes vos questions techniques, 
                    optimiser vos campagnes et vous accompagner dans l'utilisation de vos outils digitaux. 
                    Hotline téléphonique, support email et maintenance proactive incluse.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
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
                <Card className="group border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 bg-white hover:bg-gradient-to-br hover:from-white hover:to-green-50 card-3d relative overflow-hidden h-full flex flex-col">
                  <CardContent className="p-10 flex-1 flex flex-col">
                    <div className="flex items-center mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 text-yellow-400 fill-current animate-bounce" style={{animationDelay: `${i * 0.1}s`}} />
                      ))}
                    </div>
                    
                    <Quote className="h-12 w-12 text-slate-300 mb-6 group-hover:text-green-400 transition-colors duration-300" />
                    
                    <p className="text-slate-700 mb-8 italic leading-relaxed text-lg flex-grow">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center space-x-4 mt-auto">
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