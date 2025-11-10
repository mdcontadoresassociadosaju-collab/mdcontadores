import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";
import mdContadoresLogo from "@/assets/md-contadores.svg";

export const HeroAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, tenho interesse em abrir empresa ou trocar de contabilidade.");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    // Track event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'hero_abertura'
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };

  const handleConsultoria = () => {
    document.getElementById('contato-abertura')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 sm:mb-8 animate-fade-in">
            <div className="mb-6 sm:mb-8 flex justify-center">
              <img 
                src={mdContadoresLogo} 
                alt="MD Contadores Associados" 
                className="h-20 sm:h-16 md:h-20 lg:h-24 w-auto"
              />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Abrir Sua Empresa Ou Trocar De Contabilidade Nunca Foi Tão Simples
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              Ajudamos você a abrir sua empresa do jeito certo ou mudar de contabilidade sem estresse, com segurança e rapidez
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 animate-slide-up">
            <Button 
              size="lg"
              onClick={handleWhatsApp}
              className="bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg transition-all duration-300 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto font-semibold"
            >
              <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span>Abra Sua Empresa Grátis Agora</span>
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={handleConsultoria}
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:shadow-lg transition-all duration-300 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto font-semibold"
            >
              <CheckCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              <span>Troque De Contador Sem Risco</span>
            </Button>
          </div>
          
          <div className="text-center mb-6 sm:mb-8 animate-fade-in">
            <p className="text-sm sm:text-base text-gray-500">
              ✅ Consultoria 100% gratuita | ✅ Sem compromisso | ✅ Resposta em até 24h
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16 text-center">
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm animate-fade-in">
              <p className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">+237</p>
              <p className="text-sm sm:text-base text-gray-600">Empresas ajudadas</p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">98,6%</p>
              <p className="text-sm sm:text-base text-gray-600">Clientes satisfeitos</p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">7 dias</p>
              <p className="text-sm sm:text-base text-gray-600">Média para abertura</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
