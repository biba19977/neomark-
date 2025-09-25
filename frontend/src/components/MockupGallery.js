import React from "react";
import { brandData } from "../mockData";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ExternalLink, Download, Image } from "lucide-react";

const MockupGallery = () => {
  const downloadMockup = (mockup) => {
    // Simulate download functionality
    const link = document.createElement('a');
    link.href = mockup.image;
    link.download = `neomark-${mockup.type.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    link.click();
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Image className="h-8 w-8 text-indigo-600" />
          <h2 className="text-3xl font-bold text-slate-800">Mockups & Applications</h2>
        </div>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Découvrez comment le logo {brandData.agency.name} s'intègre parfaitement 
          dans différents supports de communication professionnels.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {brandData.mockups.map((mockup, index) => (
          <Card key={index} className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden">
            <div className="relative">
              <img 
                src={mockup.image} 
                alt={mockup.type}
                className="w-full h-64 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-white/90 text-slate-800 border-0">
                {mockup.type}
              </Badge>
            </div>
            
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold text-slate-800">
                {mockup.type}
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                {mockup.description}
              </p>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  size="sm"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Aperçu
                </Button>
                
                <Button 
                  onClick={() => downloadMockup(mockup)}
                  size="sm"
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Télécharger
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section Applications */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-slate-800 mb-2">
            Applications Recommandées
          </CardTitle>
          <p className="text-slate-600">
            Suggestions d'utilisation pour maximiser l'impact visuel
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Sites Web</h4>
              <p className="text-sm text-slate-600">
                Headers, footers, favicons
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Emails</h4>
              <p className="text-sm text-slate-600">
                Signatures, newsletters
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-rose-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Réseaux</h4>
              <p className="text-sm text-slate-600">
                Profils, publications, ads
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm3 1h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Print</h4>
              <p className="text-sm text-slate-600">
                Cartes, brochures, flyers
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MockupGallery;