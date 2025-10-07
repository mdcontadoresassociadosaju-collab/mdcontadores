import { AlertTriangle, Clock, TrendingDown } from "lucide-react";

export const Problems = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Multas e autuações por atraso",
      description: "Evite penalidades que consomem seu capital de giro"
    },
    {
      icon: Clock,
      title: "Falta de tempo para gerir fiscal e folha",
      description: "Foque no seu negócio enquanto cuidamos da burocracia"
    },
    {
      icon: TrendingDown,
      title: "Perda de dinheiro por escolhas tributárias erradas",
      description: "Planejamento tributário pode reduzir seus custos legalmente"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Cansado de multas, burocracia e surpresas fiscais?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Esses são os principais desafios que micro e pequenas empresas enfrentam
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-up border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-destructive/10 rounded-xl flex items-center justify-center mb-6">
                <problem.icon className="h-7 w-7 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
              <p className="text-muted-foreground">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
