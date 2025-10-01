import React from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Download, Palette, FileImage } from "lucide-react";

const BrandMockupPage = () => {
  
  const downloadMockup = (mockupName) => {
    // Simulate download
    console.log(`Downloading ${mockupName} mockup...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <FileImage className="h-12 w-12" />
            <h1 className="text-5xl font-bold">Mockups Palette de Couleurs</h1>
          </div>
          <Badge className="bg-white/20 text-white px-6 py-3 text-lg font-semibold mb-6">
            Neomark_Agency - Brand Identity
          </Badge>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Mockups professionnels de la palette de couleurs pour vos brochures, 
            présentations et supports de communication.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Mockup 1 - Design Workspace */}
        <Card className="border-0 shadow-2xl mb-16 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1571647627378-e4ed42e700fa?w=1200&h=600&fit=crop" 
                alt="Professional design workspace mockup"
                className="w-full h-96 object-cover"
              />
              
              {/* Overlay avec palette de couleurs */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 max-w-4xl mx-4">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Palette Officielle Néomark_Agency</h2>
                    <p className="text-slate-600">Guide de couleurs pour supports de communication</p>
                  </div>
                  
                  {/* Couleurs principales en grille */}
                  <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-6">
                    {/* Bleu Principal */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-500 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Bleu Principal</div>
                      <div className="text-xs text-slate-500">#3b82f6</div>
                    </div>
                    
                    {/* Violet Corporate */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-violet-500 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Violet Corporate</div>
                      <div className="text-xs text-slate-500">#8b5cf6</div>
                    </div>
                    
                    {/* Cyan Tech */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-cyan-400 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Cyan Tech</div>
                      <div className="text-xs text-slate-500">#22d3ee</div>
                    </div>
                    
                    {/* Emerald Success */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-emerald-500 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Emerald Success</div>
                      <div className="text-xs text-slate-500">#10b981</div>
                    </div>
                    
                    {/* Rose Premium */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-rose-500 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Rose Premium</div>
                      <div className="text-xs text-slate-500">#ec4899</div>
                    </div>
                    
                    {/* Orange Energy */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-orange-500 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Orange Energy</div>
                      <div className="text-xs text-slate-500">#f59e0b</div>
                    </div>
                    
                    {/* Slate Dark */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-slate-800 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">Slate Dark</div>
                      <div className="text-xs text-slate-500">#1e293b</div>
                    </div>
                    
                    {/* White Pure */}
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white border-2 border-slate-200 rounded-xl shadow-lg mb-2 mx-auto"></div>
                      <div className="text-xs font-semibold text-slate-700">White Pure</div>
                      <div className="text-xs text-slate-500">#ffffff</div>
                    </div>
                  </div>
                  
                  {/* Dégradés signature */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="w-full h-12 bg-gradient-to-r from-blue-500 to-violet-500 rounded-lg shadow-lg mb-2"></div>
                      <div className="text-xs font-semibold text-slate-700">Hero Gradient</div>
                    </div>
                    <div className="text-center">
                      <div className="w-full h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg shadow-lg mb-2"></div>
                      <div className="text-xs font-semibold text-slate-700">Tech IA Gradient</div>
                    </div>
                    <div className="text-center">
                      <div className="w-full h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg shadow-lg mb-2"></div>
                      <div className="text-xs font-semibold text-slate-700">Success Gradient</div>
                    </div>
                    <div className="text-center">
                      <div className="w-full h-12 bg-gradient-to-r from-orange-500 to-rose-500 rounded-lg shadow-lg mb-2"></div>
                      <div className="text-xs font-semibold text-slate-700">Premium Gradient</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-white">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Mockup Workspace Professionnel</h3>
              <p className="text-slate-600 mb-4">
                Présentation complète de la palette dans un environnement de travail design, 
                parfait pour les présentations clients et guides de marque.
              </p>
              <Button 
                onClick={() => downloadMockup('workspace')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger HD
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Mockup 2 - Clean Cards Layout */}
        <Card className="border-0 shadow-2xl mb-16 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1548839186-d3eaf749120f?w=1200&h=600&fit=crop" 
                alt="Clean cards mockup layout"
                className="w-full h-96 object-cover"
              />
              
              {/* Cards overlay avec couleurs */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl">
                  {/* Card Couleurs Principales */}
                  <div className="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-transform">
                    <div className="text-center mb-4">
                      <h4 className="font-bold text-slate-900 text-sm mb-3">Couleurs Principales</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                        <div className="text-xs">
                          <div className="font-semibold">Bleu Principal</div>
                          <div className="text-slate-500">#3b82f6</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-violet-500 rounded-full"></div>
                        <div className="text-xs">
                          <div className="font-semibold">Violet Corporate</div>
                          <div className="text-slate-500">#8b5cf6</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Couleurs IA */}
                  <div className="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-transform">
                    <div className="text-center mb-4">
                      <h4 className="font-bold text-slate-900 text-sm mb-3">Couleurs IA & Tech</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-cyan-400 rounded-full"></div>
                        <div className="text-xs">
                          <div className="font-semibold">Cyan Tech</div>
                          <div className="text-slate-500">#22d3ee</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-emerald-500 rounded-full"></div>
                        <div className="text-xs">
                          <div className="font-semibold">Emerald Success</div>
                          <div className="text-slate-500">#10b981</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Couleurs Premium */}
                  <div className="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-transform">
                    <div className="text-center mb-4">
                      <h4 className="font-bold text-slate-900 text-sm mb-3">Premium & Energy</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-rose-500 rounded-full"></div>
                        <div className="text-xs">
                          <div className="font-semibold">Rose Premium</div>
                          <div className="text-slate-500">#ec4899</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-orange-500 rounded-full"></div>
                        <div className="text-xs">
                          <div className="font-semibold">Orange Energy</div>
                          <div className="text-slate-500">#f59e0b</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Dégradés */}
                  <div className="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-transform">
                    <div className="text-center mb-4">
                      <h4 className="font-bold text-slate-900 text-sm mb-3">Dégradés Signature</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-4 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"></div>
                      <div className="w-full h-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                      <div className="w-full h-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-white">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Mockup Cards Layout</h3>
              <p className="text-slate-600 mb-4">
                Format cartes élégant pour présenter la palette de couleurs de façon organisée, 
                idéal pour les brochures et supports imprimés.
              </p>
              <Button 
                onClick={() => downloadMockup('cards')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger HD
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Mockup 3 - Brand Materials */}
        <Card className="border-0 shadow-2xl mb-16 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1636247499742-acfa31ac2b12?w=1200&h=600&fit=crop" 
                alt="Professional branded materials mockup"
                className="w-full h-96 object-cover"
              />
              
              {/* Brand materials overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/80 to-blue-900/80 flex items-center justify-center">
                <div className="text-center text-white max-w-4xl mx-4">
                  <div className="mb-8">
                    <h2 className="text-4xl font-bold mb-4">Néomark_Agency</h2>
                    <p className="text-xl opacity-90">Brand Identity & Color System</p>
                  </div>
                  
                  {/* Color showcase */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-8">
                    <div className="grid grid-cols-6 md:grid-cols-12 gap-3 mb-6">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-violet-500 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-indigo-500 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-cyan-400 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-emerald-500 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-rose-500 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-orange-500 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-slate-800 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-slate-600 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-slate-300 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-white border-2 border-white/30 rounded-lg shadow-lg"></div>
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-violet-500 rounded-lg shadow-lg"></div>
                    </div>
                    
                    <div className="text-sm opacity-90">
                      Digital Marketing & AI Automation Agency
                    </div>
                  </div>
                  
                  {/* Usage examples */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="font-semibold mb-2">🎨 Brand Materials</div>
                      <div className="opacity-90">Logos, cartes de visite, brochures</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="font-semibold mb-2">💻 Digital Assets</div>
                      <div className="opacity-90">Sites web, réseaux sociaux, emails</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="font-semibold mb-2">📊 Presentations</div>
                      <div className="opacity-90">PowerPoint, Keynote, Figma</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-white">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Mockup Brand Materials</h3>
              <p className="text-slate-600 mb-4">
                Présentation complète de l'identité de marque avec la palette de couleurs 
                dans un contexte professionnel et corporate.
              </p>
              <Button 
                onClick={() => downloadMockup('brand-materials')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger HD
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Download All Section */}
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-900 to-blue-900 text-white">
          <CardContent className="p-12 text-center">
            <Palette className="h-16 w-16 mx-auto mb-6 text-cyan-400" />
            <h2 className="text-3xl font-bold mb-4">Kit Complet Brand Identity</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Téléchargez l'ensemble des mockups de palette de couleurs en haute résolution 
              pour tous vos besoins de communication.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => downloadMockup('complete-kit')}
                className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                <Download className="mr-2 h-5 w-5" />
                Télécharger Kit Complet (ZIP)
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3 text-lg font-semibold"
              >
                <FileImage className="mr-2 h-5 w-5" />
                Guide d'Utilisation (PDF)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BrandMockupPage;