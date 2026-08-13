import { useState } from 'react';
import HeroSection from './components/HeroSection';
import MusicPlayer from './components/MusicToggle'; 
import FloatingNavbar from './components/FloatingNavbar';
import IntroSequence from './components/IntroSequence';
import StarBackground from './components/StarBackground'; 
import CustomCursor from './components/CustomCursor';
import ProjectsModal from './components/ProjectsModal';
import AboutModal from './components/AboutModal';
import ContactModal from './components/ContactModal';

function App() {
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className={`min-h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden relative selection:bg-[#00f2fe] selection:text-black ${isIntroDone ? 'md:cursor-none' : 'cursor-auto'}`}>
      
      <StarBackground />
      <CustomCursor isActive={isIntroDone} />  

      {!isIntroDone ? (
        <IntroSequence onComplete={() => setIsIntroDone(true)} />
      ) : (
        <div className="relative w-full h-full flex flex-col items-center justify-center min-h-screen pt-20 pb-10 z-10">
          <FloatingNavbar 
            onOpenProjects={() => setIsProjectsOpen(true)} 
            onOpenAbout={() => setIsAboutOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
          />
          <MusicPlayer />
          <HeroSection onOpenProjects={() => setIsProjectsOpen(true)} />

          {/* Modal Galeri Proyek, About, & Contact */}
          <ProjectsModal isOpen={isProjectsOpen} onClose={() => setIsProjectsOpen(false)} />
          <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
          <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </div>
      )}
      
    </div>
  );
}

export default App;