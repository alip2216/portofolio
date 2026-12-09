import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ExternalLink, Server } from 'lucide-react';

// Ikon Github Kustom (karena dihapus dari versi terbaru lucide-react)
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

export default function ProjectsModal({ language = 'EN' }) {
  const [activeTab, setActiveTab] = useState('live'); // 'live' | 'github'

  // Kamus Terjemahan
  const t = {
    ID: {
      title: "PROYEK PENGEMBANGAN",
      subtitle: "Tempat di mana kode bertemu kreativitas. Kumpulan karya profesional dan eksperimental saya.",
      tabLive: "LIVE PRODUCTION",
      tabGithub: "GITHUB REPOS",
      btnGithub: "LIHAT SEMUA DI GITHUB",
      visit: "Kunjungi Web",
      githubSource: "Lihat Kode"
    },
    EN: {
      title: "DEVELOPMENT PROJECTS",
      subtitle: "Where code meets creativity. A selection of my professional and experimental engineering works.",
      tabLive: "LIVE PRODUCTION",
      tabGithub: "GITHUB REPOS",
      btnGithub: "SEE MORE ON GITHUB",
      visit: "Visit Live",
      githubSource: "Source Code"
    }
  }[language];

  // Data Proyek Live (Membutuhkan gambar screenshot)
  const liveProjects = [
    {
      title: "NadiGizi",
      desc: {
        ID: "Aplikasi ERP modern untuk memantau operasional Yayasan dan seluruh Dapur SPPG dalam satu dasbor secara real-time.",
        EN: "Modern ERP application to monitor Foundation operations and all SPPG Kitchens in a single real-time dashboard."
      },
      tech: ["Laravel", "React", "MySQL", "Tailwind CSS"],
      link: "https://nadigizi.com",
      image: "/nadigizi-preview.png"
    },
    {
      title: "Rumah Cipta Inovasi Digital",
      desc: {
        ID: "Website Company Profile elegan yang menyediakan berbagai solusi inovatif terintegrasi untuk kebutuhan digital perusahaan.",
        EN: "An elegant Company Profile website providing integrated innovative solutions for corporate digital needs."
      },
      tech: ["Laravel", "Bootstrap", "MySQL"],
      link: "https://rcid.co.id",
      image: "/rcid-preview.png"
    }
  ];

  // Data Proyek Open Source / GitHub
  const githubProjects = [
    {
      title: "AfsanKlinik",
      desc: {
        ID: "Sistem informasi manajemen klinik berbasis Laravel (Blade) untuk mengelola data operasional dan pasien.",
        EN: "A clinic management information system based on Laravel (Blade) to manage operational and patient data."
      },
      tech: ["LARAVEL", "BLADE", "PHP", "MYSQL"],
      github: "https://github.com/alip2216/AfsanKlinik",
      demo: "#"
    },
    {
      title: "Smart-Learning-backend",
      desc: {
        ID: "Backend API (RESTful) tangguh yang dibangun menggunakan Laravel untuk aplikasi pembelajaran cerdas lintas platform.",
        EN: "Robust RESTful Backend API built using Laravel for a cross-platform smart learning application."
      },
      tech: ["LARAVEL", "PHP", "REST API", "MYSQL"],
      github: "https://github.com/alip2216/Smart-Learning-backend",
      demo: "#"
    },
    {
      title: "portofolio",
      desc: {
        ID: "Source code interaktif untuk website portofolio pribadi ini, dibangun dengan React dan efek animasi modern.",
        EN: "Interactive source code for this personal portfolio website, built with React and modern animation effects."
      },
      tech: ["REACT", "JAVASCRIPT", "TAILWIND CSS", "VITE"],
      github: "https://github.com/alip2216/portofolio",
      demo: "https://alifamunawwar.com"
    },
    {
      title: "template-dashboard-admin",
      desc: {
        ID: "Template antarmuka admin dashboard modern dan responsif yang dirancang menggunakan SCSS murni.",
        EN: "A modern and responsive admin dashboard interface template styled beautifully using pure SCSS."
      },
      tech: ["SCSS", "HTML", "CSS", "UI/UX"],
      github: "https://github.com/alip2216/template-dashboard-admin",
      demo: "#"
    },
    {
      title: "Smart-Learning-flutter",
      desc: {
        ID: "Aplikasi mobile lintas platform untuk pembelajaran cerdas dan interaktif yang dibangun menggunakan Flutter.",
        EN: "A cross-platform smart mobile application for interactive learning built using Flutter."
      },
      tech: ["DART", "FLUTTER", "MOBILE APP"],
      github: "https://github.com/alip2216/Smart-Learning-flutter",
      demo: "#"
    },
    {
      title: "sikahil-Bootcamp",
      desc: {
        ID: "Platform pelaporan dan pelacakan kendaraan hilang. Merupakan proyek yang berhasil meraih Juara 2 di kompetisi Bootcamp.",
        EN: "A lost vehicle reporting and tracking platform. A project that successfully won 2nd place in a Bootcamp competition."
      },
      tech: ["PHP", "LARAVEL", "MYSQL"],
      github: "https://github.com/alip2216/sikahil-Bootcamp",
      demo: "#"
    },
    {
      title: "afsan-mobile",
      desc: {
        ID: "Aplikasi mobile pendamping untuk sistem Afsan Klinik, memungkinkan manajemen pasien yang praktis melalui smartphone.",
        EN: "Companion mobile app for the Afsan Clinic system, enabling practical patient management via smartphone."
      },
      tech: ["DART", "FLUTTER", "REST API"],
      github: "https://github.com/alip2216/afsan-mobile",
      demo: "#"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-full flex flex-col items-center justify-start pt-32 px-4 overflow-y-auto pb-20 font-cyber"
    >
      <div className="max-w-5xl w-full">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wider mb-4">
              {t.title}
            </h1>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          
          {/* Custom Toggle Buttons */}
          <div className="flex items-center bg-[#050b14] border border-gray-800 rounded-full p-1 shadow-lg shrink-0">
            <button 
              onClick={() => setActiveTab('live')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-bold tracking-widest transition-all ${
                activeTab === 'live' 
                  ? 'bg-[#00f2fe] text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Server size={14} /> {t.tabLive}
            </button>
            <button 
              onClick={() => setActiveTab('github')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-bold tracking-widest transition-all ${
                activeTab === 'github' 
                  ? 'bg-[#00f2fe] text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <GithubIcon size={14} /> {t.tabGithub}
            </button>
          </div>
        </div>

        {/* Content Area dengan Animasi Transisi */}
        <AnimatePresence mode="wait">
          {activeTab === 'live' ? (
            
            // --- LIVE PRODUCTION GRID ---
            <motion.div 
              key="live"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
            >
              {liveProjects.map((project, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="bg-[#080d16] border border-gray-800/80 hover:border-[#00f2fe]/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group shadow-2xl"
                >
                  {/* Thumbnail Image */}
                  <div className="h-56 w-full bg-[#050b14] relative overflow-hidden border-b border-gray-800/50 group-hover:border-[#00f2fe]/30 transition-colors">
                    {/* Fallback pattern jika gambar belum ada */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00f2fe] to-transparent bg-[length:10px_10px]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #00f2fe 1px, transparent 0)' }}></div>
                    
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-top opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 relative z-10"
                      onError={(e) => { e.target.style.display = 'none'; }} // Sembunyikan img tag jika gambar tidak ditemukan
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-[#080d16]/40 to-transparent opacity-90 z-20" />
                    
                    {/* Tombol Kunjungi Web */}
                    <div className="absolute top-4 right-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#00f2fe] text-black px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-white transition-colors">
                        <ExternalLink size={12} /> {t.visit}
                      </a>
                    </div>
                  </div>

                  {/* Konten Kartu */}
                  <div className="p-8 flex-grow flex flex-col justify-between relative z-30 -mt-8">
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-[#00f2fe] transition-colors mb-3 drop-shadow-md">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                        {project.desc[language]}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className="text-[10px] font-medium text-[#00f2fe] bg-[#00f2fe]/10 border border-[#00f2fe]/20 px-3 py-1.5 rounded-full uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          ) : (

            // --- GITHUB REPOS GRID ---
            <motion.div 
              key="github"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
            >
              {githubProjects.map((project, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-[#080d16] border border-gray-800/80 hover:border-[#00f2fe]/40 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group shadow-lg"
                >
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <h3 className="text-2xl font-bold text-white group-hover:text-[#00f2fe] transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-4 text-gray-500">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#00f2fe] transition-colors cursor-pointer" title={t.githubSource}>
                          <GithubIcon size={20} />
                        </a>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hover:text-[#00f2fe] transition-colors cursor-pointer" title={t.visit}>
                          <Eye size={20} />
                        </a>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-12 leading-relaxed">
                      {project.desc[language]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-[10px] font-medium text-[#00f2fe] bg-[#00f2fe]/10 border border-[#00f2fe]/20 px-3 py-1.5 rounded-full uppercase tracking-wider">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

          )}
        </AnimatePresence>

        {/* Bottom Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center"
        >
          <a 
            href="https://github.com/alip2216" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#031d22] hover:bg-[#00f2fe]/20 border border-[#00f2fe]/30 text-white hover:text-[#00f2fe] px-8 py-4 rounded-full text-[11px] font-bold tracking-widest transition-all hover:scale-105 cursor-pointer"
          >
            <GithubIcon size={16} /> {t.btnGithub}
          </a>
        </motion.div>

      </div>
    </motion.div>
  );
}