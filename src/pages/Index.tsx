
import HeroSection from "@/components/sections/HeroSection";
import ComplianceOverview from "@/components/sections/ComplianceOverview";
import FeaturesNavigation from "@/components/sections/FeaturesNavigation";
import WebformConsent from "@/components/sections/WebformConsent";
import VoiceAgentDemo from "@/components/sections/VoiceAgentDemo";
import MessageSamplesCarousel from "@/components/sections/MessageSamplesCarousel";
import Footer from "@/components/sections/Footer";

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-6 py-12">
        <HeroSection />
        <FeaturesNavigation scrollToSection={scrollToSection} />
        <ComplianceOverview scrollToSection={scrollToSection} />
        <WebformConsent />
        <VoiceAgentDemo />
        <MessageSamplesCarousel />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
