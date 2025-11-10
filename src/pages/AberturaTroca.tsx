import { UrgencyBannerAbertura } from "@/components/abertura/UrgencyBannerAbertura";
import { HeroAbertura } from "@/components/abertura/HeroAbertura";
import { ProvaSocial } from "@/components/abertura/ProvaSocial";
import { ProblemasAbertura } from "@/components/abertura/ProblemasAbertura";
import { Diferenciais } from "@/components/abertura/Diferenciais";
import { ComoFuncionaAbertura } from "@/components/abertura/ComoFuncionaAbertura";
import { Garantias } from "@/components/abertura/Garantias";
import { FAQAbertura } from "@/components/abertura/FAQAbertura";
import { ContatoAbertura } from "@/components/abertura/ContatoAbertura";
import { FooterAbertura } from "@/components/abertura/FooterAbertura";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { usePageViewTracking } from "@/hooks/use-page-view-tracking";

const AberturaTroca = () => {
  usePageViewTracking();

  return (
    <div className="min-h-screen bg-background">
      <UrgencyBannerAbertura />
      <HeroAbertura />
      <ProvaSocial />
      <ProblemasAbertura />
      <Diferenciais />
      <ComoFuncionaAbertura />
      <Garantias />
      <FAQAbertura />
      <ContatoAbertura />
      <FooterAbertura />
      <WhatsAppButton />
    </div>
  );
};

export default AberturaTroca;
