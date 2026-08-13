import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Code, FolderGit2 } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

export default function ProjectsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  // Data Proyek Berdasarkan GitHub Anda (alip2216)
  const projects = [
    {
      title: "RCID Company Profile",
      category: "Live Production",
      desc: "A modern Company Profile website independently developed from initial planning to successful deployment.",
      tech: ["Laravel", "Bootstrap", "MySQL"],
      link: "https://github.com/alip2216"
    },
    {
      title: "Smart Learning App",
      category: "Final Project",
      desc: "A cross-platform mobile application built with Flutter/Dart and a Laravel backend, featuring AI integration and smart reminders.",
      tech: ["Flutter", "Laravel", "Dart", "AI"],
      link: "https://github.com/alip2216/Smart-Learning-backend"
    },
    {
      title: "Afsan Klinik",
      category: "ERP & Queue System",
      desc: "A comprehensive clinical ERP and Queue Management System powered by Laravel, highlighting real-time drug allergy detection.",
      tech: ["Laravel", "PHP", "MySQL"],
      link: "https://github.com/alip2216/AfsanKlinik"
    },
    {
      title: "SIKAHIL (Vehicle Recovery)",
      category: "Award Winning",
      desc: "2nd Place Bootcamp Winner. A Civic Tech platform for tracking lost vehicles and managing police evidence inventory efficiently.",
      tech: ["PHP", "Laravel", "JavaScript"],
      link: "https://github.com/alip2216"
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4 font-cyber">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-[#050b14] border border-[#00f2fe]/40 max-w-4xl w-full max-h-[85vh] overflow-y-auto relative shadow-[0_0_50px_rgba(0,242,254,0.15)] rounded-xl"
      >
        {/* Header Jendela */}
        <div className="sticky top-0 bg-[#050b14]/95 backdrop-blur border-b border-[#00f2fe]/30 px-6 py-4 flex items-center justify-between z-20">
          <div className="flex items-center gap-2">
            <FolderGit2 size={18} className="text-[#00f2fe]" />
            <span className="text-xs text-[#00f2fe] tracking-[0.2em] uppercase font-bold">Featured_Projects // GitHub_Repositories</span>
          </div>
          <button 
            onClick={() => { playClickSfx(); onClose(); }}
            onMouseEnter={playClickSfx}
            className="text-gray-400 hover:text-[#00f2fe] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Daftar Kartu Proyek */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-[#0a1120] border border-[#00f2fe]/20 hover:border-[#00f2fe]/60 p-5 rounded-lg transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Efek pendaran saat di-hover */}
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#00f2fe]/5 blur-[30px] rounded-full group-hover:bg-[#00f2fe]/15 transition-all"></div>

              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] text-[#00f2fe] bg-[#00f2fe]/10 px-2 py-1 rounded border border-[#00f2fe]/30 uppercase tracking-widest">
                    {project.category}
                  </span>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={playClickSfx}
                    onMouseEnter={playClickSfx}
                    className="text-gray-400 hover:text-[#00f2fe] transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-2 group-hover:text-[#00f2fe] transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-xs leading-relaxed mb-4">
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-800">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[9px] text-gray-300 bg-gray-900/80 px-2 py-0.5 rounded border border-gray-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Modal */}
        <div className="bg-[#00f2fe]/5 px-6 py-3 border-t border-[#00f2fe]/20 flex justify-between items-center text-[10px] text-gray-400 tracking-widest">
          <span>STATUS: SYNCED WITH GITHUB</span>
          <a 
            href="https://github.com/alip2216" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={playClickSfx}
            onMouseEnter={playClickSfx}
            className="text-[#00f2fe] hover:underline flex items-center gap-1"
          >
            <Code size={12} /> VIEW ALL ON GITHUB
          </a>
        </div>
      </motion.div>
    </div>
  );
}