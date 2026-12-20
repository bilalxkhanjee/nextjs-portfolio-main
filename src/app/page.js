import HeroSection from "./components/HeroSection";
import TrustedSection from "./components/TrustedSection";
import ImpactSection from "./components/ImpactSection";
import ResultsSection from "./components/ResultsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ScrollMarquee from "./components/ScrollMarquee";
import ProcessSection from "./components/ProcessSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-paper">
      <HeroSection />
      <TrustedSection />
      <ScrollMarquee />
      <ImpactSection />
      <ResultsSection />
      <ProcessSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
