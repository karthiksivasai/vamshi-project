import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppFloat = () => {
  const whatsappNumber = "919290675347"; // Vamshi International WhatsApp number (without +)
  const defaultMessage = "Hello Vamshi International, I'm interested in sending a package from India to the USA. Could you please share the details and pricing?";
  
  const handleWhatsAppClick = () => {
    // Simple and direct approach
    const phoneNumber = "919290675347";
    const message = "Hello Vamshi International, I'm interested in sending a package from India to the USA. Could you please share the details and pricing?";
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Try to open WhatsApp
    try {
      // Always try to open in new window first
      const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      
      if (!newWindow) {
        // Fallback if popup is blocked
        window.location.href = whatsappUrl;
      }
    } catch (error) {
      // Final fallback
      window.location.href = whatsappUrl;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulse animation for attention */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"></div>
      
      {/* Main WhatsApp Button */}
      <Button
        onClick={handleWhatsAppClick}
        className="relative rounded-full h-16 w-16 bg-[#25D366] hover:bg-[#128C7E] text-white shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer border-2 border-white z-10 active:scale-95"
        aria-label="Contact us on WhatsApp"
        title="Chat with us on WhatsApp"
        type="button"
      >
        <MessageCircle className="h-7 w-7 group-hover:scale-110 transition-transform duration-200" />
        
        {/* WhatsApp logo background effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
        
        {/* Click indicator */}
        <div className="absolute inset-0 bg-white opacity-0 group-active:opacity-20 transition-opacity duration-150 rounded-full"></div>
      </Button>
      
      {/* Mobile indicator */}
      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-bounce z-20">
        <span className="text-[10px] font-bold">💬</span>
      </div>
      
      {/* Tooltip for desktop */}
      <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg z-30">
        💬 Chat on WhatsApp
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
      

    </div>
  );
};

export default WhatsAppFloat;