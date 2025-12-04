import { Shield, CheckCircle2, Clock, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const Garantias = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'garantias_abertura'
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };

  const garantias = [
    {
      icon: Shield,
      title: "100% seguro e sem riscos",
      description: "Cuidamos de toda documentação e burocracia. Você não precisa se preocupar com nada."
    },
    {
      icon: CheckCircle2,
      title: "Processo garantido",
      description: "Abertura em média de 48h ou sua troca de contabilidade sem complicações."
    },
    {
      icon: Clock,
      title: "Atendimento rápido",
      description: "Respondemos em até 24h e acompanhamos você em cada etapa do processo."
    },
    {
      icon: Headphones,
      title: "Suporte contínuo",
      description: "Após a abertura ou troca, você continua tendo suporte para todas as suas dúvidas."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-green-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Nossas garantias para você
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Trabalhamos para que você tenha total segurança e tranquilidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto mb-8 sm:mb-12">
          {garantias.map((garantia, index) => (
            <div 
              key={index}
              className="flex gap-3 sm:gap-4 p-4 sm:p-6 rounded-xl bg-white hover:bg-green-50 transition-colors duration-300 animate-slide-up shadow-sm border border-green-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <garantia.icon className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 leading-tight">
                  {garantia.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {garantia.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-slide-up">
          <p className="text-base sm:text-lg text-gray-700 mb-4 font-semibold">
            🛡️ Todas essas garantias sem custo. Comece sua consultoria grátis agora!
          </p>
          <Button 
            size="lg"
            onClick={handleWhatsApp}
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 text-lg sm:text-xl font-bold px-8 sm:px-12 py-4 sm:py-6 shadow-2xl hover:shadow-yellow-300/50 transition-all duration-300 transform hover:scale-105"
          >
            <MessageCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
            GARANTIR MINHA VAGA AGORA
          </Button>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            ✅ Consultoria 100% Grátis • Resposta em 24h • Sem compromisso
          </p>
        </div>
      </div>
    </section>
  );
};

