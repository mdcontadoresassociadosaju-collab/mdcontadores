import { Mail, MapPin, Phone, Shield } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <a href="tel:+5579999799084" className="flex items-center gap-2 hover:text-accent hover:underline transition-colors">
                <Phone className="h-4 w-4" />
                <span>(79) 9 9979-9084</span>
              </a>
              <a href="mailto:contato@mdcontadores.com.br" className="flex items-center gap-2 hover:text-accent hover:underline transition-colors">
                <Mail className="h-4 w-4" />
                <span>contato@mdcontadores.com.br</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>R Antonio Dultra 1153, Centro, Itabaiana, SE<br />Escritório em Aracaju - Atendimento online em todo o país</span>
              </div>
            </div>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent hover:underline transition-colors">Abertura de empresa</a></li>
              <li><a href="#" className="hover:text-accent hover:underline transition-colors">Escrituração fiscal</a></li>
              <li><a href="#" className="hover:text-accent hover:underline transition-colors">Folha e encargos</a></li>
              <li><a href="#" className="hover:text-accent hover:underline transition-colors">Planejamento tributário</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Informações</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-accent hover:underline transition-colors">
                  <Shield className="h-4 w-4" />
                  Política de privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent hover:underline transition-colors">Termos de uso</a>
              </li>
            </ul>
            <div className="mt-4 space-y-2 text-sm opacity-75">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Conexão segura SSL</span>
              </div>
              <div>
                <p className="font-medium">Horário de Atendimento:</p>
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 12h</p>
                <p className="text-accent mt-1">WhatsApp 24/7</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm opacity-75">
            © {currentYear} MD Contadores Associados. Todos os direitos reservados.
          </p>
          <p className="text-sm mt-1 opacity-90 font-medium">
            Dia a Dia Com Você!
          </p>
          <p className="text-xs mt-2 opacity-60">
            CRC: 2987-SE • CNPJ: 36.243.805/0001-03
          </p>
        </div>
      </div>
    </footer>
  );
};
