import { Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import googleLogo from "@/assets/google.svg";
import { useState, useEffect } from "react";

export const ProvaSocial = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'prova_social_abertura'
      });
    }
    
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };
  const [scrollPosition, setScrollPosition] = useState(0);
  const testimonials = [
    {
      name: "João Silva",
      rating: 5,
      date: "12 de Set. 2025",
      text: "Com a MD Contadores consegui abrir minha empresa em menos de uma semana, sem me preocupar com burocracia. Atendimento excepcional!"
    },
    {
      name: "Maria Oliveira",
      rating: 5,
      date: "15 de Set. 2025",
      text: "A troca de contabilidade foi tranquila e sem dor de cabeça. Toda a transição foi feita com cuidado e atenção. Recomendo!"
    },
    {
      name: "Pedro Costa",
      rating: 5,
      date: "18 de Set. 2025",
      text: "Atendimento personalizado desde o primeiro dia. Senti segurança em todo o processo de abertura da minha empresa."
    },
    {
      name: "Ana Santos",
      rating: 5,
      date: "10 de Out. 2025",
      text: "Profissionais competentes e muito organizados. Me ajudaram com toda a documentação da abertura da empresa."
    },
    {
      name: "Carlos Mendes",
      rating: 5,
      date: "8 de Out. 2025",
      text: "Excelente serviço! Troquei de contabilidade sem nenhum problema. Equipe muito atenciosa e eficiente."
    },
    {
      name: "Lucia Ferreira",
      rating: 5,
      date: "13 de Out. 2025",
      text: "Processo de abertura muito rápido e sem complicações. Recomendo para quem quer abrir empresa."
    }
  ];

  // Detectar scroll e atualizar indicadores
  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('.scrollbar-hide');
      if (scrollContainer) {
        const scrollLeft = scrollContainer.scrollLeft;
        setScrollPosition(scrollLeft);
      }
    };

    const scrollContainer = document.querySelector('.scrollbar-hide');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Carrossel automático a cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      const scrollContainer = document.querySelector('.scrollbar-hide');
      if (scrollContainer) {
        const cardWidth = 320; // largura do card + gap
        const containerWidth = scrollContainer.clientWidth;
        const currentScroll = scrollContainer.scrollLeft;
        const centerPosition = currentScroll + (containerWidth / 2);
        const currentIndex = Math.round((centerPosition - (cardWidth / 2)) / cardWidth);
        const nextIndex = (currentIndex + 1) % testimonials.length;
        
        // Centralizar o próximo card
        const nextPosition = (nextIndex * cardWidth) - (containerWidth / 2) + (cardWidth / 2);
        const maxScroll = (testimonials.length - 1) * cardWidth;
        
        if (nextIndex === 0) {
          // Volta para o início
          scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Vai para o próximo centralizado
          scrollContainer.scrollTo({ left: Math.max(0, Math.min(nextPosition, maxScroll)), behavior: 'smooth' });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto mt-4 md:mt-6">
          {/* Header com Rating */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
                O Que Nossos Clientes Dizem Sobre Nós
              </h2>
              
              {/* Layout Mobile */}
              <div className="md:hidden text-center">
                <div className="text-3xl font-bold text-gray-800 mb-2">5.00</div>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <img 
                    src={googleLogo} 
                    alt="Google" 
                    className="w-4 h-4"
                  />
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-400">|</span>
                  <span className="text-gray-600 text-sm">38 avaliações</span>
                </div>
                <Button 
                  className="bg-gray-100 text-gray-700 font-normal py-2 px-4 rounded-md text-sm border border-gray-300 hover:bg-gray-200 hover:underline h-auto min-h-[2rem] whitespace-normal"
                  onClick={() => window.open('https://www.google.com/maps/contrib//reviews/', '_blank')}
                >
                  Escrever avaliação
                </Button>
              </div>

              {/* Layout Desktop */}
              <div className="hidden md:flex items-center gap-4">
                <span className="text-3xl font-bold text-gray-800">5.00</span>
                <span className="text-gray-400">|</span>
                <img 
                  src={googleLogo} 
                  alt="Google" 
                  className="w-4 h-4"
                />
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600 text-sm">24 avaliações</span>
              </div>
            </div>
            
            <div className="hidden md:block text-center md:text-right">
              <Button 
                className="bg-gray-100 text-gray-700 font-normal py-2 px-4 rounded-md text-sm border border-gray-300 hover:bg-gray-200 hover:underline h-auto min-h-[2rem] whitespace-normal"
                onClick={() => window.open('https://www.google.com/maps/contrib//reviews/', '_blank')}
              >
                Escrever avaliação
              </Button>
            </div>
          </div>


            {/* Testimonials Carousel */}
            <div className="relative">
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex gap-6 pb-4" style={{ width: `${testimonials.length * 320}px` }}>
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="p-6 bg-white shadow-md border border-gray-200 w-[300px] h-[220px] hover:shadow-lg transition-shadow duration-200 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500" style={{ fontFamily: 'Roboto, sans-serif' }}>{testimonial.date}</span>
                    </div>
                    <p className="text-gray-800 mb-4 leading-relaxed text-xs flex-grow overflow-hidden" style={{ fontFamily: 'Roboto, sans-serif', height: '100px' }}>{testimonial.text}</p>
                    <div className="flex items-end justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-gray-600 text-xs font-bold" style={{ fontFamily: 'Roboto, sans-serif' }}>
                            {testimonial.name[0]}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-gray-600" style={{ fontFamily: 'Roboto, sans-serif' }}>{testimonial.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <img 
                          src={googleLogo} 
                          alt="Google" 
                          className="w-[18px] h-[18px]"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            
            {/* Indicadores Minimalistas */}
            <div className="flex items-center justify-center mt-6 gap-2">
              {testimonials.map((_, index) => {
                const scrollContainer = document.querySelector('.scrollbar-hide');
                let isActive = false;
                
                if (scrollContainer) {
                  const cardWidth = 320; // largura do card + gap
                  const containerWidth = scrollContainer.clientWidth;
                  const centerPosition = scrollPosition + (containerWidth / 2);
                  const currentIndex = Math.round((centerPosition - (cardWidth / 2)) / cardWidth);
                  isActive = index === currentIndex;
                }
                
                return (
                  <div 
                    key={index} 
                    className={`w-2 h-2 rounded-full transition-colors ${
                      isActive ? 'bg-gray-800' : 'bg-gray-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* CTA após Prova Social */}
          <div className="text-center mt-8 sm:mt-12 mb-8 sm:mb-12 animate-slide-up">
            <p className="text-base sm:text-lg text-gray-700 mb-4 font-semibold">
              ⭐ Junte-se a mais de 237 empresas satisfeitas. Comece agora, é grátis!
            </p>
            <Button 
              size="lg"
              onClick={handleWhatsApp}
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 text-lg sm:text-xl font-bold px-8 sm:px-12 py-4 sm:py-6 shadow-2xl hover:shadow-yellow-300/50 transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
              FALAR COM ESPECIALISTA AGORA
            </Button>
            <p className="text-xs sm:text-sm text-gray-500 mt-3">
              ✅ Consultoria 100% Grátis • Resposta em 24h • Sem compromisso
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
