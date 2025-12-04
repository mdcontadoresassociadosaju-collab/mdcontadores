import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const FAQAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, quero abrir minha empresa ou trocar de contabilidade. Preciso de ajuda urgente!");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'faq_abertura'
      });
    }
    
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
  };
  const faqs = [
    {
      question: "Posso trocar de contabilidade sem risco?",
      answer: "Sim! Cuidamos de toda a transição para que nada seja perdido. Fazemos o processo de forma organizada e segura, garantindo que todos os seus documentos e obrigações sejam transferidos corretamente."
    },
    {
      question: "Quanto tempo leva para abrir minha empresa?",
      answer: "Em média 48h, sem burocracia complicada. Cuidamos de toda a documentação e registro para você, tornando o processo rápido e sem dor de cabeça."
    },
    {
      question: "Preciso ir até o escritório para contratar?",
      answer: "Não! Trabalhamos 100% online. Todo o atendimento é feito por WhatsApp, e-mail e videochamadas. Você pode abrir sua empresa ou trocar de contabilidade de onde estiver."
    },
    {
      question: "Quais documentos preciso para abrir minha empresa?",
      answer: "Vamos orientar você sobre todos os documentos necessários na consultoria gratuita. Geralmente são documentos pessoais (RG, CPF, comprovante de residência) e informações sobre a atividade que pretende exercer."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Perguntas frequentes
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Tire suas dúvidas sobre abertura e troca de contabilidade
            </p>
          </div>

          <Accordion type="single" collapsible className="animate-slide-up bg-white rounded-xl shadow-sm">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-gray-200 px-4 sm:px-6">
                <AccordionTrigger className="text-left text-base sm:text-lg font-semibold text-gray-900 hover:text-blue-600 hover:underline py-4 sm:py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-gray-600 pb-4 sm:pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-8 sm:mt-12 animate-slide-up">
            <p className="text-base sm:text-lg text-gray-700 mb-4 font-semibold">
              💡 Ainda tem dúvidas? Fale com nosso especialista agora, é grátis!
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
