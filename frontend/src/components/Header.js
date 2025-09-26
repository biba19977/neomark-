import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X, Phone } from "lucide-react";
import { agencyInfo } from "../mockData";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Accueil", path: "/" },
    { name: "Services Base", path: "/services-base" },
    { name: "Services Premium", path: "/services-premium" },
    { name: "Contact", path: "/contact" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white/80 backdrop-blur-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg">
              {/* Logo SVG intégré */}
              <div className="text-center scale-90">
                {/* Symbole cerveau simplifié pour le header */}
                <svg 
                  viewBox="0 0 24 16" 
                  className="h-3 w-6"
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="headerBrainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                  
                  {/* Left brain hemisphere */}
                  <path 
                    d="M6 4C3 4 2 6 3 8C4 10 6 11 9 10C12 9 14 8 15 6C16 4 13 3 11 4C9 5 8 4 7 3C6 2 5 3 6 4Z" 
                    stroke="url(#headerBrainGradient)" 
                    strokeWidth="1" 
                    fill="url(#headerBrainGradient)"
                    fillOpacity="0.3"
                  />
                  
                  {/* Right brain hemisphere */}
                  <path 
                    d="M18 4C21 4 22 6 21 8C20 10 18 11 15 10C12 9 10 8 9 6C8 4 11 3 13 4C15 5 16 4 17 3C18 2 19 3 18 4Z" 
                    stroke="url(#headerBrainGradient)" 
                    strokeWidth="1" 
                    fill="url(#headerBrainGradient)"
                    fillOpacity="0.3"
                  />
                  
                  {/* Neural connections */}
                  <path 
                    d="M9 6C10 7 11 7 12 6M12 6C13 7 14 7 15 6" 
                    stroke="url(#headerBrainGradient)" 
                    strokeWidth="0.8" 
                    strokeLinecap="round"
                  />
                </svg>
                
                {/* Texte N miniaturisé */}
                <div className="text-white text-[8px] font-black leading-none mt-0.5">
                  N
                </div>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {agencyInfo.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium transition-all duration-200 hover:text-blue-600 ${
                  isActive(item.path) 
                    ? "text-blue-600 border-b-2 border-blue-600" 
                    : "text-gray-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href={`tel:${agencyInfo.contact.phone}`}
              className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Phone className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">{agencyInfo.contact.phone}</span>
            </a>
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Devis Gratuit
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4 mt-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-medium transition-colors ${
                    isActive(item.path) ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
                <a 
                  href={`tel:${agencyInfo.contact.phone}`}
                  className="flex items-center text-gray-600"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  {agencyInfo.contact.phone}
                </a>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    Devis Gratuit
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;