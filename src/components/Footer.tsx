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
              <a href="tel:+5511999999999" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" />
                <span>(11) 99999-9999</span>
              </a>
              <a href="mailto:contato@contabilidade.com.br" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="h-4 w-4" />
                <span>contato@contabilidade.com.br</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>São Paulo, SP - Brasil<br />Atendimento online em todo o país</span>
              </div>
            </div>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent transition-colors">Abertura de empresa</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Escrituração fiscal</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Folha e encargos</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Planejamento tributário</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Informações</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Shield className="h-4 w-4" />
                  Política de privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">Termos de uso</a>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2 text-sm opacity-75">
              <Shield className="h-4 w-4" />
              <span>Conexão segura SSL</span>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm opacity-75">
            © {currentYear} Contabilidade Digital. Todos os direitos reservados.
          </p>
          <p className="text-xs mt-2 opacity-60">
            CRC/SP 123456 • CNPJ: 00.000.000/0001-00
          </p>
        </div>
      </div>
    </footer>
  );
};
