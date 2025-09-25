import React, { useState } from "react";
import { brandData } from "../mockData";
import LogoSection from "../components/LogoSection";
import ColorPalette from "../components/ColorPalette";
import MockupGallery from "../components/MockupGallery";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Download, Eye, Palette, Image } from "lucide-react";

const HomePage = () => {
  const [activeSection, setActiveSection] = useState("logo");

  const sections = [
    { id: "logo", label: "Logo", icon: Eye },
    { id: "colors", label: "Palette", icon: Palette },
    { id: "mockups", label: "Mockups", icon: Image }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative px-6 py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl mx-6"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            {brandData.agency.name}
          </h1>
          <p className="text-xl text-slate-600 mb-4 font-medium">
            {brandData.agency.tagline}
          </p>
          <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
            {brandData.agency.description}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <Download className="mr-2 h-5 w-5" />
              Télécharger le Kit
            </Button>
            <Button variant="outline" className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300">
              Voir la Présentation
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      activeSection === section.id
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                        : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="mr-2 h-5 w-5" />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Sections */}
          <div className="animate-fade-in">
            {activeSection === "logo" && <LogoSection />}
            {activeSection === "colors" && <ColorPalette />}
            {activeSection === "mockups" && <MockupGallery />}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 px-6 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <div 
              dangerouslySetInnerHTML={{ __html: brandData.logo.primary.svg }}
              className="inline-block h-12 opacity-80"
            />
          </div>
          <p className="text-slate-300 mb-4">
            Identité visuelle créée pour {brandData.agency.name}
          </p>
          <p className="text-slate-400 text-sm">
            © 2025 {brandData.agency.name}. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;