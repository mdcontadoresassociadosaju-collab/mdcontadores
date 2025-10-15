import { UserCheck, Shield, Rocket, FileCheck } from "lucide-react";

export const Diferenciais = () => {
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
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Por que escolher a MD Contadores?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nosso compromisso é tornar sua experiência simples, segura e eficiente
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex gap-4 p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <benefit.icon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
