import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQAbertura = () => {
  const faqs = [
    {
      question: "Posso trocar de contabilidade sem risco?",
      answer: "Sim! Cuidamos de toda a transição para que nada seja perdido. Fazemos o processo de forma organizada e segura, garantindo que todos os seus documentos e obrigações sejam transferidos corretamente."
    },
    {
      question: "Quanto tempo leva para abrir minha empresa?",
      answer: "Em média 7 dias úteis, sem burocracia complicada. Cuidamos de toda a documentação e registro para você, tornando o processo rápido e sem dor de cabeça."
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
        </div>
      </div>
    </section>
  );
};
