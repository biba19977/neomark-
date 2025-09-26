import React from "react";
import { Link } from "react-router-dom";
import { agencyInfo, certifications } from "../mockData";
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-2xl font-bold">{agencyInfo.name.replace('_', ' ')}</span>
            </div>
            <p className="text-slate-300 mb-6 max-w-md leading-relaxed">
              {agencyInfo.description}
            </p>
            
            {/* Certifications */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Certifications & Partenaires</h4>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert, index) => (
                  <div 
                    key={index}
                    className="bg-slate-800 px-3 py-2 rounded-lg flex items-center space-x-2 border border-slate-700 hover:border-blue-500 transition-colors"
                  >
                    <span className="text-lg">{cert.icon}</span>
                    <span className="text-sm font-medium">{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href={agencyInfo.contact.socialMedia.linkedin}
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href={agencyInfo.contact.socialMedia.instagram}
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href={agencyInfo.contact.socialMedia.facebook}
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6">Navigation</h4>
            <nav className="space-y-4">
              <Link to="/" className="block text-slate-300 hover:text-white transition-colors">
                Accueil
              </Link>
              <Link to="/services-base" className="block text-slate-300 hover:text-white transition-colors">
                Services Base
              </Link>
              <Link to="/services-premium" className="block text-slate-300 hover:text-white transition-colors">
                Services Premium
              </Link>
              <Link to="/contact" className="block text-slate-300 hover:text-white transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <span className="text-slate-300 text-sm">{agencyInfo.contact.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <a 
                  href={`tel:${agencyInfo.contact.phone}`}
                  className="text-slate-300 hover:text-white transition-colors text-sm"
                >
                  {agencyInfo.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <a 
                  href={`mailto:${agencyInfo.contact.email}`}
                  className="text-slate-300 hover:text-white transition-colors text-sm"
                >
                  {agencyInfo.contact.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-400" />
                <span className="text-slate-300 text-sm">{agencyInfo.contact.hours}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-slate-400 text-sm">
              © {currentYear} {agencyInfo.name.replace('_', ' ')}. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                Mentions Légales
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                Politique de Confidentialité
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;