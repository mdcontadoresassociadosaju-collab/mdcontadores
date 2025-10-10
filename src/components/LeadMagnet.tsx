import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download } from "lucide-react";
import { toast } from "sonner";

export const LeadMagnet = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error("Por favor, insira um e-mail válido");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Checklist enviado para seu e-mail!");
      setEmail("");
      setIsSubmitting(false);
      
      // Track event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'lead_magnet_download', {
          email: email
        });
      }
    }, 1000);
  };

  return (
    <section className="py-20 bg-accent text-accent-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-accent-foreground/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-fade-in">
            <Download className="h-10 w-10" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 animate-fade-in">
            🎯 PLANILHA QUE ECONOMIZOU R$ 50.000+ EM 2024
          </h2>
          <p className="text-lg mb-8 opacity-90 animate-fade-in">
            <strong>Calculadora de Impostos 2025</strong> - Descubra exatamente quanto você está perdendo e como economizar até 40% legalmente
          </p>
          <div className="bg-accent-foreground/10 rounded-xl p-4 mb-6 max-w-2xl mx-auto">
            <p className="text-sm font-semibold">⚡ ÚLTIMOS 3 DIAS - 100% GRATUITO</p>
            <p className="text-xs opacity-75">Valor normal: R$ 297 - Hoje: GRÁTIS</p>
          </div>
          
          <form onSubmit={handleDownload} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-slide-up">
            <Input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-background text-foreground border-none h-12"
              required
            />
            <Button 
              type="submit"
              variant="hero"
              size="lg"
              disabled={isSubmitting}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Download className="mr-2 h-5 w-5" />
              {isSubmitting ? "Enviando..." : "Baixar agora"}
            </Button>
          </form>
          
          <p className="text-sm mt-4 opacity-75">
            📧 Enviaremos o checklist direto no seu e-mail em poucos minutos
          </p>
        </div>
      </div>
    </section>
  );
};
