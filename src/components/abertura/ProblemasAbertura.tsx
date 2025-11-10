import { AlertTriangle, Clock, DollarSign, FileX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const ProblemasAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, tenho interesse em abrir empresa ou trocar de contabilidade.");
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
      description: "Abrir empresa sozinho pode levar meses. Com nossa ajuda, você abre em 7 dias e foca no que realmente importa: seu negócio."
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
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Você está perdendo tempo e dinheiro?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            <strong>9 em cada 10 empresas</strong> enfrentam esses problemas. Não seja mais uma vítima.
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
          <Button 
            size="lg"
            onClick={handleWhatsApp}
            className="bg-red-600 text-white hover:bg-red-700 hover:shadow-lg transition-all duration-300 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
          >
            <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            Resolver agora via WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

