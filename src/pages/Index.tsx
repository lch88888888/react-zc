import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PlatformSection from "@/components/PlatformSection";
import InvestSection from "@/components/InvestSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <PlatformSection />
      <InvestSection />
      <Footer />
    </div>
  );
};

export default Index;
