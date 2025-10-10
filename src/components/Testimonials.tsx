import { Star } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      role: "Proprietária - Boutique Elegância",
      image: testimonial1,
      text: "Economizei R$ 1.800/mês com o planejamento tributário. Em 6 meses já recuperei todo o investimento. Nunca mais tive multas!"
    },
    {
      name: "Carlos Mendes",
      role: "Fundador - Tech Solutions",
      image: testimonial2,
      text: "Reduzi 40% dos impostos legalmente. O diagnóstico gratuito mostrou oportunidades que eu nem sabia que existiam. ROI incrível!"
    },
    {
      name: "Ana Paula Costa",
      role: "Diretora - Clínica Vida Saudável",
      image: testimonial3,
      text: "Ganhei 30h por semana para focar no negócio. Resposta em 2h no WhatsApp. Economia de R$ 2.200/mês. Vale cada centavo!"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Depoimentos reais de empresários que transformaram sua gestão contábil
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 animate-slide-up border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
