import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

export const ContatoAbertura = () => {
  const [formData, setFormData] = useState({
    nome: "",
    phone: "",
    email: "",
    company: "",
    revenue: "",
    segment: "",
    servico: "",
    campanha: "abertura-troca"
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
          servico: "", 
          campanha: "abertura-troca" 
        });
        
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'consultoria_submit', {
            name: formData.nome,
            servico: formData.servico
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
    <section id="contato-abertura" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <div className="inline-block bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm sm:text-base font-bold mb-4 animate-pulse">
              🚨 ÚLTIMAS 3 VAGAS ESTA SEMANA 🚨
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Preencha Agora e Receba Sua Consultoria <span className="text-blue-600">100% Grátis</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-700 mb-2 font-semibold">
              ✅ Resposta garantida em até 24h via WhatsApp
            </p>
            <p className="text-sm sm:text-base text-gray-600">
              Sem compromisso • Sem custo • Sem burocracia
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-4 sm:p-6 lg:p-8 shadow-sm animate-slide-up">
            <div className="space-y-4 sm:space-y-6">
              <div>
                <Label htmlFor="nome" className="text-sm sm:text-base text-gray-700">
                  Nome completo *
                </Label>
                <Input
                  id="nome"
                  type="text"
                  placeholder="Seu nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="mt-2 h-10 sm:h-12 bg-white text-sm sm:text-base"
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm sm:text-base text-gray-700">
                  WhatsApp *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(79) 9 9979-9084"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className={`mt-2 h-10 sm:h-12 bg-white text-sm sm:text-base ${phoneError ? 'border-red-500 focus:border-red-500' : ''}`}
                  required
                />
                {phoneError && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">{phoneError}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-sm sm:text-base text-gray-700">
                  E-mail *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 h-10 sm:h-12 bg-white text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <Label htmlFor="company" className="text-sm sm:text-base text-gray-700">
                  Nome da empresa
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Nome da sua empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="mt-2 h-10 sm:h-12 bg-white text-sm sm:text-base"
                />
              </div>

              <div>
                <Label htmlFor="revenue" className="text-sm sm:text-base text-gray-700">
                  Faturamento mensal
                </Label>
                <select
                  id="revenue"
                  value={formData.revenue}
                  onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                  className="mt-2 h-10 sm:h-12 w-full bg-white border border-gray-300 rounded-xl px-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                >
                  <option value="">Selecione o faturamento</option>
                  <option value="ate-5mil">Até R$ 5.000</option>
                  <option value="5-10mil">R$ 5.000 - R$ 10.000</option>
                  <option value="10-20mil">R$ 10.000 - R$ 20.000</option>
                  <option value="20-50mil">R$ 20.000 - R$ 50.000</option>
                  <option value="acima-50mil">Acima de R$ 50.000</option>
                </select>
              </div>

              <div>
                <Label htmlFor="segment" className="text-sm sm:text-base text-gray-700">
                  Segmento da empresa
                </Label>
                <select
                  id="segment"
                  value={formData.segment}
                  onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                  className="mt-2 h-10 sm:h-12 w-full bg-white border border-gray-300 rounded-xl px-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                >
                  <option value="">Selecione o segmento</option>
                  <option value="comercio">Comércio</option>
                  <option value="servicos">Prestação de Serviços</option>
                  <option value="industria">Indústria</option>
                  <option value="tecnologia">Tecnologia</option>
                  <option value="saude">Saúde</option>
                  <option value="educacao">Educação</option>
                  <option value="construcao">Construção Civil</option>
                  <option value="alimentacao">Alimentação</option>
                  <option value="consultoria">Consultoria</option>
                  <option value="outros">Outros</option>
                </select>
              </div>

              <div>
                <Label htmlFor="servico" className="text-sm sm:text-base text-gray-700">
                  Qual serviço você precisa?
                </Label>
                <select
                  id="servico"
                  value={formData.servico}
                  onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                  className="mt-2 h-10 sm:h-12 w-full bg-white border border-gray-300 rounded-xl px-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="abertura">Abrir minha empresa</option>
                  <option value="troca">Trocar de contabilidade</option>
                  <option value="ambos">Não tenho certeza ainda</option>
                </select>
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 h-12 sm:h-14 text-base sm:text-lg md:text-xl font-bold shadow-2xl hover:shadow-yellow-300/50 transition-all duration-300 transform hover:scale-105"
                disabled={isSubmitting}
              >
                <CheckCircle className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
                <span>
                  {isSubmitting ? "Enviando..." : "🚀 QUERO MINHA CONSULTORIA GRÁTIS AGORA"}
                </span>
              </Button>

              <p className="text-xs sm:text-sm text-gray-600 text-center mt-3 font-medium">
                🔒 Seus dados são 100% confidenciais • Resposta garantida em até 24h via WhatsApp
              </p>
              <p className="text-xs sm:text-sm text-yellow-600 text-center font-bold mt-2">
                ⚡ Últimas 3 vagas disponíveis esta semana - Não perca esta oportunidade
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
