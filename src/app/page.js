import HeroSection from "./components/HeroSection";
import TrustedSection from "./components/TrustedSection";
import ImpactSection from "./components/ImpactSection";
import ResultsSection from "./components/ResultsSection";
import ProjectsSection from "./components/ProjectsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-paper">
      <HeroSection />
      <TrustedSection />
      <ImpactSection />
      <ResultsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
