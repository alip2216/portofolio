import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { playClickSfx } from '../utils/sound';

export default function ContactModal({ language = 'EN' }) {
  
  const t = {
    ID: {
      title: "MARI BERKOLABORASI",
      subtitle: "Punya proyek di pikiran atau sekadar ingin menyapa? Kotak masuk saya selalu terbuka.",
      nameLabel: "NAMA",
      namePlaceholder: "Nama Anda",
      emailLabel: "EMAIL",
      emailPlaceholder: "email@contoh.com",
      messageLabel: "PESAN",
      messagePlaceholder: "Ceritakan tentang proyek Anda...",
      sendBtn: "KIRIM PESAN",
      role: "CREATIVE DEVELOPER"
    },
    EN: {
      title: "LET'S COLLABORATE",
      subtitle: "Have a project in mind or just want to say hi? My inbox is always open.",
      nameLabel: "NAME",
      namePlaceholder: "Your Name",
      emailLabel: "EMAIL",
      emailPlaceholder: "email@example.com",
      messageLabel: "MESSAGE",
      messagePlaceholder: "Tell me about your project...",
      sendBtn: "SEND MESSAGE",
      role: "CREATIVE DEVELOPER"
    }
  }[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    playClickSfx();
    alert(language === 'ID' ? 'Pesan berhasil dikirim!' : 'Message sent successfully!');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-full flex flex-col items-center justify-center px-6 md:px-20 lg:px-32 xl:px-40 font-cyber z-10"
    >
      <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
        
        {/* Left Side: Form */}
        <div className="w-full lg:w-[55%] flex flex-col">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-wider uppercase">
            {t.title}
          </h1>
          <p className="text-gray-400 mb-10 max-w-lg text-sm md:text-base leading-relaxed">
            {t.subtitle}
          </p>

          <div className="bg-[#050b14]/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 md:p-8">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col gap-2 w-full">
                  <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t.nameLabel}</label>
                  <input 
                    type="text" 
                    required
                    className="bg-transparent border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.1)] transition-all" 
                    placeholder={t.namePlaceholder} 
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t.emailLabel}</label>
                  <input 
                    type="email" 
                    required
                    className="bg-transparent border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.1)] transition-all" 
                    placeholder={t.emailPlaceholder} 
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t.messageLabel}</label>
                <textarea 
                  required
                  rows="5" 
                  className="bg-transparent border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.1)] transition-all resize-none" 
                  placeholder={t.messagePlaceholder}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                onMouseEnter={playClickSfx}
                className="mt-2 bg-[#00e5ff] hover:bg-white text-black font-bold uppercase tracking-widest p-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300"
              >
                {t.sendBtn} <Send size={16} className="-mt-0.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Branding Card */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end perspective-1000">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotateY: 0,
              y: [0, -10, 0] 
            }}
            transition={{ 
              duration: 0.8, 
              ease: "easeOut",
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            whileHover={{ 
              scale: 1.02,
              rotateY: 5,
              rotateX: 2,
              boxShadow: "0 0 100px rgba(0,242,254,0.15)" 
            }}
            className="w-[320px] h-[480px] rounded-[40px] bg-gradient-to-b from-[#00f2fe]/10 via-[#050b14] to-[#050b14] border border-white/5 relative flex flex-col items-center justify-center shadow-[0_0_80px_rgba(0,242,254,0.05)] overflow-hidden"
          >
            {/* Animated scanning line */}
            <motion.div 
              animate={{ y: ['-100%', '500%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00f2fe]/50 to-transparent z-0 opacity-50"
            />

            <h2 className="text-3xl font-bold text-white mb-4 z-10 tracking-widest text-center px-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#00f2fe]/70">
                Alif Amunawwar
              </span>
            </h2>
            
            <div className="flex items-center gap-4 mb-8 z-10 w-full px-12">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ delay: 0.5, duration: 0.8 }}
                 className="h-[1px] bg-white/20 flex-1"
               />
               <motion.div 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 transition={{ delay: 1, duration: 0.3 }}
                 className="h-[2px] w-12 bg-[#00f2fe] shadow-[0_0_10px_#00f2fe]"
               />
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ delay: 0.5, duration: 0.8 }}
                 className="h-[1px] bg-white/20 flex-1"
               />
            </div>

            <p className="text-[#00f2fe] text-[10px] md:text-xs uppercase tracking-[0.25em] font-bold z-10">{t.role}</p>
            
            {/* Subtle glow effect behind text */}
            <motion.div 
              animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
            >
               <div className="w-64 h-64 bg-[#00f2fe]/10 blur-[60px] rounded-full"></div>
            </motion.div>
            
            {/* Top gradient highlight */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#00f2fe]/20 to-transparent opacity-50 z-0 pointer-events-none"></div>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
