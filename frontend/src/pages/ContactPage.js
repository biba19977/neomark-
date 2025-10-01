import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import WhatsAppButton from "../components/WhatsAppButton";
import AnimatedBackground from "../components/AnimatedBackground";
import { useToast } from "../hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle, 
  CheckCircle,
  Star,
  Zap,
  Target,
  Calendar,
  Brain,
  Cpu,
  Database,
  Network,
  Sparkles,
  Rocket,
  Globe,
  Shield
} from "lucide-react";
import { agencyInfo } from "../mockData";

const ContactPage = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form states
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    subject: location.state?.selectedService || "Demande générale"
  });
  
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    services: [],
    budget: "",
    timeline: "",
    description: "",
    projectType: location.state?.selectedService || ""
  });

  const [activeForm, setActiveForm] = useState("contact");

  const services = [
    "Création de site web",
    "SEO & Référencement", 
    "Publicités Meta & Google",
    "Gestion réseaux sociaux",
    "Email marketing",
    "Analytics & Reporting",
    "Génération de leads IA",
    "Automatisation des tâches",
    "Solutions IA personnalisées"
  ];

  const budgetRanges = [
    "Moins de 1 000€",
    "1 000€ - 5 000€", 
    "5 000€ - 15 000€",
    "15 000€ - 30 000€",
    "Plus de 30 000€",
    "À discuter"
  ];

  const timelineOptions = [
    "Urgent (moins de 1 mois)",
    "1-3 mois",
    "3-6 mois", 
    "6 mois et plus",
    "Pas de contrainte"
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${BACKEND_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: "Message envoyé !",
          description: data.message,
        });
        setContactForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
          subject: "Demande générale"
        });
      } else {
        throw new Error(data.message || "Erreur lors de l'envoi du message");
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous appeler directement.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${BACKEND_URL}/api/quote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quoteForm),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: "Demande de devis envoyée !",
          description: data.message,
        });
        setQuoteForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          website: "",
          services: [],
          budget: "",
          timeline: "",
          description: "",
          projectType: ""
        });
      } else {
        throw new Error(data.message || "Erreur lors de l'envoi de la demande de devis");
      }
    } catch (error) {
      console.error('Error submitting quote form:', error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous appeler directement.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleServiceToggle = (service) => {
    setQuoteForm(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Advanced Neural Network Background */}
      <div className="fixed inset-0 opacity-15">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          {[...Array(40)].map((_, i) => (
            <g key={i}>
              <line
                x1={Math.random() * 1200}
                y1={Math.random() * 800}
                x2={Math.random() * 1200}
                y2={Math.random() * 800}
                stroke="url(#contactNeuralGradient)"
                strokeWidth="1.5"
                opacity="0.6"
                className="animate-pulse"
                style={{animationDelay: `${Math.random() * 5}s`}}
              />
              <circle
                cx={Math.random() * 1200}
                cy={Math.random() * 800}
                r="2.5"
                fill="#22d3ee"
                className="animate-ping"
                style={{animationDelay: `${Math.random() * 4}s`}}
              />
            </g>
          ))}
          <defs>
            <linearGradient id="contactNeuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Holographic Data Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              background: `linear-gradient(45deg, #22d3ee, #3b82f6, #8b5cf6)`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 8}s`,
              boxShadow: '0 0 10px #22d3ee',
              opacity: 0.8
            }}
          />
        ))}
      </div>

      {/* Quantum Contact Grid */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 80%, #22d3ee 2px, transparent 2px),
              radial-gradient(circle at 80% 20%, #3b82f6 1.5px, transparent 1.5px),
              radial-gradient(circle at 40% 40%, #8b5cf6 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px, 150px 150px, 120px 120px'
          }}>
        </div>
      </div>

      {/* Hero Section - Futuristic */}
      <section className="relative py-32 overflow-hidden">
        {/* AI Circuit Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 600">
            {[...Array(15)].map((_, i) => (
              <rect
                key={i}
                x={Math.random() * 900}
                y={Math.random() * 500}
                width="4"
                height="30"
                fill="#22d3ee"
                transform={`rotate(${Math.random() * 360} ${Math.random() * 900} ${Math.random() * 500})`}
                className="animate-pulse"
                style={{animationDelay: `${i * 0.4}s`}}
              />
            ))}
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 mb-8 text-xl font-black shadow-2xl animate-pulse-glow">
            <Sparkles className="h-6 w-6 mr-3" />
            Contact Néomark Agency
          </Badge>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-8xl font-black text-white mb-8 leading-tight">
            Connectez-vous à <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">l'Avenir Digital</span>
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl text-slate-200 max-w-4xl mx-auto mb-12 leading-relaxed">
            Notre équipe d'experts IA vous accompagne pour transformer vos idées en solutions digitales révolutionnaires. 
            Commencez votre transformation dès maintenant.
          </p>
          
          {/* Enhanced Futuristic Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 max-w-5xl mx-auto mb-12">
            {[
              { value: "24h", label: "Réponse Garantie", icon: Clock, color: "from-cyan-400 to-blue-500" },
              { value: "Gratuit", label: "Consultation IA", icon: Brain, color: "from-blue-400 to-purple-500" },
              { value: "200+", label: "Projets IA", icon: Rocket, color: "from-purple-400 to-pink-500" },
              { value: "98%", label: "Satisfaction Client", icon: Star, color: "from-pink-400 to-cyan-400" }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-3xl p-4 sm:p-6 border border-cyan-400/30 hover:border-cyan-400/70 transition-all duration-500 transform hover:scale-105 group">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:rotate-12 transition-transform duration-500 shadow-2xl`}>
                    <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white mb-2">{stat.value}</div>
                  <div className="text-slate-300 font-semibold text-sm sm:text-base">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* AI Integration Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-cyan-400/30">
              <div className="flex items-center gap-2 sm:gap-3">
                <Brain className="h-4 w-4 sm:h-6 sm:w-6 text-cyan-400" />
                <span className="text-white font-semibold text-sm sm:text-base">IA Conversationnelle</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-blue-400/30">
              <div className="flex items-center gap-2 sm:gap-3">
                <Database className="h-4 w-4 sm:h-6 sm:w-6 text-blue-400" />
                <span className="text-white font-semibold text-sm sm:text-base">Smart Analytics</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-purple-400/30">
              <div className="flex items-center gap-2 sm:gap-3">
                <Network className="h-4 w-4 sm:h-6 sm:w-6 text-purple-400" />
                <span className="text-white font-semibold text-sm sm:text-base">Automatisation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Forms - Futuristic Design */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information - Enhanced AI Design */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-lg text-white sticky top-24 border border-cyan-400/30 relative overflow-hidden">
                {/* Animated background on the card */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Neural connection lines inside card */}
                <div className="absolute inset-0 opacity-20">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute bg-gradient-to-r from-cyan-400/30 to-transparent w-0.5 animate-pulse"
                      style={{
                        left: `${20 + i * 15}%`,
                        height: '100%',
                        animationDelay: `${i * 0.5}s`,
                        animationDuration: '3s'
                      }}
                    />
                  ))}
                </div>

                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-bold mb-6 flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    Hub de Communication IA
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold mb-2 text-cyan-400">Ligne Directe IA</div>
                      <a href={`tel:${agencyInfo.contact.phone}`} className="text-slate-200 hover:text-cyan-400 transition-colors font-medium text-lg">
                        {agencyInfo.contact.phone}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold mb-2 text-blue-400">Contact Digital</div>
                      <a href={`mailto:${agencyInfo.contact.email}`} className="text-slate-200 hover:text-blue-400 transition-colors font-medium">
                        {agencyInfo.contact.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold mb-2 text-purple-400">Hub Innovation</div>
                      <div className="text-slate-200 font-medium">{agencyInfo.contact.address}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold mb-2 text-green-400">Disponibilité IA</div>
                      <div className="text-slate-200 font-medium">{agencyInfo.contact.hours}</div>
                    </div>
                  </div>

                  {/* AI-Enhanced Quick Contact Options */}
                  <div className="pt-6 border-t border-cyan-400/30 relative">
                    <div className="font-bold mb-6 text-cyan-400 flex items-center">
                      <Zap className="h-5 w-5 mr-2" />
                      Contact Intelligent Instantané
                    </div>
                    <div className="flex flex-col space-y-4">
                      <a 
                        href={`tel:${agencyInfo.contact.phone}`}
                        className="group w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 py-4 px-6 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl font-bold"
                      >
                        <Phone className="h-5 w-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                        Appel IA Immédiat
                      </a>
                      <a 
                        href={`https://wa.me/${agencyInfo.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 py-4 px-6 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl font-bold"
                      >
                        <MessageCircle className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform duration-300" />
                        Chat WhatsApp
                      </a>
                    </div>
                    
                    {/* AI Status Indicator */}
                    <div className="mt-6 flex items-center justify-center">
                      <div className="flex items-center bg-green-500/20 border border-green-400/30 rounded-full px-4 py-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                        <span className="text-green-400 text-sm font-medium">IA Active 24/7</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI-Enhanced Forms */}
            <div className="lg:col-span-2">
              {/* Futuristic Form Toggle */}
              <div className="flex justify-center mb-12">
                <div className="bg-white/10 backdrop-blur-lg border border-cyan-400/30 rounded-3xl p-3 inline-flex shadow-2xl">
                  <button
                    onClick={() => setActiveForm("contact")}
                    className={`px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform ${
                      activeForm === "contact"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105"
                        : "text-slate-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Mail className="h-5 w-5 mr-3 inline" />
                    Message IA Rapide
                  </button>
                  <button
                    onClick={() => setActiveForm("quote")}
                    className={`px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform ${
                      activeForm === "quote"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105"
                        : "text-slate-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Target className="h-5 w-5 mr-3 inline" />
                    Devis IA Personnalisé
                  </button>
                </div>
              </div>

              {/* AI-Enhanced Contact Form */}
              {activeForm === "contact" && (
                <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-lg border border-cyan-400/30 relative overflow-hidden">
                  {/* Neural network overlay on form */}
                  <div className="absolute inset-0 opacity-10">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-gradient-to-r from-cyan-400/30 to-transparent w-0.5 animate-pulse"
                        style={{
                          left: `${15 + i * 12}%`,
                          height: '100%',
                          animationDelay: `${i * 0.3}s`,
                          animationDuration: '2.5s'
                        }}
                      />
                    ))}
                  </div>

                  <CardHeader className="relative z-10">
                    <CardTitle className="text-3xl font-black text-white flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <Brain className="h-6 w-6" />
                      </div>
                      Communication IA Intelligente
                    </CardTitle>
                    <p className="text-slate-200 text-lg leading-relaxed">
                      Connectez-vous à notre système IA avancé. Réponse garantie sous 24h avec analyse prédictive de vos besoins.
                    </p>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <form onSubmit={handleContactSubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="group">
                          <Label htmlFor="contact-name" className="text-cyan-400 font-bold flex items-center mb-3">
                            <Cpu className="h-4 w-4 mr-2" />
                            Identité Digitale *
                          </Label>
                          <Input
                            id="contact-name"
                            value={contactForm.name}
                            onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                            placeholder="Votre nom complet"
                            required
                            className="bg-white/10 border-cyan-400/30 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-cyan-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                        <div className="group">
                          <Label htmlFor="contact-email" className="text-blue-400 font-bold flex items-center mb-3">
                            <Globe className="h-4 w-4 mr-2" />
                            Adresse Électronique *
                          </Label>
                          <Input
                            id="contact-email"
                            type="email"
                            value={contactForm.email}
                            onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                            placeholder="votre@email.com"
                            required
                            className="bg-white/10 border-blue-400/30 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-blue-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="group">
                          <Label htmlFor="contact-phone" className="text-purple-400 font-bold flex items-center mb-3">
                            <Phone className="h-4 w-4 mr-2" />
                            Liaison Directe
                          </Label>
                          <Input
                            id="contact-phone"
                            value={contactForm.phone}
                            onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                            placeholder="+33 6 12 34 56 78"
                            className="bg-white/10 border-purple-400/30 text-white placeholder-slate-400 focus:border-purple-400 focus:ring-purple-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                        <div className="group">
                          <Label htmlFor="contact-company" className="text-green-400 font-bold flex items-center mb-3">
                            <Shield className="h-4 w-4 mr-2" />
                            Organisation
                          </Label>
                          <Input
                            id="contact-company"
                            value={contactForm.company}
                            onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                            placeholder="Nom de votre entreprise"
                            className="bg-white/10 border-green-400/30 text-white placeholder-slate-400 focus:border-green-400 focus:ring-green-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                      </div>
                      
                      <div className="group">
                        <Label htmlFor="contact-subject" className="text-yellow-400 font-bold flex items-center mb-3">
                          <Target className="h-4 w-4 mr-2" />
                          Catégorie Intelligence
                        </Label>
                        <Select 
                          value={contactForm.subject} 
                          onValueChange={(value) => setContactForm({...contactForm, subject: value})}
                        >
                          <SelectTrigger className="bg-white/10 border-yellow-400/30 text-white focus:border-yellow-400 focus:ring-yellow-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300">
                            <SelectValue placeholder="Sélectionnez votre domaine d'intérêt" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-cyan-400/30 text-white backdrop-blur-lg">
                            <SelectItem value="Demande générale" className="hover:bg-cyan-500/20">🤖 Consultation IA Générale</SelectItem>
                            <SelectItem value="Services de base" className="hover:bg-blue-500/20">⚡ Solutions Digitales Fondamentales</SelectItem>
                            <SelectItem value="Solutions Premium IA" className="hover:bg-purple-500/20">🚀 Innovation IA Premium</SelectItem>
                            <SelectItem value="Support technique" className="hover:bg-green-500/20">🔧 Assistance Technique Avancée</SelectItem>
                            <SelectItem value="Partenariat" className="hover:bg-orange-500/20">🤝 Alliance Stratégique</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="group">
                        <Label htmlFor="contact-message" className="text-pink-400 font-bold flex items-center mb-3">
                          <Brain className="h-4 w-4 mr-2" />
                          Transmission de Données *
                        </Label>
                        <Textarea
                          id="contact-message"
                          value={contactForm.message}
                          onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                          placeholder="Partagez votre vision, vos défis, vos objectifs... Notre IA analyse et optimise votre demande pour une réponse ultra-personnalisée."
                          required
                          rows={6}
                          className="bg-white/10 border-pink-400/30 text-white placeholder-slate-400 focus:border-pink-400 focus:ring-pink-400/50 rounded-xl py-4 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300 resize-none"
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="group w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-4 text-xl font-black rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-cyan-400/50"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                            Transmission IA en cours...
                          </>
                        ) : (
                          <>
                            <Rocket className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                            Lancer Communication IA
                            <Zap className="h-6 w-6 ml-3 group-hover:scale-110 transition-transform duration-300" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* AI-Enhanced Quote Form */}
              {activeForm === "quote" && (
                <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-lg border border-cyan-400/30 relative overflow-hidden">
                  {/* Advanced neural network overlay */}
                  <div className="absolute inset-0 opacity-10">
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-gradient-to-r from-cyan-400/40 to-transparent w-0.5 animate-pulse"
                        style={{
                          left: `${10 + i * 8}%`,
                          height: '100%',
                          animationDelay: `${i * 0.2}s`,
                          animationDuration: '3s'
                        }}
                      />
                    ))}
                  </div>

                  <CardHeader className="relative z-10">
                    <CardTitle className="text-3xl font-black text-white flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <Target className="h-6 w-6 text-black" />
                      </div>
                      Calculateur IA de Devis Intelligent
                    </CardTitle>
                    <p className="text-slate-200 text-lg leading-relaxed">
                      Notre système IA analyse vos besoins en temps réel pour générer un devis ultra-précis. 
                      Intelligence prédictive + personnalisation avancée = solution parfaite.
                    </p>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <form onSubmit={handleQuoteSubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="group">
                          <Label htmlFor="quote-name" className="text-cyan-400 font-bold flex items-center mb-3">
                            <Cpu className="h-4 w-4 mr-2" />
                            Profil Client IA *
                          </Label>
                          <Input
                            id="quote-name"
                            value={quoteForm.name}
                            onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                            placeholder="Votre identité complète"
                            required
                            className="bg-white/10 border-cyan-400/30 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-cyan-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                        <div className="group">
                          <Label htmlFor="quote-email" className="text-blue-400 font-bold flex items-center mb-3">
                            <Globe className="h-4 w-4 mr-2" />
                            Interface Communication *
                          </Label>
                          <Input
                            id="quote-email"
                            type="email"
                            value={quoteForm.email}
                            onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                            placeholder="contact@votre-domaine.com"
                            required
                            className="bg-white/10 border-blue-400/30 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-blue-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="group">
                          <Label htmlFor="quote-phone" className="text-purple-400 font-bold flex items-center mb-3">
                            <Phone className="h-4 w-4 mr-2" />
                            Canal Direct *
                          </Label>
                          <Input
                            id="quote-phone"
                            value={quoteForm.phone}
                            onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                            placeholder="+33 6 12 34 56 78"
                            required
                            className="bg-white/10 border-purple-400/30 text-white placeholder-slate-400 focus:border-purple-400 focus:ring-purple-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                        <div className="group">
                          <Label htmlFor="quote-company" className="text-green-400 font-bold flex items-center mb-3">
                            <Shield className="h-4 w-4 mr-2" />
                            Entité Business *
                          </Label>
                          <Input
                            id="quote-company"
                            value={quoteForm.company}
                            onChange={(e) => setQuoteForm({...quoteForm, company: e.target.value})}
                            placeholder="Nom de votre organisation"
                            required
                            className="bg-white/10 border-green-400/30 text-white placeholder-slate-400 focus:border-green-400 focus:ring-green-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                          />
                        </div>
                      </div>
                      
                      <div className="group">
                        <Label htmlFor="quote-website" className="text-yellow-400 font-bold flex items-center mb-3">
                          <Globe className="h-4 w-4 mr-2" />
                          Plateforme Digitale Actuelle
                        </Label>
                        <Input
                          id="quote-website"
                          value={quoteForm.website}
                          onChange={(e) => setQuoteForm({...quoteForm, website: e.target.value})}
                          placeholder="https://www.votre-ecosystem-digital.com"
                          className="bg-white/10 border-yellow-400/30 text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-yellow-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300"
                        />
                      </div>
                      
                      <div className="group">
                        <Label className="text-pink-400 font-bold flex items-center mb-4">
                          <Brain className="h-5 w-5 mr-2" />
                          Modules IA Sélectionnés *
                        </Label>
                        <div className="grid md:grid-cols-2 gap-4">
                          {services.map((service, index) => {
                            const colors = [
                              'from-cyan-400 to-blue-500',
                              'from-blue-400 to-purple-500', 
                              'from-purple-400 to-pink-500',
                              'from-pink-400 to-red-500',
                              'from-red-400 to-orange-500',
                              'from-orange-400 to-yellow-500',
                              'from-yellow-400 to-green-500',
                              'from-green-400 to-emerald-500',
                              'from-emerald-400 to-cyan-500'
                            ];
                            const colorClass = colors[index % colors.length];
                            
                            return (
                              <label 
                                key={service}
                                className={`group/item flex items-center p-4 border-2 rounded-2xl cursor-pointer transition-all duration-500 transform hover:scale-105 ${
                                  quoteForm.services.includes(service)
                                    ? `border-cyan-400/70 bg-gradient-to-r ${colorClass} bg-opacity-20 text-white shadow-lg`
                                    : 'border-slate-600/30 bg-white/10 backdrop-blur-sm hover:border-cyan-400/50 text-slate-300 hover:text-white'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={quoteForm.services.includes(service)}
                                  onChange={() => handleServiceToggle(service)}
                                  className="sr-only"
                                />
                                <div className={`w-6 h-6 rounded-full mr-4 flex items-center justify-center transition-all duration-300 ${
                                  quoteForm.services.includes(service) 
                                    ? `bg-gradient-to-r ${colorClass} shadow-lg` 
                                    : 'bg-slate-600/50 group-hover/item:bg-cyan-400/50'
                                }`}>
                                  <CheckCircle className={`h-4 w-4 ${
                                    quoteForm.services.includes(service) ? 'text-white' : 'text-transparent'
                                  }`} />
                                </div>
                                <span className="font-medium">{service}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="group">
                          <Label htmlFor="quote-budget" className="text-emerald-400 font-bold flex items-center mb-3">
                            <Database className="h-4 w-4 mr-2" />
                            Allocation Budgétaire IA
                          </Label>
                          <Select 
                            value={quoteForm.budget} 
                            onValueChange={(value) => setQuoteForm({...quoteForm, budget: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-emerald-400/30 text-white focus:border-emerald-400 focus:ring-emerald-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300">
                              <SelectValue placeholder="Définissez votre enveloppe d'investissement" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-900 border-emerald-400/30 text-white backdrop-blur-lg">
                              {budgetRanges.map((range) => (
                                <SelectItem key={range} value={range} className="hover:bg-emerald-500/20">💰 {range}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="group">
                          <Label htmlFor="quote-timeline" className="text-orange-400 font-bold flex items-center mb-3">
                            <Clock className="h-4 w-4 mr-2" />
                            Chronologie d'Exécution
                          </Label>
                          <Select 
                            value={quoteForm.timeline} 
                            onValueChange={(value) => setQuoteForm({...quoteForm, timeline: value})}
                          >
                            <SelectTrigger className="bg-white/10 border-orange-400/30 text-white focus:border-orange-400 focus:ring-orange-400/50 rounded-xl py-3 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300">
                              <SelectValue placeholder="Planifiez votre timeline d'innovation" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-900 border-orange-400/30 text-white backdrop-blur-lg">
                              {timelineOptions.map((option) => (
                                <SelectItem key={option} value={option} className="hover:bg-orange-500/20">⏱️ {option}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="group">
                        <Label htmlFor="quote-description" className="text-purple-400 font-bold flex items-center mb-3">
                          <Brain className="h-5 w-5 mr-2" />
                          Spécifications Projet IA *
                        </Label>
                        <Textarea
                          id="quote-description"
                          value={quoteForm.description}
                          onChange={(e) => setQuoteForm({...quoteForm, description: e.target.value})}
                          placeholder="Détaillez votre vision révolutionnaire : objectifs stratégiques, audience cible, fonctionnalités IA désirées, contraintes techniques, KPIs attendus... Notre algorithme d'analyse optimise votre demande."
                          required
                          rows={7}
                          className="bg-white/10 border-purple-400/30 text-white placeholder-slate-400 focus:border-purple-400 focus:ring-purple-400/50 rounded-xl py-4 px-4 font-medium backdrop-blur-sm group-hover:bg-white/15 transition-all duration-300 resize-none"
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="group w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black py-4 text-xl font-black rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-yellow-400/50"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black mr-3"></div>
                            Calcul IA en cours...
                          </>
                        ) : (
                          <>
                            <Target className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                            Générer Devis IA Intelligent
                            <Sparkles className="h-6 w-6 ml-3 group-hover:scale-110 transition-transform duration-300" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - AI Enhanced */}
      <section className="relative py-32">
        {/* Advanced Background Effects */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-40 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${30 + Math.random() * 50}px`,
                height: `${30 + Math.random() * 50}px`,
                background: `linear-gradient(45deg, #22d3ee, #3b82f6)`,
                filter: 'blur(15px)',
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${6 + Math.random() * 8}s`
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-6 py-3 mb-8 text-lg font-black shadow-2xl">
              <Star className="h-5 w-5 mr-2" />
              Excellence IA Certifiée
            </Badge>
            <h2 className="text-5xl lg:text-7xl font-black text-white mb-8">
              L'Avantage <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Intelligence Artificielle</span>
            </h2>
            <p className="text-2xl text-slate-200 max-w-4xl mx-auto leading-relaxed">
              Une approche révolutionnaire alimentée par l'IA, une expertise de pointe et des résultats exponentiels
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-lg border border-cyan-400/30 hover:border-cyan-400/70 transition-all duration-500 transform hover:scale-105 text-center group relative overflow-hidden">
              {/* Hover effect particles */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                <div className="absolute bottom-6 left-4 w-1 h-1 bg-blue-400 rounded-full animate-bounce animation-delay-500"></div>
              </div>

              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-12 transition-transform duration-500 shadow-2xl">
                  <Zap className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-cyan-400 transition-colors duration-300">Réactivité IA Quantique</h3>
                <p className="text-slate-200 mb-6 leading-relaxed text-lg">
                  Système de réponse IA sous 24h, suivi prédictif personnalisé et communication transparente optimisée par machine learning.
                </p>
                <div className="flex items-center justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-cyan-400 font-bold text-lg">5/5 clients satisfaits</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/70 transition-all duration-500 transform hover:scale-105 text-center group relative overflow-hidden">
              {/* Matrix rain effect */}
              <div className="absolute inset-0 opacity-20">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-gradient-to-b from-blue-400/30 to-transparent w-0.5 animate-pulse opacity-0 group-hover:opacity-100"
                    style={{
                      left: `${20 + i * 20}%`,
                      height: '100%',
                      animationDelay: `${i * 0.3}s`,
                      animationDuration: '2s'
                    }}
                  />
                ))}
              </div>

              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-12 transition-transform duration-500 shadow-2xl">
                  <Brain className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors duration-300">Intelligence Certifiée</h3>
                <p className="text-slate-200 mb-6 leading-relaxed text-lg">
                  Équipe expert IA certifiée Google, Meta et HubSpot. Maîtrise des technologies de pointe et automatisation avancée.
                </p>
                <div className="flex flex-col space-y-2">
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold px-4 py-2">🤖 IA Certified</Badge>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold px-4 py-2">🚀 Tech Pioneer</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-lg border border-purple-400/30 hover:border-purple-400/70 transition-all duration-500 transform hover:scale-105 text-center group relative overflow-hidden">
              {/* Orbital animation */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-purple-400/30 rounded-full animate-spin-slow" style={{animationDuration: '20s', transform: 'translate(-50%, -50%)'}}></div>
              </div>

              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-12 transition-transform duration-500 shadow-2xl">
                  <Rocket className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-purple-400 transition-colors duration-300">Évolution Perpétuelle</h3>
                <p className="text-slate-200 mb-6 leading-relaxed text-lg">
                  Accompagnement IA continu, optimisations prédictives automatiques et support technique neural pour croissance exponentielle.
                </p>
                <div className="text-4xl font-black text-purple-400 mb-2">98%</div>
                <div className="text-slate-300 font-bold">Rétention Client IA</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default ContactPage;