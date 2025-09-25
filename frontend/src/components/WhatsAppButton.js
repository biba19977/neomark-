import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { agencyInfo } from "../mockData";

const WhatsAppButton = () => {
  const [isHovered, setIsHovered] = useState(false);

  const whatsappUrl = `https://wa.me/${agencyInfo.contact.whatsapp.replace(/[^0-9]/g, '')}?text=Bonjour, je souhaite obtenir des informations sur vos services digitaux.`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative">
        {/* Tooltip */}
        {isHovered && (
          <div className="absolute bottom-16 right-0 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap animate-fade-in">
            Discutons de votre projet !
            <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800"></div>
          </div>
        )}

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <MessageCircle className="h-7 w-7" />
        </a>

        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
      </div>
    </div>
  );
};

export default WhatsAppButton;