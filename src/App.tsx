import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { CalendarSection } from './components/CalendarSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ImageLightbox } from './components/ImageLightbox';
import { PROGRAMS, type CampusPhoto } from './data/schoolData';

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState<CampusPhoto | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<string>(PROGRAMS[0].name);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('parentName') as HTMLInputElement | null;
      nameInput?.focus({ preventScroll: true });
    }, 350);
  };

  const handleEnquireProgram = (programName: string) => {
    setSelectedProgram(programName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header onBookVisit={scrollToContact} />

      <main className="flex-1">
        <HeroSection onBookVisit={scrollToContact} onSelectPhoto={setSelectedPhoto} />
        <AboutSection onSelectPhoto={setSelectedPhoto} />
        <ProgramsSection onEnquireProgram={handleEnquireProgram} />
        <AnnouncementsSection />
        <CalendarSection />
        <GallerySection onSelectPhoto={setSelectedPhoto} />
        <ContactSection
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
        />
      </main>

      <Footer />
      <ImageLightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
