import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TypologiesSection from "@/components/TypologiesSection";
import CommerceSection from "@/components/CommerceSection";
import ServicesSection from "@/components/ServicesSection";
import BenefitsSection from "@/components/BenefitsSection";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import ContactSection from "@/components/ContactSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <TypologiesSection />
        <CommerceSection />
        <ServicesSection />
        <BenefitsSection />
        <GallerySection />
        <AboutSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
