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
    whatsapp: "",
    company: "",
    service: ""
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
      setFormData({ name: "", whatsapp: "", company: "", service: "" });
      setIsSubmitting(false);
      
      // Track conversion event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'lead_form_submit', {
          name: formData.name,
          service: formData.service
        });
      }
    }, 1000);
  };

  return (
    <section id="contact-form" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Solicite seu diagnóstico gratuito
            </h2>
            <p className="text-lg text-muted-foreground">
              Preencha o formulário e nossa equipe entrará em contato em até 24h
            </p>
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
                  placeholder="(11) 99999-9999"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="mt-2 h-12"
                  required
                />
              </div>

              <div>
                <Label htmlFor="company" className="text-base">
                  Nome da empresa (opcional)
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Sua empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="mt-2 h-12"
                  maxLength={100}
                />
              </div>

              <div>
                <Label htmlFor="service" className="text-base">
                  Tipo de serviço
                </Label>
                <Select
                  value={formData.service}
                  onValueChange={(value) => setFormData({ ...formData, service: value })}
                >
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="Selecione um serviço" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="abertura">Abertura de empresa</SelectItem>
                    <SelectItem value="escrituracao">Escrituração fiscal</SelectItem>
                    <SelectItem value="folha">Folha e encargos</SelectItem>
                    <SelectItem value="planejamento">Planejamento tributário</SelectItem>
                    <SelectItem value="geral">Consultoria geral</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Solicitar diagnóstico"}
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
