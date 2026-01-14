import { UrgencyBanner } from "@/components/UrgencyBanner";
import { Hero } from "@/components/Hero";
import { TrustSignals } from "@/components/TrustSignals";
import { Problems } from "@/components/Problems";
import { Benefits } from "@/components/Benefits";
import { HowItWorks } from "@/components/HowItWorks";
import { Services } from "@/components/Services";
import { AnaliseTributaria } from "@/components/AnaliseTributaria";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { usePageViewTracking } from "@/hooks/use-page-view-tracking";

const Index = () => {
  usePageViewTracking();

  return (
    <div className="min-h-screen">
      <UrgencyBanner />
      <Hero />
      <AnaliseTributaria />
      <TrustSignals />
      <Problems />
      <Benefits />
      <HowItWorks />
      <Services />
      <Testimonials />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
