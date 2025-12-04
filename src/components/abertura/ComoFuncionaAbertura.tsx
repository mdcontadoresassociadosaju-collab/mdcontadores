import { MessageCircle, FileCheck, Rocket, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ComoFuncionaAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'como_funciona_abertura'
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

  const steps = [
    {
      icon: MessageCircle,
      number: "01",
      title: "Agende sua consultoria gratuita",
      description: "Preencha o formulário ou entre em contato via WhatsApp. Respondemos em até 24h."
    },
    {
      icon: FileCheck,
      number: "02",
      title: "Análise e planejamento",
      description: "Analisamos sua situação e criamos um plano personalizado para abertura ou troca de contabilidade."
    },
    {
      icon: Rocket,
      number: "03",
      title: "Execução rápida e segura",
      description: "Cuidamos de toda documentação e burocracia. Em média, abertura em 48h."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-blue-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Como funciona
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Processo simples e transparente em 3 passos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto mb-8 sm:mb-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-blue-300 z-0" />
              )}
              
              <div className="relative bg-white rounded-xl p-4 sm:p-6 lg:p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-4 sm:mb-6 relative z-10">
                  <step.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <div className="text-3xl sm:text-5xl font-bold text-blue-100 absolute top-2 sm:top-4 right-2 sm:right-4">
                  {step.number}
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-slide-up">
          <p className="text-base sm:text-lg text-gray-700 mb-4 font-semibold">
            ⚡ Processo simples em 3 passos. Comece agora, é grátis!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button 
              size="lg"
              onClick={handleWhatsApp}
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 text-lg sm:text-xl font-bold px-8 sm:px-12 py-4 sm:py-6 shadow-2xl hover:shadow-yellow-300/50 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            >
              <MessageCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
              FALAR COM ESPECIALISTA AGORA
            </Button>
            <Button 
              size="lg"
              onClick={handleConsultoria}
              className="bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg transition-all duration-300 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
            >
              <CheckCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              Preencher formulário
            </Button>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            ✅ Consultoria 100% Grátis • Resposta em 24h • Sem compromisso
          </p>
        </div>
      </div>
    </section>
  );
};

