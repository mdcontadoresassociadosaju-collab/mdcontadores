import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, tenho interesse em contabilidade.");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
    
    // Track event
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        location: 'hero_section'
      });
    }
    
    // Call Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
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
              <div className="mb-4">
                <h2 className="text-lg font-semibold opacity-90">MD Contadores Associados</h2>
                <p className="text-sm opacity-75">Dia a Dia Com Você!</p>
              </div>
              <div className="mb-4">
                <span className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold animate-pulse">
                  ⚡ DIAGNÓSTICO GRATUITO - ÚLTIMOS 5 DIAS
                </span>
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                Pare de perder dinheiro com multas e impostos desnecessários
              </h1>
              <p className="text-lg lg:text-xl mb-6 opacity-90">
                <strong>+500 empresas</strong> já economizaram <strong>até 40% em impostos</strong> com nosso planejamento tributário. 
                <br />Diagnóstico gratuito em 24h - sem compromisso.
              </p>
              <div className="bg-primary-foreground/10 rounded-xl p-4 mb-6">
                <p className="text-sm font-semibold">✅ Garantia: Se não economizar, devolvemos seu dinheiro</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={handleDiagnostico}
                  className="bg-background text-primary hover:bg-background/90 hover:shadow-lg transition-all duration-300"
                >
                  Solicitar diagnóstico gratuito
                </Button>
                <Button 
                  variant="ghost-accent" 
                  size="lg"
                  onClick={handleWhatsApp}
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground hover:shadow-lg transition-all duration-300"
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
                alt="Consultoria contábil para MEI e pequenas empresas - Contador especializado em planejamento tributário e abertura de empresa" 
                className="w-full h-auto object-cover"
                loading="eager"
                width="600"
                height="400"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
