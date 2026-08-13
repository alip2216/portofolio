import { useState } from 'react';
import { motion } from 'framer-motion';
import CyberButton from './CyberButton';
import AboutModal from './AboutModal';

export default function HeroSection() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <>
      <motion.div
        className="text-center px-4 relative z-10 w-full max-w-4xl mx-auto mt-12"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.p
          className="text-[#00f2fe] tracking-widest text-xs md:text-sm mb-4 uppercase font-cyber"
          variants={itemVariants}
        >
          <span className="animate-pulse mr-2">●</span> Central Jakarta, Indonesia // Universitas Bina Sarana Informatika
        </motion.p>
        
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold font-cyber leading-tight uppercase tracking-wider">
            <span className="text-white inline-block glitch-text">
              FULL-STACK
            </span> 
            <br />
            <span className="inline-block glitch-text animate-color-shift">
              DEVELOPER
            </span>
          </h1>
        </motion.div>
        
        <motion.p
          className="text-gray-400 max-w-2xl mx-auto mb-10 text-sm md:text-base leading-relaxed"
          variants={itemVariants}
        >
          Dedicated Full-Stack Developer focused on designing robust backend architectures, crafting modern web & mobile applications (Flutter/Laravel), and integrating AI-driven solutions to solve real-world problems.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6"
        >
          <a href="https://github.com/alip2216" target="_blank" rel="noopener noreferrer">
            <CyberButton text="EXPLORE GITHUB" variant="primary" />
          </a>
          <div onClick={() => setIsAboutOpen(true)} className="w-full sm:w-auto cursor-pointer">
            <CyberButton text="SYSTEM LOG (ABOUT)" variant="secondary" />
          </div>
        </motion.div>

        {/* Tech Stack dari GitHub Anda */}
        <motion.div 
          variants={itemVariants}
          className="mt-14 flex flex-wrap justify-center gap-3 text-xs font-cyber text-gray-400 uppercase tracking-widest"
        >
          <span>[ Laravel ]</span>
          <span>[ Python ]</span>
          <span>[ Go ]</span>
          <span>[ Flutter ]</span>
          <span>[ MySQL ]</span>
          <span>[ SQLite ]</span>
          <span>[ Docker ]</span>
          <span>[ Git ]</span>
        </motion.div>
      </motion.div>

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </>
  );
}