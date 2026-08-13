import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CyberButton from './CyberButton';

const CipherText = ({ text, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>';
    let timeout;
    let interval;
    
    // Teks acak awal
    setDisplayText(text.split('').map(c => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));

    timeout = setTimeout(() => {
      let iteration = 0;
      interval = setInterval(() => {
        setDisplayText(prev => text.split('').map((letter, index) => {
          if (letter === ' ') return ' ';
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join(''));
        
        if (iteration >= text.length) {
          clearInterval(interval);
        }
        
        iteration += 1 / 2; // Kecepatan decrypt
      }, 40);
    }, delay);
    
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    }
  }, [text, delay]);

  return <>{displayText}</>;
};

export default function IntroSequence({ onComplete }) {
  const [stage, setStage] = useState(1);
  const [loadingText, setLoadingText] = useState('COMPILING_SKILL_MATRIX');

  const handleOverride = () => {
    if (stage !== 1) return;
    setStage(2); 
    setTimeout(() => setStage(3), 1500);
  };

  useEffect(() => {
    if (stage === 3) {
      const texts = [
        'COMPILING_SKILL_MATRIX...',
        'INITIALIZING_VFX_ENGINE...',
        'PORTFOLIO_HANDSHAKE_OK...'
      ];
      let i = 0;
      const interval = setInterval(() => {
        i = (i + 1) % texts.length;
        setLoadingText(texts[i]);
      }, 700);

      setTimeout(() => {
        clearInterval(interval);
        setStage(4); // Trigger ledakan bom
      }, 2500);
    }
  }, [stage, onComplete]);

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] text-white flex items-center justify-center font-cyber z-[100] overflow-hidden">
      <AnimatePresence mode="wait">
        
        {/* FASE 1 & 2: CRAFTING DIGITAL REALITIES & CRACKING */}
        {(stage === 1 || stage === 2) && (
          <motion.div
            key="stage-1"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'invert(1)' }} 
            transition={{ duration: 0.2 }}
            className="text-center px-4"
          >
            <motion.p className="text-[#00f2fe] tracking-widest text-xs md:text-sm mb-4 uppercase">
              System_Ready // Alif_Amunawwar
            </motion.p>
            
            <motion.h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              CRAFTING <br />
              <span className="text-[#00f2fe]">DIGITAL</span> REALITIES
            </motion.h1>
            
            <motion.p className="text-gray-400 max-w-lg mx-auto mb-10 text-sm md:text-base leading-relaxed">
              Full-Stack Web Developer. Bridging the gap between aesthetic UI design in Figma and robust backend architectures with Laravel and modern JavaScript.
            </motion.p>
            
            <div className="flex justify-center">
              <CyberButton 
                text={stage === 2 ? "CRACKING.." : "GET STARTED"} 
                variant="glitch" 
                onClick={handleOverride}
                forceGlitch={stage === 2} 
              />
            </div>
          </motion.div>
        )}

        {/* FASE 4: EXPLOSION / FLASHBANG */}
        {stage === 4 && (
          <motion.div
            key="stage-4"
            className="absolute inset-0 z-[200] flex items-center justify-center pointer-events-none"
          >
            {/* Bola cahaya pusat ledakan */}
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 100, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="w-32 h-32 bg-[#00f2fe] rounded-full blur-2xl"
            />
            {/* Flash kilat putih yang menyelimuti seluruh layar */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, ease: "easeInOut", times: [0, 0.2, 1] }}
              className="absolute inset-0 bg-white"
              onAnimationComplete={() => onComplete()}
            />
          </motion.div>
        )}

        {/* FASE 3: IDENTITY VERIFICATION */}
        {stage === 3 && (
          <motion.div
            key="stage-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
            transition={{ duration: 0.3 }}
            className="text-center px-4 relative w-full h-full flex flex-col items-center justify-center"
          >
            {/* Efek Pindai Radar (Scanner Line) */}
            <motion.div
              initial={{ top: '0%', opacity: 0 }}
              animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.2, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-[#00f2fe] shadow-[0_0_20px_#00f2fe] z-50 pointer-events-none"
            />

            <p className="text-gray-400 tracking-[0.2em] text-xs mb-6 uppercase flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-[#00f2fe] animate-pulse"></span>
              {loadingText}
            </p>
            
            {/* Efek Kemunculan Nama (Matrix Cipher) */}
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-8 uppercase">
              <CipherText text="ALIF" delay={300} /> <span className="text-[#00f2fe]"><CipherText text="AMUNAWWAR" delay={600} /></span>
            </h1>
            
            {/* Kotak Status Bawah dengan Neon Pulse */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.4 }}
              className="inline-block relative group"
            >
              <div className="absolute inset-0 border border-[#00f2fe]/60 rounded animate-pulse shadow-[0_0_15px_rgba(0,242,254,0.6)]"></div>
              <div className="relative px-6 py-3 bg-[#00f2fe]/10 text-[#00f2fe] text-[10px] md:text-xs tracking-widest uppercase backdrop-blur-sm">
                Identity Verification: Successful
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}