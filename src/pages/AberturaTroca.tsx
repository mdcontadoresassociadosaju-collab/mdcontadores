import { HeroAbertura } from "@/components/abertura/HeroAbertura";
import { ProvaSocial } from "@/components/abertura/ProvaSocial";
import { Diferenciais } from "@/components/abertura/Diferenciais";
import { FAQAbertura } from "@/components/abertura/FAQAbertura";
import { ContatoAbertura } from "@/components/abertura/ContatoAbertura";
import { FooterAbertura } from "@/components/abertura/FooterAbertura";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { usePageViewTracking } from "@/hooks/use-page-view-tracking";

const AberturaTroca = () => {
  usePageViewTracking();

  return (
    <div className="min-h-screen bg-background">
      <HeroAbertura />
      <ProvaSocial />
      <Diferenciais />
      <FAQAbertura />
      <ContatoAbertura />
      <FooterAbertura />
      <WhatsAppButton />
    </div>
  );
};

export default AberturaTroca;
