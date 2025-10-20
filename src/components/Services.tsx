import { Building2, FileText, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Services = () => {
  const services = [
    {
      icon: Building2,
      title: "Abertura de empresa",
      description: "Registro completo e orientação para começar seu negócio da forma correta"
    },
    {
      icon: FileText,
      title: "Escrituração fiscal",
      description: "Todas as obrigações acessórias entregues no prazo, sem erros"
    },
    {
      icon: Users,
      title: "Folha & encargos",
      description: "Gestão completa de folha de pagamento e encargos trabalhistas"
    },
    {
      icon: TrendingUp,
      title: "Planejamento tributário",
      description: "Estratégias legais para reduzir sua carga tributária"
    }
  ];

  const handleLearnMore = (service: string) => {
    const message = encodeURIComponent(`Olá, gostaria de saber mais sobre: ${service}`);
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    // Track event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'services_section',
        service: service
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Nossos serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para todas as necessidades da sua empresa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 animate-slide-up border border-border group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="h-7 w-7 text-accent group-hover:text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
              <Button 
                variant="ghost" 
                size="sm"
                className="w-full text-accent hover:text-accent hover:bg-accent/10 hover:underline"
                onClick={() => handleLearnMore(service.title)}
              >
                Saiba mais
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
