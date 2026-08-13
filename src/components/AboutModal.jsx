import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, Code, Cpu, Database } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

export default function AboutModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 font-cyber">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-[#050b14] border border-[#00f2fe]/40 max-w-3xl w-full relative shadow-[0_0_50px_rgba(0,242,254,0.15)] overflow-hidden"
          >
            {/* Background Grid & Scanline */}
            <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0, 242, 254, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.2) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#00f2fe]/5 to-transparent pointer-events-none"></div>

            {/* Window Header */}
            <div className="h-8 bg-[#00f2fe]/20 w-full flex items-center justify-between px-4 border-b border-[#00f2fe]/40">
              <div className="flex items-center gap-2">
                <Terminal size={12} className="text-[#00f2fe]" />
                <span className="text-[10px] text-[#00f2fe] tracking-widest uppercase">sys_dossier.exe</span>
              </div>
              <button 
                onClick={() => { playClickSfx(); onClose(); }}
                onMouseEnter={playClickSfx}
                className="text-gray-400 hover:text-[#00f2fe] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 relative z-10">
              
              {/* Left Column: Identity Avatar */}
            <div className="md:w-1/3 flex flex-col gap-4">
              <div className="aspect-square border border-[#00f2fe]/50 bg-[#00f2fe]/5 relative flex items-center justify-center overflow-hidden group">
                
                {/* Tampilkan Foto Profil Anda */}
                <img 
                  src={"../public/foto-saya.jpg"} 
                  alt="Alif Amunawwar" 
                  className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-all duration-500" 
                />

                {/* Efek Scanline & Garis Cyber di atas Foto */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b14]/80 via-transparent to-transparent pointer-events-none"></div>

                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00f2fe]"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00f2fe]"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00f2fe]"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00f2fe]"></div>
              </div>
              
              <div className="text-[10px] text-[#00f2fe] uppercase tracking-widest space-y-3 mt-2 bg-[#00f2fe]/10 p-3 border border-[#00f2fe]/20">
                   <div className="flex justify-between border-b border-[#00f2fe]/20 pb-1">
                     <span className="text-gray-400">Alias</span>
                     <span className="font-bold">Alif Amunawwar</span>
                   </div>
                   <div className="flex justify-between border-b border-[#00f2fe]/20 pb-1">
                     <span className="text-gray-400">Class</span>
                     <span className="font-bold text-white">Full-Stack</span>
                   </div>
                   <div className="flex justify-between border-b border-[#00f2fe]/20 pb-1">
                     <span className="text-gray-400">Base</span>
                     <span className="font-bold">Jakarta, ID</span>
                   </div>
                </div>
            </div>

              {/* Right Column: Bio & Data */}
              <div className="md:w-2/3 flex flex-col justify-center">
                <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest text-white mb-2 flex items-center gap-3">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-[#4facfe] glitch-text">Profile_Data</span>
                </h2>
                <div className="w-16 h-1 bg-[#00f2fe] mb-6 shadow-[0_0_10px_#00f2fe]"></div>
                
                <div className="text-gray-300 text-xs md:text-sm leading-relaxed space-y-5 mb-8 font-mono">
                  <p className="flex gap-3">
                    <span className="text-[#00f2fe] shrink-0">{">"}</span> 
                    <span>Mahasiswa aktif di Universitas Bina Sarana Informatika dengan hasrat mendalam pada rekayasa perangkat lunak dan arsitektur sistem modern.</span>
                  </p>
                  <p className="flex gap-3">
                    <span className="text-[#00f2fe] shrink-0">{">"}</span> 
                    <span>Berpengalaman merancang antarmuka presisi, membangun ekosistem backend yang skalabel, dan mengelola basis data berkinerja tinggi.</span>
                  </p>
                </div>

                {/* Tech Modules */}
                <div className="space-y-3">
                  <p className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">Active_Modules:</p>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 border border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.1)]">
                      <Cpu size={14} />
                      <span className="text-[10px] tracking-widest uppercase">PHP & Laravel</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 border border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.1)]">
                      <Database size={14} />
                      <span className="text-[10px] tracking-widest uppercase">MySQL</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 border border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.1)]">
                      <Code size={14} />
                      <span className="text-[10px] tracking-widest uppercase">Figma (UI/UX)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Status */}
            <div className="bg-[#00f2fe]/10 flex justify-between items-center px-4 py-2 text-[10px] text-gray-400 tracking-widest border-t border-[#00f2fe]/30">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></span>
                SYSTEM: ONLINE
              </span>
              <span className="text-[#00f2fe]">READY_FOR_DEPLOYMENT</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}