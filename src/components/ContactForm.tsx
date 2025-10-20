import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.whatsapp.trim()) {
      toast.error("Por favor, preencha os campos obrigatórios");
      return;
    }

    // Validate WhatsApp format (basic)
    const phoneRegex = /^[\d\s\(\)\-\+]+$/;
    if (!phoneRegex.test(formData.whatsapp)) {
      toast.error("Por favor, insira um número de WhatsApp válido");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success("Formulário enviado! Entraremos em contato em até 24h via WhatsApp.");
      setFormData({ name: "", whatsapp: "" });
      setIsSubmitting(false);
      
      // Track conversion event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'lead_form_submit', {
          name: formData.name
        });
      }
      
      // Call Google Ads conversion tracking
      if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
        (window as any).gtag_report_conversion();
      }
    }, 1000);
  };

  return (
    <section id="contact-form" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              🚀 DIAGNÓSTICO GRATUITO - ÚLTIMOS 5 DIAS
            </h2>
            <p className="text-lg text-muted-foreground">
              Descubra quanto você está perdendo em impostos. <strong>Análise completa em 24h</strong>
            </p>
            <div className="bg-accent/10 rounded-xl p-4 mt-4 max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-accent">✅ Garantia: Se não economizar, devolvemos seu dinheiro</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-lg border border-border animate-slide-up">
            <div className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-base">
                  Nome completo *
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2 h-12"
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <Label htmlFor="whatsapp" className="text-base">
                  WhatsApp *
                </Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="(79) 9 9979-9084"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="mt-2 h-12"
                  required
                />
              </div>


              <Button 
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "🚀 QUERO ECONOMIZAR AGORA"}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                🔒 Responderemos em até 24h via WhatsApp. Seus dados são confidenciais.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
