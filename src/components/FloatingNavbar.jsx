import { motion, LayoutGroup } from 'framer-motion';
import { Home, Briefcase, User, Mail, Globe, Video, Palette, Zap, Award } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function FloatingNavbar({ activeSection, setActiveSection, language, setLanguage }) {
  // Sesuai dengan ikon di referensi gambar
  const navItems = [
    { icon: <Home size={18} />, label: 'Home', id: 'home' },
    { icon: <Briefcase size={18} />, label: 'Projects', id: 'projects' },
    { icon: <User size={18} />, label: 'About', id: 'about' },
    { icon: <Award size={18} />, label: 'Certificates', id: 'certificates' },
    { icon: <Mail size={18} />, label: 'Contact', id: 'contact' },
    { icon: <GithubIcon size={18} />, label: 'GitHub', href: 'https://github.com/alip2216' },
    { icon: <InstagramIcon size={18} />, label: 'Instagram', href: 'https://instagram.com/alfanwwar_' },
  ];

  const handleNavClick = (id) => {
    playClickSfx();
    // Cegah error jika section belum ada
    if (['home', 'projects', 'about', 'certificates', 'contact'].includes(id)) {
      setActiveSection(id);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
      className="fixed top-1/2 left-6 -translate-y-1/2 z-50 flex flex-col gap-4 items-center"
    >
      {/* Top Toggle Button (Language / Theme) */}
      <button
        onClick={() => {
          playClickSfx();
          setLanguage(language === 'ID' ? 'EN' : 'ID');
        }}
        onMouseEnter={playClickSfx}
        className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 hover:border-[#00f2fe]/50 rounded-2xl w-12 h-12 flex flex-col items-center justify-center text-gray-400 hover:text-[#00f2fe] shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 group z-10"
        title="Toggle Language"
      >
        <Globe size={16} className="mb-0.5 group-hover:animate-spin-slow" />
        <span className="text-[8px] font-bold tracking-widest">{language}</span>
      </button>

      {/* Main Sidebar Container */}
      <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] py-4 px-2 shadow-[0_0_20px_rgba(0,0,0,0.5)] flex flex-col items-center gap-3 relative group">
        <div className="absolute inset-0 bg-[#00f2fe]/5 blur-[20px] rounded-[2rem] pointer-events-none"></div>

        {/* LayoutGroup Memastikan Animasi Shared Layout Berjalan Mulus */}
        <LayoutGroup>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return item.href ? (
              <a
                key={item.label} 
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playClickSfx}
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-[#00f2fe] hover:bg-[#00f2fe]/10 transition-all duration-300 group/icon cursor-pointer z-10"
                title={item.label}
              >
                {item.icon}
              </a>
            ) : (
              <button
                key={item.id} 
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={playClickSfx}
                className="relative w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 group/icon cursor-pointer z-10"
                title={item.label}
              >
                {/* Lingkaran Sorotan Menggeser */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    className="absolute inset-0 bg-[#00f2fe]/10 border border-[#00f2fe]/50 rounded-full shadow-[0_0_15px_rgba(0,242,254,0.2)]"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30
                    }}
                  />
                )}

                {/* Ikon */}
                <span className={`relative z-20 transition-all duration-300 ${isActive ? 'text-[#00f2fe] drop-shadow-[0_0_5px_rgba(0,242,254,0.8)]' : 'text-gray-400 hover:text-white'}`}>
                  {item.icon}
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>
    </motion.div>
  );
}