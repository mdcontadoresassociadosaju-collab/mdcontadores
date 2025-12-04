import { AlertTriangle, Clock, DollarSign, FileX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const ProblemasAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'problemas_abertura'
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };

  const problems = [
    {
      icon: AlertTriangle,
      title: "Multas e juros por atraso",
      description: "Cada obrigação atrasada pode gerar multas de até 20% do valor devido. Trocar de contabilidade no momento certo evita essas penalidades."
    },
    {
      icon: Clock,
      title: "Tempo perdido com burocracia",
      description: "Abrir empresa sozinho pode levar meses. Com nossa ajuda, você abre em 48h e foca no que realmente importa: seu negócio."
    },
    {
      icon: DollarSign,
      title: "Regime tributário errado",
      description: "Escolher o regime errado na abertura pode custar milhares de reais por ano. Nossa consultoria garante a melhor escolha."
    },
    {
      icon: FileX,
      title: "Documentação incompleta",
      description: "Erros na documentação podem atrasar a abertura ou gerar problemas futuros. Cuidamos de tudo para você."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-red-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <div className="inline-block bg-red-600 text-white px-4 py-2 rounded-full text-sm sm:text-base font-bold mb-4 animate-pulse">
            ⚠️ ATENÇÃO: Estes problemas custam milhares de reais por ano
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Você está perdendo tempo e dinheiro?
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto font-semibold">
            <strong className="text-red-600">9 em cada 10 empresas</strong> enfrentam esses problemas. Não seja mais uma vítima.
          </p>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mt-2">
            Evite multas, juros e problemas fiscais. Aja agora antes que seja tarde.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto mb-8 sm:mb-12">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-up border border-red-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-3 sm:gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <problem.icon className="h-5 w-5 sm:h-6 sm:w-6 text-red-600" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-slide-up">
          <p className="text-sm sm:text-base text-gray-600 mb-4 font-medium">
            🚨 Não deixe esses problemas custarem seu dinheiro. Resolva agora mesmo!
          </p>
          <Button 
            size="lg"
            onClick={handleWhatsApp}
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 text-lg sm:text-xl font-bold px-8 sm:px-12 py-4 sm:py-6 shadow-2xl hover:shadow-yellow-300/50 transition-all duration-300 transform hover:scale-105"
          >
            <MessageCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
            RESOLVER AGORA - CONSULTORIA GRÁTIS
          </Button>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            ✅ Resposta em até 24h • Sem compromisso • 100% Grátis
          </p>
        </div>
      </div>
    </section>
  );
};

