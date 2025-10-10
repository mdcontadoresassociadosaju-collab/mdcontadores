import { Award, Clock, MessageCircle } from "lucide-react";

export const TrustSignals = () => {
  const signals = [
    { icon: Award, text: "500+ empresas atendidas" },
    { icon: MessageCircle, text: "Resposta em até 2h" },
    { icon: Clock, text: "0 multas nos últimos 2 anos" },
  ];

  return (
    <section className="py-8 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {signals.map((signal, index) => (
            <div key={index} className="flex items-center gap-3 animate-fade-in">
              <signal.icon className="h-6 w-6 text-accent" />
              <span className="text-sm md:text-base font-medium text-foreground">
                {signal.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
