import { motion } from 'framer-motion';
import { playClickSfx } from '../utils/sound';

// 1. Tambahkan onClick dan forceGlitch di dalam kurung kurawal ini
export default function CyberButton({ text, variant = 'primary', variants, onClick, forceGlitch }) {
  const isPrimary = variant === 'primary';
  const isGlitch = variant === 'glitch';
  
  const baseStyle = "px-8 py-3 font-cyber font-bold transition-all duration-300 cursor-pointer w-full sm:w-auto text-sm md:text-base tracking-widest";
  
  const primaryStyle = "border border-[#00f2fe] bg-[#00f2fe] text-[#0a0a0a] hover:bg-transparent hover:text-[#00f2fe]";
  
  const secondaryStyle = "border border-gray-600 text-gray-300 hover:border-white hover:text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]";

  // 2. Ubah glitchStyle agar animasinya aktif terus saat di-klik (cracking)
  const glitchStyle = `border-2 border-dashed border-[#00f2fe] bg-transparent text-white ${forceGlitch ? 'glitch-active' : 'glitch-hover'}`;

  return (
    <motion.button
      variants={variants}
      onClick={(e) => {
        playClickSfx();
        if (onClick) onClick(e);
      }}
      onMouseEnter={playClickSfx}
      className={`${baseStyle} ${isGlitch ? glitchStyle : isPrimary ? primaryStyle : secondaryStyle}`}
    >
      {isGlitch ? (
        <span className="glitch-text">{text}</span>
      ) : (
        text
      )}
    </motion.button>
  );
}