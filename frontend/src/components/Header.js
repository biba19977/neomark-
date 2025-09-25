import React from "react";
import { brandData } from "../mockData";
import { Button } from "./ui/button";
import { Download } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div 
            dangerouslySetInnerHTML={{ __html: brandData.logo.primary.svg }}
            className="h-10"
          />
        </div>
        
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex space-x-6">
            <a href="#logo" className="text-slate-600 hover:text-slate-800 font-medium transition-colors duration-200">
              Logo
            </a>
            <a href="#colors" className="text-slate-600 hover:text-slate-800 font-medium transition-colors duration-200">
              Couleurs
            </a>
            <a href="#mockups" className="text-slate-600 hover:text-slate-800 font-medium transition-colors duration-200">
              Mockups
            </a>
          </nav>
          
          <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
            <Download className="mr-2 h-4 w-4" />
            Kit Complet
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;