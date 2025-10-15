import { Star } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

export const ProvaSocial = () => {
  const testimonials = [
    {
      name: "João Silva",
      role: "Empreendedor",
      image: testimonial1,
      text: "Com a MD Contadores consegui abrir minha empresa em menos de uma semana, sem me preocupar com burocracia."
    },
    {
      name: "Maria Oliveira",
      role: "Proprietária - Loja de Roupas",
      image: testimonial2,
      text: "A troca de contabilidade foi tranquila e sem dor de cabeça. Toda a transição foi feita com cuidado e atenção."
    },
    {
      name: "Pedro Costa",
      role: "Consultor",
      image: testimonial3,
      text: "Atendimento personalizado desde o primeiro dia. Senti segurança em todo o processo de abertura da minha empresa."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600">
            Depoimentos reais de empreendedores que confiaram em nós
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-blue-500 text-blue-500" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
