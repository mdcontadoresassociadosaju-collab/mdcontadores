import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, tenho interesse em contabilidade.");
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  const handleDiagnostico = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content with Primary Background */}
          <div className="relative z-10 animate-fade-in">
            <div className="bg-primary text-primary-foreground rounded-3xl p-8 lg:p-12 shadow-2xl">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                Contabilidade que reduz surpresas e protege seu caixa
              </h1>
              <p className="text-lg lg:text-xl mb-8 opacity-90">
                Consultoria contábil completa para micro e pequenas empresas — entregamos obrigações no prazo e ajudamos você a pagar menos legalmente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={handleDiagnostico}
                  className="bg-background text-primary hover:bg-background/90"
                >
                  Solicitar diagnóstico gratuito
                </Button>
                <Button 
                  variant="ghost-accent" 
                  size="lg"
                  onClick={handleWhatsApp}
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Falar no WhatsApp
                </Button>
              </div>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative animate-slide-up">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage} 
                alt="Contador consultando empresário com documentos" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
