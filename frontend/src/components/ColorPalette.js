import React, { useState } from "react";
import { brandData } from "../mockData";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Copy, Check, Palette } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const ColorPalette = () => {
  const [copiedColor, setCopiedColor] = useState(null);
  const { toast } = useToast();

  const copyColor = (color, format) => {
    const value = format === 'hex' ? color.hex : color.rgb;
    navigator.clipboard.writeText(value);
    setCopiedColor(`${color.name}-${format}`);
    toast({
      title: "Couleur copiée !",
      description: `${color.name} (${value}) copié dans le presse-papier.`,
    });
    
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const ColorCard = ({ color }) => (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <CardContent className="p-4">
        <div 
          className="w-full h-20 rounded-xl mb-4 shadow-md border-2 border-white"
          style={{ backgroundColor: color.hex }}
        ></div>
        
        <h4 className="font-semibold text-slate-800 mb-2">{color.name}</h4>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">HEX</span>
            <div className="flex items-center gap-2">
              <code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">
                {color.hex}
              </code>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => copyColor(color, 'hex')}
                className="h-6 w-6 p-0"
              >
                {copiedColor === `${color.name}-hex` ? (
                  <Check className="h-3 w-3 text-green-600" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">RGB</span>
            <div className="flex items-center gap-2">
              <code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">
                {color.rgb}
              </code>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => copyColor(color, 'rgb')}
                className="h-6 w-6 p-0"
              >
                {copiedColor === `${color.name}-rgb` ? (
                  <Check className="h-3 w-3 text-green-600" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
          </div>
        </div>
        
        <Badge variant="outline" className="text-xs text-slate-600 border-slate-300">
          {color.usage}
        </Badge>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Palette className="h-8 w-8 text-indigo-600" />
          <h2 className="text-3xl font-bold text-slate-800">Palette de Couleurs</h2>
        </div>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Palette complète pour l'identité visuelle de {brandData.agency.name}. 
          Chaque couleur a été sélectionnée pour refléter le professionnalisme et l'innovation.
        </p>
      </div>

      {/* Couleurs Principales */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          {brandData.colorPalette.primary.name}
          <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            Essentielles
          </Badge>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {brandData.colorPalette.primary.colors.map((color, index) => (
            <ColorCard key={index} color={color} />
          ))}
        </div>
      </div>

      {/* Couleurs Secondaires */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          {brandData.colorPalette.secondary.name}
          <Badge variant="outline" className="border-orange-300 text-orange-700">
            Support
          </Badge>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {brandData.colorPalette.secondary.colors.map((color, index) => (
            <ColorCard key={index} color={color} />
          ))}
        </div>
      </div>

      {/* Couleurs Neutres */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          {brandData.colorPalette.neutral.name}
          <Badge variant="secondary" className="bg-slate-100 text-slate-700">
            Base
          </Badge>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brandData.colorPalette.neutral.colors.map((color, index) => (
            <ColorCard key={index} color={color} />
          ))}
        </div>
      </div>

      {/* Guide d'utilisation */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-slate-50 to-slate-100">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-slate-800 text-center">
            Guide d'Utilisation des Couleurs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mb-3"></div>
              <h4 className="font-semibold text-slate-800 mb-2">Primaires</h4>
              <p className="text-sm text-slate-600">
                Pour les éléments principaux, boutons CTA et identité forte
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mx-auto mb-3"></div>
              <h4 className="font-semibold text-slate-800 mb-2">Secondaires</h4>
              <p className="text-sm text-slate-600">
                Pour les accents, états système et différenciation
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-slate-300 to-slate-400 rounded-full mx-auto mb-3"></div>
              <h4 className="font-semibold text-slate-800 mb-2">Neutres</h4>
              <p className="text-sm text-slate-600">
                Pour les textes, fonds et éléments structurels
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ColorPalette;