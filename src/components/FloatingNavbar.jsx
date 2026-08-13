import { motion } from 'framer-motion';
import { Home, Briefcase, User, Mail, Code, Camera } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

export default function FloatingNavbar({ onOpenProjects, onOpenAbout, onOpenContact }) {
  const navItems = [
    { icon: <Home size={18} />, label: 'Home', id: 'home' },
    { icon: <Briefcase size={18} />, label: 'Projects', action: onOpenProjects },
    { icon: <User size={18} />, label: 'About', action: onOpenAbout },
    { icon: <Mail size={18} />, label: 'Contact', action: onOpenContact },
    { icon: <Code size={18} />, label: 'GitHub', href: 'https://github.com/alip2216' },
    { icon: <Camera size={18} />, label: 'Instagram', href: 'https://instagram.com/alfanwwar_' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-gray-800 rounded-full px-4 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center gap-2 md:gap-3 relative group">
        <div className="absolute inset-0 bg-[#00f2fe]/10 blur-[20px] rounded-full pointer-events-none"></div>

        {navItems.map((item, index) => (
          item.href ? (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playClickSfx}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-[#00f2fe] hover:bg-gray-800/60 transition-all duration-300 group/icon cursor-pointer"
              title={item.label}
            >
              {item.icon}
            </a>
          ) : (
            <button
              key={index}
              onClick={() => {
                playClickSfx();
                if (item.action) item.action();
              }}
              onMouseEnter={playClickSfx}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-[#00f2fe] hover:bg-gray-800/60 transition-all duration-300 group/icon cursor-pointer"
              title={item.label}
            >
              {item.icon}
            </button>
          )
        ))}
      </div>
    </motion.div>
  );
}