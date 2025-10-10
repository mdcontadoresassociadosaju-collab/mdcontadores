import { CheckCircle, MessageCircle, TrendingUp, Shield, Clock } from "lucide-react";

export const Benefits = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: "R$ 0 em multas",
      description: "100% das obrigações entregues no prazo. Garantia total."
    },
    {
      icon: MessageCircle,
      title: "Resposta em 2h",
      description: "Suporte 24/7 via WhatsApp. Nunca mais fique na dúvida."
    },
    {
      icon: TrendingUp,
      title: "Até 40% menos impostos",
      description: "Economia média de R$ 1.200/mês com planejamento correto."
    },
    {
      icon: Shield,
      title: "100% em conformidade",
      description: "Sua empresa sempre protegida contra riscos fiscais."
    },
    {
      icon: Clock,
      title: "40h/semana liberadas",
      description: "Foque 100% no crescimento. Deixe a burocracia conosco."
    }
  ];

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Resultados comprovados em 30 dias
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Veja o que nossos clientes conquistaram apenas no primeiro mês
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-primary-foreground/10 backdrop-blur rounded-2xl p-6 hover:bg-primary-foreground/15 transition-all duration-300 animate-slide-up border border-primary-foreground/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
              <p className="text-sm opacity-80">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
