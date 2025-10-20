import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WhatsAppButton = () => {
  const handleClick = () => {
    const message = encodeURIComponent("Olá, tenho interesse em contabilidade.");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    // Track event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'floating_button'
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };

  return (
    <Button
      onClick={handleClick}
      size="icon"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl z-50 animate-fade-in hover:scale-110 transition-all duration-300"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
    </Button>
  );
};
