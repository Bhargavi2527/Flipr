import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import NotAverageRealtorSection from "@/components/landing/NotAverageRealtorSection";
import WhyChooseUsSection from "@/components/landing/WhyChooseUsSection";
import AboutUsSection from "@/components/landing/AboutUsSection";
import ProjectsSection from "@/components/landing/ProjectsSection";
import HappyClientsSection from "@/components/landing/HappyClientsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <NotAverageRealtorSection />
      <WhyChooseUsSection />
      <AboutUsSection />
      <ProjectsSection />
      <HappyClientsSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
