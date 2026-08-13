import { motion } from 'framer-motion';
import { X, Send, Terminal } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

export default function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    playClickSfx();
    alert('Transmission sent successfully. Our servers have logged your encrypted message.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4 font-cyber">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-[#050b14] border border-[#00f2fe]/40 max-w-2xl w-full relative shadow-[0_0_50px_rgba(0,242,254,0.15)] rounded-xl"
      >
        <div className="sticky top-0 bg-[#050b14]/95 backdrop-blur border-b border-[#00f2fe]/30 px-6 py-4 flex items-center justify-between z-20 rounded-t-xl">
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-[#00f2fe]" />
            <span className="text-xs text-[#00f2fe] tracking-[0.2em] uppercase font-bold">Secure_Comm_Link // Let's Collaborate</span>
          </div>
          <button 
            onClick={() => { playClickSfx(); onClose(); }}
            className="text-gray-400 hover:text-[#00f2fe] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8 relative z-10">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-[#00f2fe] uppercase tracking-widest">Input // Name</label>
              <input type="text" required className="bg-[#0a1120] border border-[#00f2fe]/30 rounded p-2 text-white text-sm focus:outline-none focus:border-[#00f2fe] focus:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all" placeholder="Enter your identity..." />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-[#00f2fe] uppercase tracking-widest">Input // Email</label>
              <input type="email" required className="bg-[#0a1120] border border-[#00f2fe]/30 rounded p-2 text-white text-sm focus:outline-none focus:border-[#00f2fe] focus:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all" placeholder="Enter your transmission address..." />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-[#00f2fe] uppercase tracking-widest">Input // Message</label>
              <textarea required rows="4" className="bg-[#0a1120] border border-[#00f2fe]/30 rounded p-2 text-white text-sm focus:outline-none focus:border-[#00f2fe] focus:shadow-[0_0_10px_rgba(0,242,254,0.2)] transition-all resize-none" placeholder="Enter your encrypted message..."></textarea>
            </div>
            <button type="submit" onMouseEnter={playClickSfx} className="mt-4 bg-[#00f2fe]/10 border border-[#00f2fe] text-[#00f2fe] p-3 rounded font-bold uppercase tracking-widest hover:bg-[#00f2fe] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group">
              <Send size={16} className="group-hover:translate-x-1 transition-transform" /> Execute Transmission
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
