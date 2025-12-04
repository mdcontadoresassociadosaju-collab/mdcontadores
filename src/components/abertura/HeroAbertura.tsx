import { Button } from "@/components/ui/button";
import { MessageCircle, Zap, Shield, Clock } from "lucide-react";
import mdContadoresLogo from "@/assets/md-contadores.svg";

export const HeroAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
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

  return (
    <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-b from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Logo e Badge de Urgência */}
          <div className="mb-6 sm:mb-8 animate-fade-in">
            <div className="mb-4 sm:mb-6 flex justify-center">
              <img 
                src={mdContadoresLogo} 
                alt="MD Contadores Associados" 
                className="h-16 sm:h-20 md:h-24 w-auto brightness-0 invert"
              />
            </div>
            
            {/* Badge de Urgência */}
            <div className="flex justify-center mb-4">
              <div className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm sm:text-base font-bold animate-pulse">
                ⚡ ÚLTIMAS 3 VAGAS DISPONÍVEIS ESTA SEMANA ⚡
              </div>
            </div>
          </div>

          {/* Headline Principal - Foco no Benefício */}
          <div className="text-center mb-6 sm:mb-8 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Abra Sua Empresa em <span className="text-yellow-300">48 H</span> ou Troque de Contador <span className="text-yellow-300">Sem Risco</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-blue-100 mb-2 sm:mb-4 font-semibold">
              Consultoria 100% Grátis • Sem Compromisso • Resposta em 24h
            </p>
            <p className="text-base sm:text-lg md:text-xl text-blue-200 max-w-3xl mx-auto">
              Mais de 237 empresas já confiaram em nós. Evite multas, burocracias e escolha o regime tributário certo desde o início.
            </p>
          </div>

          {/* CTA Principal - Único e Destacado */}
          <div className="flex flex-col items-center mb-8 sm:mb-10 animate-slide-up">
            <Button 
              size="lg"
              onClick={handleWhatsApp}
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 text-lg sm:text-xl md:text-2xl font-bold px-8 sm:px-12 md:px-16 lg:px-20 py-4 sm:py-6 w-full sm:w-auto sm:min-w-fit shadow-2xl hover:shadow-yellow-300/50 transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              <MessageCircle className="mr-3 h-6 w-6 sm:h-7 sm:w-7" />
              <span>FALAR COM ESPECIALISTA AGORA</span>
            </Button>
            
            <p className="text-sm sm:text-base text-blue-200 mt-4 font-semibold">
              ✅ Resposta garantida em até 24h via WhatsApp
            </p>
          </div>

          {/* Benefícios Rápidos - 3 Colunas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 animate-fade-in">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/20">
              <Zap className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-300 mx-auto mb-2 sm:mb-3" />
              <p className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">48h</p>
              <p className="text-sm sm:text-base text-blue-100">Média para abertura</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/20">
              <Shield className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-300 mx-auto mb-2 sm:mb-3" />
              <p className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">98,6%</p>
              <p className="text-sm sm:text-base text-blue-100">Clientes satisfeitos</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center border border-white/20">
              <Clock className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-300 mx-auto mb-2 sm:mb-3" />
              <p className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">+237</p>
              <p className="text-sm sm:text-base text-blue-100">Empresas ajudadas</p>
            </div>
          </div>

          {/* Garantia e Redução de Risco */}
          <div className="text-center animate-fade-in">
            <p className="text-base sm:text-lg text-blue-100 font-medium">
              🔒 Sem compromisso • Sem custo • Sem burocracia • 100% Online
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
