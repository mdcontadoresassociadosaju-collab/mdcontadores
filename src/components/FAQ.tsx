import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const faqs = [
    {
      question: "Quanto custa a contabilidade para micro e pequenas empresas?",
      answer: "O investimento varia conforme o porte e regime tributário da empresa. Oferecemos planos a partir de R$ 250/mês. Entre em contato para um orçamento personalizado sem compromisso."
    },
    {
      question: "Vocês atendem empresas de todo o Brasil?",
      answer: "Sim! Trabalhamos 100% online e atendemos empresas de qualquer estado do Brasil. Todo o suporte é feito por WhatsApp, e-mail e videochamadas."
    },
    {
      question: "Como funciona o diagnóstico gratuito?",
      answer: "Analisamos sua situação fiscal atual, identificamos oportunidades de economia e apresentamos um plano de ação personalizado. Tudo isso sem custo e sem compromisso. Basta preencher o formulário ou entrar em contato pelo WhatsApp."
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Perguntas frequentes
            </h2>
            <p className="text-lg text-muted-foreground">
              Tire suas principais dúvidas sobre nossos serviços
            </p>
          </div>

          <Accordion type="single" collapsible className="animate-slide-up">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-accent hover:underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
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
