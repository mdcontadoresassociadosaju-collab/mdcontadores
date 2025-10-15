import { MapPin, Phone, Mail, Shield } from "lucide-react";

export const FooterAbertura = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">MD Contadores Associados</h3>
            <p className="text-sm mb-4">
              Contabilidade especializada em abertura de empresas e transição contábil.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-blue-400" />
              <span>Escritório registrado no CRC</span>
            </div>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-1 flex-shrink-0 text-blue-400" />
                <span>(79) 9 9979-9084</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-1 flex-shrink-0 text-blue-400" />
                <span>contato@mdcontadores.com.br</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-blue-400" />
                <span>Aracaju, Sergipe - Atendemos todo o Brasil</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Horário de Atendimento</h4>
            <div className="space-y-2 text-sm">
              <p>Segunda a Sexta: 8h às 18h</p>
              <p>Sábado: 8h às 12h</p>
              <p className="text-blue-400 mt-4">Atendimento via WhatsApp disponível 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-sm">
          <p>© 2025 MD Contadores Associados. Todos os direitos reservados.</p>
          <p className="mt-2">
            <a href="#" className="text-blue-400 hover:underline">Política de Privacidade</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
