import React, { useState } from "react";
import { brandData } from "../mockData";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Download, Copy, Check } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const LogoSection = () => {
  const [copiedSvg, setCopiedSvg] = useState(null);
  const { toast } = useToast();

  const copyToClipboard = (svg, logoName) => {
    navigator.clipboard.writeText(svg);
    setCopiedSvg(logoName);
    toast({
      title: "SVG copié !",
      description: `Le code SVG de "${logoName}" a été copié dans le presse-papier.`,
    });
    
    setTimeout(() => setCopiedSvg(null), 2000);
  };

  const downloadSvg = (svg, filename) => {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Téléchargement lancé !",
      description: `Le fichier "${filename}.svg" est en cours de téléchargement.`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Logo Principal */}
      <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl font-bold text-slate-800 flex items-center justify-center gap-2">
            {brandData.logo.primary.name}
            <Badge variant="secondary" className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700">
              Principal
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-12 mb-6">
            <div 
              dangerouslySetInnerHTML={{ __html: brandData.logo.primary.svg }}
              className="h-16 mx-auto"
            />
          </div>
          
          <p className="text-slate-600 text-center mb-6">
            {brandData.logo.primary.description}
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            <Button 
              onClick={() => copyToClipboard(brandData.logo.primary.svg, brandData.logo.primary.name)}
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              {copiedSvg === brandData.logo.primary.name ? (
                <Check className="mr-2 h-4 w-4 text-green-600" />
              ) : (
                <Copy className="mr-2 h-4 w-4" />
              )}
              Copier SVG
            </Button>
            
            <Button 
              onClick={() => downloadSvg(brandData.logo.primary.svg, "neomark-logo-principal")}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
            >
              <Download className="mr-2 h-4 w-4" />
              Télécharger
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Variations */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">
          Variations du Logo
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brandData.logo.variations.map((variation, index) => (
            <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-700 text-center">
                  {variation.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-8 mb-4">
                  <div 
                    dangerouslySetInnerHTML={{ __html: variation.svg }}
                    className="h-12 mx-auto"
                  />
                </div>
                
                <p className="text-sm text-slate-600 text-center mb-4">
                  {variation.description}
                </p>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => copyToClipboard(variation.svg, variation.name)}
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                  >
                    {copiedSvg === variation.name ? (
                      <Check className="mr-1 h-3 w-3 text-green-600" />
                    ) : (
                      <Copy className="mr-1 h-3 w-3" />
                    )}
                    Copier
                  </Button>
                  
                  <Button 
                    onClick={() => downloadSvg(variation.svg, `neomark-${variation.name.toLowerCase().replace(/\s+/g, '-')}`)}
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs"
                  >
                    <Download className="mr-1 h-3 w-3" />
                    DL
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoSection;