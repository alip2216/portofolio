import { motion, LayoutGroup } from 'framer-motion';
import { Home, Briefcase, User, Mail, Code, Globe } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

export default function FloatingNavbar({ activeSection, setActiveSection, language, setLanguage }) {
  const navItems = [
    { icon: <Home size={18} />, label: 'Home', id: 'home' },
    { icon: <Briefcase size={18} />, label: 'Projects', id: 'projects' },
    { icon: <User size={18} />, label: 'About', id: 'about' },
    { icon: <Mail size={18} />, label: 'Contact', id: 'contact' },
    { icon: <Code size={18} />, label: 'GitHub', href: 'https://github.com/alip2216' },
  ];

  const handleNavClick = (id) => {
    playClickSfx();
    setActiveSection(id);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-gray-800 rounded-full px-4 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center gap-2 md:gap-3 relative group">
        <div className="absolute inset-0 bg-[#00f2fe]/10 blur-[20px] rounded-full pointer-events-none"></div>

        {/* LayoutGroup Memastikan Animasi Shared Layout Berjalan Mulus */}
        <LayoutGroup>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return item.href ? (
              <a
                key={item.id} // Wajib menggunakan item.id sebagai key
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playClickSfx}
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-[#00f2fe] hover:bg-gray-800/60 transition-all duration-300 group/icon cursor-pointer z-10"
                title={item.label}
              >
                {item.icon}
              </a>
            ) : (
              <button
                key={item.id} // Wajib menggunakan item.id sebagai key
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={playClickSfx}
                className="relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 group/icon cursor-pointer z-10"
                title={item.label}
              >
                {/* Lingkaran Sorotan Menggeser (Magic Pill) */}
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-indicator"
                    className="absolute inset-0 bg-[#00f2fe]/20 border border-[#00f2fe] rounded-full shadow-[0_0_15px_rgba(0,242,254,0.4)]"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30
                    }}
                  />
                )}

                {/* Ikon */}
                <span className={`relative z-20 transition-colors duration-300 ${isActive ? 'text-[#00f2fe]' : 'text-gray-400 hover:text-white'}`}>
                  {item.icon}
                </span>
              </button>
            );
          })}
        </LayoutGroup>

        <div className="w-[1px] h-6 bg-gray-700 mx-1 z-10"></div>

        {/* Tombol Ganti Bahasa */}
        <button
          onClick={() => {
            playClickSfx();
            setLanguage(language === 'ID' ? 'EN' : 'ID');
          }}
          onMouseEnter={playClickSfx}
          className="relative w-12 h-10 rounded-full flex items-center justify-center text-gray-300 hover:text-[#00f2fe] hover:bg-gray-800/60 transition-all duration-300 font-bold text-xs flex-col z-10"
          title="Toggle Language"
        >
          <Globe size={14} className="mb-0.5" />
          <span className="text-[9px]">{language}</span>
        </button>

      </div>
    </motion.div>
  );
}