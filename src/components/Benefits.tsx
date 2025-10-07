import { CheckCircle, MessageCircle, TrendingUp, Shield, Clock } from "lucide-react";

export const Benefits = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: "Obrigações entregues no prazo",
      description: "Nunca mais se preocupe com multas ou atrasos"
    },
    {
      icon: MessageCircle,
      title: "Suporte ágil via WhatsApp",
      description: "Resposta rápida quando você mais precisa"
    },
    {
      icon: TrendingUp,
      title: "Planejamento fiscal para reduzir custos",
      description: "Pague apenas o necessário, de forma 100% legal"
    },
    {
      icon: Shield,
      title: "Proteção contra riscos fiscais",
      description: "Mantenha sua empresa sempre em conformidade"
    },
    {
      icon: Clock,
      title: "Mais tempo para seu negócio",
      description: "Deixe a burocracia conosco e foque no crescimento"
    }
  ];

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Por que escolher nossa contabilidade?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Benefícios reais para sua empresa crescer com segurança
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
