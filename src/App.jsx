import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import HeroSection from './components/HeroSection';
import MusicPlayer from './components/MusicToggle'; 
import FloatingNavbar from './components/FloatingNavbar';
import IntroSequence from './components/IntroSequence';
import StarBackground from './components/StarBackground'; 
import CustomCursor from './components/CustomCursor';

import ProjectsModal from './components/ProjectsModal';
import AboutModal from './components/AboutModal';
import CertificatesModal from './components/CertificatesModal';
import ContactModal from './components/ContactModal';

function App() {
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [language, setLanguage] = useState('ID');

  return (
    // Gunakan overflow-hidden agar layar terkunci dan tidak bisa di-scroll
    <div className={`min-h-screen w-full bg-[#0a0a0a] text-white font-sans overflow-hidden relative selection:bg-[#00f2fe] selection:text-black ${isIntroDone ? 'md:cursor-none' : 'cursor-auto'}`}>
      
      {/* Background diam */}
      <StarBackground />
      <CustomCursor isActive={isIntroDone} />  

      {!isIntroDone ? (
        <IntroSequence onComplete={() => setIsIntroDone(true)} />
      ) : (
        <div className="relative w-full h-screen flex flex-col items-center justify-center z-10">
          
          {/* Navigasi tetap di atas */}
          <FloatingNavbar 
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            language={language}
            setLanguage={setLanguage}
          />
          
          <MusicPlayer />

          {/* Area Konten Utama - Menggunakan AnimatePresence untuk efek Fade */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              
              {activeSection === 'home' && (
                <HeroSection key="home" setActiveSection={setActiveSection} language={language} />
              )}
              
              {activeSection === 'projects' && (
                <ProjectsModal key="projects" language={language} />
              )}
              
              {activeSection === 'about' && (
                <AboutModal key="about" language={language} />
              )}
              
              {activeSection === 'certificates' && (
                <CertificatesModal key="certificates" language={language} />
              )}
              
              {activeSection === 'contact' && (
                <ContactModal key="contact" language={language} />
              )}

            </AnimatePresence>
          </div>

        </div>
      )}
      
    </div>
  );
}

export default App;