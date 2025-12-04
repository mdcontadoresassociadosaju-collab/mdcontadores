import { UserCheck, Shield, Rocket, FileCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Diferenciais = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'diferenciais_abertura'
      });
    }
    
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };
  const benefits = [
    {
      icon: UserCheck,
      title: "Atendimento personalizado do início ao fim",
      description: "Um especialista dedicado acompanha você em cada etapa do processo"
    },
    {
      icon: Shield,
      title: "Processo 100% seguro e sem complicação",
      description: "Cuidamos de toda documentação e burocracia para você"
    },
    {
      icon: Rocket,
      title: "Ajuda na abertura de empresas e na troca de contabilidade",
      description: "Seja para começar ou mudar, estamos aqui para facilitar sua jornada"
    },
    {
      icon: FileCheck,
      title: "Orientação fiscal e contábil para evitar problemas futuros",
      description: "Garantimos que sua empresa esteja sempre em dia com as obrigações"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Por que escolher a MD Contadores?
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto font-semibold">
            Mais de <span className="text-blue-600">237 empresas</span> já confiaram em nós. Veja o que você ganha:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex gap-3 sm:gap-4 p-4 sm:p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <benefit.icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 leading-tight">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12 animate-slide-up">
          <p className="text-base sm:text-lg text-gray-700 mb-4 font-semibold">
            🎯 Quer esses benefícios para sua empresa? Comece agora, é grátis!
          </p>
          <Button 
            size="lg"
            onClick={handleWhatsApp}
            className="bg-blue-600 hover:bg-blue-700 text-white text-lg sm:text-xl font-bold px-8 sm:px-12 py-4 sm:py-6 shadow-2xl hover:shadow-blue-300/50 transition-all duration-300 transform hover:scale-105"
          >
            <MessageCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
            FALAR COM ESPECIALISTA AGORA
          </Button>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            ✅ Consultoria 100% Grátis • Resposta em 24h • Sem compromisso
          </p>
        </div>
      </div>
    </section>
  );
};
