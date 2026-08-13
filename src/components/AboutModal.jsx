import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Database, Smartphone, Zap, Layout } from 'lucide-react';

export default function AboutModal({ language }) {
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { 
      id: 0,
      num: "1+", 
      label: language === 'ID' ? "TAHUN CODING" : "YEARS CODING", 
      timeline: "2025 — 2026", 
      icon: <Code size={26} className="text-[#00f2fe]" /> 
    },
    { 
      id: 1,
      num: "8+", 
      label: language === 'ID' ? "REPOSITORI GITHUB" : "GITHUB REPOS", 
      timeline: "2025 — 2026", 
      icon: <Database size={26} className="text-[#00f2fe]" /> 
    },
    { 
      id: 2,
      num: "3+", 
      label: language === 'ID' ? "PROYEK UTAMA" : "CORE PROJECTS", 
      timeline: "2025 — 2026", 
      icon: <Smartphone size={26} className="text-[#00f2fe]" /> 
    }
  ];

  // Auto rotate card setiap 4 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [stats.length]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto px-6 py-6 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 z-20 relative font-sans"
    >
      {/* Kolom Kiri: Foto Profil Bulat Sinematik */}
      <div className="w-64 h-64 md:w-[380px] md:h-[380px] shrink-0 relative group mx-auto lg:mx-0">
        <div className="absolute inset-0 bg-[#00f2fe] rounded-full blur-[80px] opacity-25 group-hover:opacity-40 transition-opacity duration-700"></div>
        <img 
          src="/foto-saya.jpg" 
          alt="Alif Amunawwar" 
          className="w-full h-full object-cover rounded-full border-2 border-[#00f2fe]/30 shadow-[0_0_50px_rgba(0,242,254,0.15)] relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute -bottom-2 right-6 bg-[#0a0a0a] border border-[#00f2fe]/40 p-3.5 rounded-2xl z-20 flex items-center justify-center shadow-2xl">
           <Code className="text-[#00f2fe]" size={26} />
        </div>
      </div>

      {/* Kolom Kanan: Tipografi & Interaktif Skills */}
      <div className="flex-1 space-y-6 text-left w-full">
        
        {/* Header Title & Deskripsi yang Menjual untuk Pekerjaan/Freelance */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3 leading-tight">
            Behind the Logic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-blue-500">
              & the Code
            </span>
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl font-light">
            {language === 'ID' 
              ? "Saya Alif Amunawwar, seorang Full-Stack Developer berbasis di Jakarta yang berfokus pada pengembangan sistem web dan aplikasi mobile berkinerja tinggi. Berbekal latar akademik di Universitas Bina Sarana Informatika serta pengalaman membangun proyek nyata (Sistem ERP Klinik, Platform Civic Tech, & Apps Mobile), saya terbiasa mengubah kebutuhan bisnis menjadi solusi digital yang bersih, aman, dan efisien."
              : "I'm Alif Amunawwar, a Jakarta-based Full-Stack Developer specializing in building high-performance web systems and mobile applications. Backed by an academic foundation at Universitas Bina Sarana Informatika and hands-on experience delivering real-world projects, I translate complex business needs into clean, secure, and user-friendly digital solutions."}
          </p>
        </div>

        {/* Dynamic Rotating Stat Card (Layout Center & Font Balanced) */}
        <div className="bg-[#0c1322]/90 border border-[#00f2fe]/30 rounded-2xl px-6 py-4 relative overflow-hidden h-[90px] flex items-center shadow-[0_0_30px_rgba(0,242,254,0.08)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full flex items-center justify-between"
            >
              {/* Sisi Kiri: Ikon + Angka + Garis Pembatas + Label */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00f2fe]/10 border border-[#00f2fe]/20 flex items-center justify-center shrink-0">
                  {stats[currentStat].icon}
                </div>

                <span className="text-3xl font-extrabold text-white tracking-tight leading-none">
                  {stats[currentStat].num}
                </span>

                <div className="w-[1px] h-7 bg-gray-800 mx-1"></div>

                <span className="text-xs font-bold text-gray-200 tracking-[0.12em] uppercase leading-none">
                  {stats[currentStat].label}
                </span>
              </div>

              {/* Sisi Kanan: Timeline Rata Tengah */}
              <div className="hidden sm:flex flex-col items-center justify-center pl-4 text-center">
                <span className="block text-[10px] text-gray-400 font-mono tracking-[0.2em] uppercase mb-1">
                  TIMELINE
                </span>
                <span className="text-xs text-gray-300 font-mono font-bold tracking-wider leading-none">
                  {stats[currentStat].timeline}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Skills List (Lebih Berorientasi Manfaat Bisnis) */}
        <div className="space-y-3 pt-2">
          
          {/* Item 1: Fullstack Dev */}
          <div 
            onClick={() => setCurrentStat(0)}
            className={`p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
              currentStat === 0 
                ? 'bg-[#00f2fe]/10 border-[#00f2fe]/60 shadow-[0_0_20px_rgba(0,242,254,0.1)]' 
                : 'bg-gray-900/40 border-gray-800/80 hover:border-gray-700 hover:bg-gray-900/70'
            }`}
          >
            <div className={`p-2 rounded-lg border ${currentStat === 0 ? 'bg-[#00f2fe]/20 border-[#00f2fe]/50 text-[#00f2fe]' : 'bg-gray-800/50 border-gray-700 text-gray-400'}`}>
              <Database size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm tracking-wide flex items-center gap-2">
                Fullstack Web & API System
                {currentStat === 0 && <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping"></span>}
              </h4>
              <p className="text-xs text-gray-300 mt-1 leading-normal font-sans">
                {language === 'ID' 
                  ? "Membangun sistem web, ERP, dan dashboard admin terintegrasi dengan Laravel & MySQL." 
                  : "Building integrated web systems, ERPs, and admin dashboards with Laravel & MySQL."}
              </p>
            </div>
          </div>

          {/* Item 2: Creative Prototyping */}
          <div 
            onClick={() => setCurrentStat(1)}
            className={`p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
              currentStat === 1 
                ? 'bg-[#00f2fe]/10 border-[#00f2fe]/60 shadow-[0_0_20px_rgba(0,242,254,0.1)]' 
                : 'bg-gray-900/40 border-gray-800/80 hover:border-gray-700 hover:bg-gray-900/70'
            }`}
          >
            <div className={`p-2 rounded-lg border ${currentStat === 1 ? 'bg-[#00f2fe]/20 border-[#00f2fe]/50 text-[#00f2fe]' : 'bg-gray-800/50 border-gray-700 text-gray-400'}`}>
              <Layout size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm tracking-wide flex items-center gap-2">
                UI/UX Prototyping
                {currentStat === 1 && <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping"></span>}
              </h4>
              <p className="text-xs text-gray-300 mt-1 leading-normal font-sans">
                {language === 'ID' 
                  ? "Merancang antarmuka interaktif di Figma sebelum coding untuk alur pengguna yang intuitif." 
                  : "Designing interactive UI prototypes in Figma ensuring seamless UX flow before coding."}
              </p>
            </div>
          </div>

          {/* Item 3: Cross-Platform Mobile */}
          <div 
            onClick={() => setCurrentStat(2)}
            className={`p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
              currentStat === 2 
                ? 'bg-[#00f2fe]/10 border-[#00f2fe]/60 shadow-[0_0_20px_rgba(0,242,254,0.1)]' 
                : 'bg-gray-900/40 border-gray-800/80 hover:border-gray-700 hover:bg-gray-900/70'
            }`}
          >
            <div className={`p-2 rounded-lg border ${currentStat === 2 ? 'bg-[#00f2fe]/20 border-[#00f2fe]/50 text-[#00f2fe]' : 'bg-gray-800/50 border-gray-700 text-gray-400'}`}>
              <Zap size={20} />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm tracking-wide flex items-center gap-2">
                Cross-Platform Mobile Apps
                {currentStat === 2 && <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping"></span>}
              </h4>
              <p className="text-xs text-gray-300 mt-1 leading-normal font-sans">
                {language === 'ID' 
                  ? "Mengembangkan aplikasi Android/iOS yang cepat dan responsif berbasis Flutter & Dart." 
                  : "Developing fast, responsive Android/iOS applications built with Flutter & Dart."}
              </p>
            </div>
          </div>

        </div>

      </div>
    </motion.div>
  );
}