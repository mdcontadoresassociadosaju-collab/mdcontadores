import { MapPin, Phone, Mail, Shield } from "lucide-react";

export const FooterAbertura = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">MD Contadores Associados</h3>
            <p className="text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
              Contabilidade especializada em abertura de empresas e transição contábil.
            </p>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-blue-400 flex-shrink-0" />
                <span>CRC: 2987-SE</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-blue-400 flex-shrink-0" />
                <span>CNPJ: 36.243.805/0001-03</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contato</h4>
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-blue-400" />
                <span className="break-all">(79) 9 9979-9084</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-3 w-3 sm:h-4 sm:w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-blue-400" />
                <span className="break-all">contato@mdcontadores.com.br</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-blue-400" />
                <span>R Antonio Dultra 1153, Centro, Itabaiana, SE<br />Escritório em Aracaju - Atendemos todo o Brasil</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Horário de Atendimento</h4>
            <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <p>Segunda a Sexta: 8h às 18h</p>
              <p>Sábado: 8h às 12h</p>
              <p className="text-blue-400 mt-2 sm:mt-4">Atendimento via WhatsApp disponível 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4 sm:pt-6 text-center text-xs sm:text-sm">
          <p>© 2025 MD Contadores Associados. Todos os direitos reservados.</p>
          <p className="mt-1 sm:mt-2">
            <a href="#" className="text-blue-400 hover:underline">Política de Privacidade</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
