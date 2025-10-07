import { Search, FileCheck, Rocket } from "lucide-react";

export const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      number: "01",
      title: "Diagnóstico gratuito",
      description: "Analisamos sua situação atual e identificamos oportunidades"
    },
    {
      icon: FileCheck,
      number: "02",
      title: "Plano sob medida",
      description: "Criamos uma estratégia personalizada para sua empresa"
    },
    {
      icon: Rocket,
      number: "03",
      title: "Execução & suporte",
      description: "Implementamos as soluções e acompanhamos continuamente"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Como funciona
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Processo simples e transparente em 3 passos
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-[60%] w-[80%] h-0.5 bg-accent/30 z-0" />
              )}
              
              <div className="relative bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-border">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6 relative z-10">
                  <step.icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <div className="text-5xl font-bold text-accent/20 absolute top-4 right-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
