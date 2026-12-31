import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhySection } from './components/WhySection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DemoPreviewModal } from './components/DemoPreviewModal';
import { WEBSITE_TYPE_OPTIONS, type ConceptProject } from './data/studioData';

export default function App() {
  const [selectedWebsiteType, setSelectedWebsiteType] = useState<string>(
    WEBSITE_TYPE_OPTIONS[0]
  );
  const [activeProject, setActiveProject] = useState<ConceptProject | null>(null);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectWebsiteTypeAndScroll = (websiteType: string) => {
    setSelectedWebsiteType(websiteType);
    scrollToSection('contact');
  };

  const handleStartSimilar = (websiteType: string) => {
    setActiveProject(null);
    setSelectedWebsiteType(websiteType);
    window.setTimeout(() => {
      scrollToSection('contact');
    }, 80);
  };

  return (
    <div className="min-h-screen bg-[#08090D] text-[#F5F5FA] flex flex-col">
      <Header onGetStarted={() => scrollToSection('contact')} />

      <main className="flex-1">
        <Hero
          onExploreWork={() => scrollToSection('portfolio')}
          onStartProject={() => scrollToSection('contact')}
        />
        <ServicesSection onSelectService={handleSelectWebsiteTypeAndScroll} />
        <PortfolioSection onOpenProject={(project) => setActiveProject(project)} />
        <WhySection />
        <ProcessSection />
        <AboutSection onStartProject={() => scrollToSection('contact')} />
        <ContactSection
          selectedWebsiteType={selectedWebsiteType}
          onWebsiteTypeChange={setSelectedWebsiteType}
        />
      </main>

      <Footer />

      <DemoPreviewModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSwitchProject={(project) => setActiveProject(project)}
        onStartSimilar={handleStartSimilar}
      />
    </div>
  );
}
