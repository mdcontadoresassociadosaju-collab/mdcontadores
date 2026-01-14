import { AlertTriangle, FileSearch, TrendingDown, Shield, Calculator, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AnaliseTributaria = () => {
  const problemas = [
    {
      icon: TrendingDown,
      title: "Paga impostos demais sem saber",
      description: "Você pode estar no regime tributário errado, pagando até 40% a mais do que deveria. Muitas empresas descobrem isso tarde demais."
    },
    {
      icon: AlertTriangle,
      title: "Medo constante de autuações",
      description: "A insegurança sobre estar em conformidade gera estresse e pode custar milhares em multas e juros."
    },
    {
      icon: FileSearch,
      title: "Não sabe se está otimizado",
      description: "Falta clareza sobre oportunidades de economia legal. Você pode estar deixando dinheiro na mesa todos os meses."
    },
    {
      icon: Calculator,
      title: "Legislação complexa e confusa",
      description: "As regras mudam constantemente. É difícil acompanhar sozinho e identificar o que se aplica ao seu negócio."
    }
  ];

  const solucoes = [
    {
      icon: FileSearch,
      title: "Análise completa e detalhada",
      description: "Examinamos toda sua situação fiscal atual, histórico de pagamentos e estrutura do negócio para identificar oportunidades."
    },
    {
      icon: CheckCircle2,
      title: "Diagnóstico do regime tributário",
      description: "Verificamos se você está no regime ideal (Simples, Lucro Presumido ou Real) e calculamos a economia potencial."
    },
    {
      icon: TrendingDown,
      title: "Plano de economia personalizado",
      description: "Criamos estratégias legais específicas para seu negócio, mostrando exatamente quanto você pode economizar."
    },
    {
      icon: Shield,
      title: "Proteção contra riscos fiscais",
      description: "Identificamos pontos de atenção e criamos um plano de ação para manter sua empresa sempre em conformidade."
    }
  ];

  const handleCtaClick = () => {
    const message = encodeURIComponent("Olá, gostaria de fazer uma análise tributária completa da minha empresa.");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    // Track event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'analise_tributaria_section',
        service: 'analise_tributaria'
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6">
            <Calculator className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Análise Tributária Completa
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Descubra se você está pagando impostos demais e como economizar legalmente até <strong className="text-accent">R$ 1.500/mês</strong> com o regime tributário ideal
          </p>
        </div>

        {/* Problemas */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold mb-3 text-destructive">
              Você está enfrentando essas dores?
            </h3>
            <p className="text-muted-foreground">
              Se identificou com alguma dessas situações, você precisa de uma análise tributária urgente
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {problemas.map((problema, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-up border-l-4 border-destructive/50 border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <problema.icon className="h-6 w-6 text-destructive" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{problema.title}</h4>
                    <p className="text-sm text-muted-foreground">{problema.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divisor Visual */}
        <div className="flex items-center justify-center mb-20">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
          <div className="mx-4 w-3 h-3 bg-accent rounded-full"></div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
        </div>

        {/* Soluções */}
        <div className="mb-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold mb-3">
              Nossa solução completa para você
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Uma análise profunda que identifica exatamente onde você pode economizar e como proteger sua empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
            {solucoes.map((solucao, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 animate-slide-up border border-accent/20"
                style={{ animationDelay: `${(index + problemas.length) * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <solucao.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{solucao.title}</h4>
                    <p className="text-sm text-muted-foreground">{solucao.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-accent to-accent/80 rounded-3xl p-8 lg:p-12 text-center text-primary-foreground shadow-2xl animate-fade-in">
            <Shield className="h-12 w-12 mx-auto mb-4 opacity-90" />
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Quer saber quanto você pode economizar?
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Faça uma análise tributária completa e descubra oportunidades de economia legal. 
              <strong className="block mt-2">Diagnóstico inicial sem compromisso.</strong>
            </p>
            <Button 
              size="lg"
              onClick={handleCtaClick}
              className="bg-primary-foreground text-accent hover:bg-primary-foreground/90 text-lg px-8 py-6 h-auto font-semibold group"
            >
              Fazer análise tributária agora
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-sm opacity-75 mt-4">
              ✓ Análise completa em até 48h • ✓ Sem compromisso • ✓ Economia garantida
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

