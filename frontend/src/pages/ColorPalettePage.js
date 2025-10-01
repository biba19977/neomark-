import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Copy, Download, Palette } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const ColorPalettePage = () => {
  const { toast } = useToast();

  // Palette de couleurs officielle Neomark_Agency
  const colorPalette = {
    primary: {
      name: "Couleurs Principales",
      colors: [
        {
          name: "Bleu Principal",
          hex: "#3b82f6",
          rgb: "rgb(59, 130, 246)",
          usage: "Boutons primaires, liens, éléments principaux",
          gradient: "linear-gradient(135deg, #3b82f6, #2563eb)"
        },
        {
          name: "Violet Corporate",
          hex: "#8b5cf6", 
          rgb: "rgb(139, 92, 246)",
          usage: "Accents, hover states, éléments secondaires",
          gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)"
        },
        {
          name: "Indigo Deep",
          hex: "#6366f1",
          rgb: "rgb(99, 102, 241)", 
          usage: "Éléments intermédiaires, transitions",
          gradient: "linear-gradient(135deg, #6366f1, #4f46e5)"
        }
      ]
    },
    
    accent: {
      name: "Couleurs d'Accent IA",
      colors: [
        {
          name: "Cyan Tech",
          hex: "#22d3ee",
          rgb: "rgb(34, 211, 238)",
          usage: "Éléments tech, IA, highlights",
          gradient: "linear-gradient(135deg, #22d3ee, #06b6d4)"
        },
        {
          name: "Emerald Success",
          hex: "#10b981", 
          rgb: "rgb(16, 185, 129)",
          usage: "Succès, validation, métriques positives",
          gradient: "linear-gradient(135deg, #10b981, #059669)"
        },
        {
          name: "Rose Premium",
          hex: "#ec4899",
          rgb: "rgb(236, 72, 153)",
          usage: "Services premium, highlights spéciaux",
          gradient: "linear-gradient(135deg, #ec4899, #db2777)"
        },
        {
          name: "Orange Energy",
          hex: "#f59e0b",
          rgb: "rgb(245, 158, 11)", 
          usage: "Call-to-action, énergie, innovation",
          gradient: "linear-gradient(135deg, #f59e0b, #d97706)"
        }
      ]
    },
    
    neutral: {
      name: "Couleurs Neutres & Structure",
      colors: [
        {
          name: "Slate Dark",
          hex: "#1e293b",
          rgb: "rgb(30, 41, 59)",
          usage: "Textes principaux, titres",
          gradient: "linear-gradient(135deg, #1e293b, #0f172a)"
        },
        {
          name: "Slate Medium", 
          hex: "#64748b",
          rgb: "rgb(100, 116, 139)",
          usage: "Textes secondaires, descriptions",
          gradient: "linear-gradient(135deg, #64748b, #475569)"
        },
        {
          name: "Slate Light",
          hex: "#e2e8f0",
          rgb: "rgb(226, 232, 240)",
          usage: "Bordures, séparateurs, arrière-plans subtils",
          gradient: "linear-gradient(135deg, #e2e8f0, #cbd5e1)"
        },
        {
          name: "White Pure",
          hex: "#ffffff",
          rgb: "rgb(255, 255, 255)",
          usage: "Arrière-plans, cartes, contrastes",
          gradient: "linear-gradient(135deg, #ffffff, #f8fafc)"
        }
      ]
    },
    
    gradients: {
      name: "Dégradés Signature",
      colors: [
        {
          name: "Hero Gradient",
          hex: "Multi",
          rgb: "Dégradé Principal",
          usage: "Bannières hero, éléments principaux",
          gradient: "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)"
        },
        {
          name: "Tech Gradient",
          hex: "Multi",
          rgb: "Dégradé Tech IA", 
          usage: "Éléments IA, technologie, futurisme",
          gradient: "linear-gradient(135deg, #22d3ee, #6366f1, #a855f7)"
        },
        {
          name: "Success Gradient", 
          hex: "Multi",
          rgb: "Dégradé Succès",
          usage: "Métriques, validations, réussites",
          gradient: "linear-gradient(135deg, #10b981, #06b6d4)"
        },
        {
          name: "Premium Gradient",
          hex: "Multi", 
          rgb: "Dégradé Premium",
          usage: "Services premium, offres spéciales",
          gradient: "linear-gradient(135deg, #f59e0b, #ec4899)"
        }
      ]
    }
  };

  const copyToClipboard = (text, colorName) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Couleur copiée !",
      description: `${colorName} (${text}) copié dans le presse-papier.`,
    });
  };

  const exportPalette = () => {
    const paletteData = JSON.stringify(colorPalette, null, 2);
    const blob = new Blob([paletteData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'neomark-agency-palette.json';
    link.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Palette exportée !",
      description: "La palette de couleurs a été téléchargée au format JSON.",
    });
  };

  const ColorCard = ({ color, showGradient = false }) => (
    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
      <CardContent className="p-6">
        {/* Couleur principale ou dégradé */}
        <div 
          className="w-full h-24 rounded-xl mb-4 shadow-md border-2 border-white relative overflow-hidden"
          style={{ 
            background: showGradient ? color.gradient : color.hex,
          }}
        >
          {/* Effet shine sur hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>
        
        <h3 className="font-bold text-slate-800 mb-3 text-lg">{color.name}</h3>
        
        <div className="space-y-3 mb-4">
          {/* Code HEX */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">HEX</span>
            <div className="flex items-center gap-2">
              <code className="bg-slate-100 px-3 py-1 rounded-lg text-sm font-mono font-semibold">
                {color.hex}
              </code>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => copyToClipboard(color.hex, color.name)}
                className="h-8 w-8 p-0 hover:bg-blue-50"
              >
                <Copy className="h-4 w-4 text-blue-600" />
              </Button>
            </div>
          </div>
          
          {/* Code RGB */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">RGB</span>
            <div className="flex items-center gap-2">
              <code className="bg-slate-100 px-3 py-1 rounded-lg text-sm font-mono font-semibold">
                {color.rgb}
              </code>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => copyToClipboard(color.rgb, color.name)}
                className="h-8 w-8 p-0 hover:bg-blue-50"
              >
                <Copy className="h-4 w-4 text-blue-600" />
              </Button>
            </div>
          </div>

          {/* Gradient CSS */}
          {showGradient && (
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-slate-600">CSS</span>
              <div className="flex items-center gap-2 flex-1 ml-2">
                <code className="bg-slate-100 px-3 py-1 rounded-lg text-xs font-mono flex-1 break-all">
                  {color.gradient}
                </code>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => copyToClipboard(color.gradient, color.name)}
                  className="h-8 w-8 p-0 hover:bg-blue-50 flex-shrink-0"
                >
                  <Copy className="h-4 w-4 text-blue-600" />
                </Button>
              </div>
            </div>
          )}
        </div>
        
        {/* Usage */}
        <Badge variant="outline" className="text-xs text-slate-600 border-slate-300 w-full justify-center p-2">
          {color.usage}
        </Badge>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Palette className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-900">Guide des Couleurs</h1>
          </div>
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-lg font-semibold mb-4">
            Néomark_Agency - Palette Officielle
          </Badge>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Palette de couleurs officielle pour tous les supports de communication, 
            brochures, présentations et matériel de marque.
          </p>
          
          <Button 
            onClick={exportPalette}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Download className="mr-2 h-5 w-5" />
            Télécharger la Palette Complète
          </Button>
        </div>

        {/* Couleurs Principales */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            {colorPalette.primary.name}
            <Badge className="bg-blue-600 text-white">Essentielles</Badge>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {colorPalette.primary.colors.map((color, index) => (
              <ColorCard key={index} color={color} />
            ))}
          </div>
        </section>

        {/* Couleurs d'Accent */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            {colorPalette.accent.name}
            <Badge className="bg-cyan-600 text-white">Tech & IA</Badge>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {colorPalette.accent.colors.map((color, index) => (
              <ColorCard key={index} color={color} />
            ))}
          </div>
        </section>

        {/* Couleurs Neutres */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            {colorPalette.neutral.name}
            <Badge className="bg-slate-600 text-white">Structure</Badge>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {colorPalette.neutral.colors.map((color, index) => (
              <ColorCard key={index} color={color} />
            ))}
          </div>
        </section>

        {/* Dégradés Signature */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            {colorPalette.gradients.name}
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Signature</Badge>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {colorPalette.gradients.colors.map((color, index) => (
              <ColorCard key={index} color={color} showGradient={true} />
            ))}
          </div>
        </section>

        {/* Guidelines d'usage */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-slate-900 to-blue-900 text-white">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center mb-4">
              Guidelines d'Utilisation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="font-semibold text-lg mb-3">Cohérence Visuelle</h3>
                <p className="text-slate-300 text-sm">
                  Utilisez les couleurs principales pour maintenir une identité cohérente 
                  sur tous les supports de communication.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-lg mb-3">Hiérarchie & Contraste</h3>
                <p className="text-slate-300 text-sm">
                  Les couleurs d'accent créent la hiérarchie visuelle. 
                  Respectez les contrastes pour l'accessibilité.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="font-semibold text-lg mb-3">Impact & Innovation</h3>
                <p className="text-slate-300 text-sm">
                  Les dégradés signature renforcent l'aspect technologique 
                  et innovant de l'agence.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ColorPalettePage;