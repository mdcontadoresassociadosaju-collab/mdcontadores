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
    nome: "",
    phone: "",
    email: "",
    company: "",
    revenue: "",
    segment: "",
    campanha: "diagnostico-gratuito"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  // Função para formatar e validar o telefone
  const formatPhone = (value: string) => {
    // Remove tudo que não é dígito
    const numbers = value.replace(/\D/g, '');
    
    // Aplica a máscara (XX) XXXXX-XXXX
    if (numbers.length <= 2) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }
  };

  const validatePhone = (phone: string) => {
    const numbers = phone.replace(/\D/g, '');
    if (numbers.length === 0) {
      return "";
    } else if (numbers.length < 10) {
      return "Número incompleto";
    } else if (numbers.length > 11) {
      return "Número muito longo";
    } else if (numbers.length === 10) {
      return ""; // Número válido (10 dígitos)
    } else if (numbers.length === 11) {
      return ""; // Número válido (11 dígitos)
    }
    return "";
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    const error = validatePhone(formatted);
    
    setFormData({ ...formData, phone: formatted });
    setPhoneError(error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome.trim() || !formData.phone.trim() || !formData.email.trim()) {
      toast.error("Por favor, preencha os campos obrigatórios");
      return;
    }

    // Validate WhatsApp format
    if (phoneError) {
      toast.error("Por favor, insira um número de WhatsApp válido");
      return;
    }

    const numbers = formData.phone.replace(/\D/g, '');
    if (numbers.length < 10 || numbers.length > 11) {
      toast.error("Por favor, insira um número de WhatsApp válido");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Por favor, insira um e-mail válido");
      return;
    }

    setIsSubmitting(true);

    try {
      // Send data to Render server
      const response = await fetch('https://form-md-contabilidade.onrender.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast.success("Formulário enviado! Entraremos em contato em até 24h via WhatsApp.");
        setFormData({ 
          nome: "", 
          phone: "", 
          email: "", 
          company: "", 
          revenue: "", 
          segment: "", 
          campanha: "diagnostico-gratuito" 
        });
        
        // Track conversion event
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'lead_form_submit', {
            name: formData.nome
          });
          
          // Google Ads conversion event
          (window as any).gtag('event', 'conversion', {
            'send_to': 'AW-17657734705/y37FCIDav70bELHM7uNB',
            'value': 1.0,
            'currency': 'BRL',
            'transaction_id': ''
          });
        }
        
        // Call Google Ads conversion tracking
        if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
          (window as any).gtag_report_conversion();
        }
      } else {
        throw new Error('Erro ao enviar formulário');
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      toast.error("Erro ao enviar formulário. Tente novamente ou entre em contato via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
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
                <Label htmlFor="nome" className="text-base">
                  Nome completo *
                </Label>
                <Input
                  id="nome"
                  type="text"
                  placeholder="Seu nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="mt-2 h-12"
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-base">
                  WhatsApp *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(79) 9 9979-9084"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className={`mt-2 h-12 ${phoneError ? 'border-red-500 focus:border-red-500' : ''}`}
                  required
                />
                {phoneError && (
                  <p className="text-red-500 text-sm mt-1">{phoneError}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-base">
                  E-mail *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 h-12"
                  required
                />
              </div>

              <div>
                <Label htmlFor="company" className="text-base">
                  Nome da empresa
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Nome da sua empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="mt-2 h-12"
                />
              </div>

              <div>
                <Label htmlFor="revenue" className="text-base">
                  Faturamento mensal
                </Label>
                <Select value={formData.revenue} onValueChange={(value) => setFormData({ ...formData, revenue: value })}>
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="Selecione o faturamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ate-5mil">Até R$ 5.000</SelectItem>
                    <SelectItem value="5-10mil">R$ 5.000 - R$ 10.000</SelectItem>
                    <SelectItem value="10-20mil">R$ 10.000 - R$ 20.000</SelectItem>
                    <SelectItem value="20-50mil">R$ 20.000 - R$ 50.000</SelectItem>
                    <SelectItem value="acima-50mil">Acima de R$ 50.000</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="segment" className="text-base">
                  Segmento da empresa
                </Label>
                <Select value={formData.segment} onValueChange={(value) => setFormData({ ...formData, segment: value })}>
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="Selecione o segmento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="comercio">Comércio</SelectItem>
                    <SelectItem value="servicos">Prestação de Serviços</SelectItem>
                    <SelectItem value="industria">Indústria</SelectItem>
                    <SelectItem value="tecnologia">Tecnologia</SelectItem>
                    <SelectItem value="saude">Saúde</SelectItem>
                    <SelectItem value="educacao">Educação</SelectItem>
                    <SelectItem value="construcao">Construção Civil</SelectItem>
                    <SelectItem value="alimentacao">Alimentação</SelectItem>
                    <SelectItem value="consultoria">Consultoria</SelectItem>
                    <SelectItem value="outros">Outros</SelectItem>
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
