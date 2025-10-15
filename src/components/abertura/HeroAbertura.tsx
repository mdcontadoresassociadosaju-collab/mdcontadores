import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle } from "lucide-react";

export const HeroAbertura = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá, tenho interesse em abrir empresa ou trocar de contabilidade.");
    window.open(`https://wa.me/5579999799084?text=${message}`, '_blank');
  };

  const handleConsultoria = () => {
    document.getElementById('contato-abertura')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Abrir sua empresa ou trocar de contabilidade nunca foi tão simples
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 mb-8">
              Ajudamos você a abrir sua empresa do jeito certo ou mudar de contabilidade sem estresse, com segurança e rapidez
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up">
            <Button 
              size="lg"
              onClick={handleConsultoria}
              className="bg-blue-600 text-white hover:bg-blue-700 text-lg px-8"
            >
              <CheckCircle className="mr-2 h-5 w-5" />
              Agende sua consultoria gratuita
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={handleWhatsApp}
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Fale com nosso especialista agora
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16 text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm animate-fade-in">
              <p className="text-3xl font-bold text-blue-600 mb-2">+500</p>
              <p className="text-gray-600">Empresas ajudadas</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <p className="text-3xl font-bold text-blue-600 mb-2">100%</p>
              <p className="text-gray-600">Clientes satisfeitos</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <p className="text-3xl font-bold text-blue-600 mb-2">7 dias</p>
              <p className="text-gray-600">Média para abertura</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
