import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

export default function CertificatesModal({ language = 'EN' }) {
  // Kamus Terjemahan
  const t = {
    ID: {
      title: "PENGHARGAAN & SERTIFIKASI",
      subtitle: "Kumpulan e-sertifikat dan penghargaan dari berbagai bootcamp, kursus, dan kompetisi.",
      viewCert: "Lihat Sertifikat"
    },
    EN: {
      title: "AWARDS & CERTIFICATIONS",
      subtitle: "A collection of e-certificates and awards from various bootcamps, courses, and competitions.",
      viewCert: "View Certificate"
    }
  }[language];

  // Data Sertifikat (Bisa ditambahkan atau diubah nanti)
  const certificates = [
    {
      title: "Juara 2 Sikahil Bootcamp",
      issuer: "Bootcamp Penyelenggara",
      date: "2023",
      image: "/HKI.png", // Isi dengan path/url gambar sertifikat
      link: "#" // Isi dengan link verifikasi jika ada
    },
    {
      title: "Peserta Rework Academy's ",
      issuer: "Cyber Security",
      date: "2026",
      image: "/cyber.png", 
      link: "#"
    },
    {
      title: "Peserta Kompetisi Inovasi Digital",
      issuer: "Universitas/Organisasi",
      date: "2024",
      image: "",
      link: "#"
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
            <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-3">
              <Award className="text-[#00f2fe]" size={36} /> {t.title}
            </h1>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Certificates Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-[#080d16] border border-gray-800/80 hover:border-[#00f2fe]/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group shadow-2xl relative"
            >
              {/* Thumbnail Image */}
              <div className="h-48 w-full bg-[#050b14] relative overflow-hidden border-b border-gray-800/50 group-hover:border-[#00f2fe]/30 transition-colors flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00f2fe] to-transparent bg-[length:10px_10px]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #00f2fe 1px, transparent 0)' }}></div>
                
                {cert.image ? (
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 relative z-10"
                    onError={(e) => { 
                      e.target.onerror = null; 
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }} 
                  />
                ) : null}
                
                {/* Fallback Icon jika gambar kosong atau error */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-0 text-gray-700 group-hover:text-[#00f2fe]/50 transition-colors" style={{ display: cert.image ? 'none' : 'flex' }}>
                   <Award size={48} className="mb-2" />
                   <span className="text-[10px] tracking-widest uppercase font-bold opacity-50">Sertifikat</span>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-transparent to-transparent opacity-90 z-20" />
                
                {/* Tombol Kunjungi Web */}
                {cert.link && cert.link !== "#" && (
                  <div className="absolute top-4 right-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#00f2fe] text-black px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-white transition-colors">
                      <ExternalLink size={12} /> {t.viewCert}
                    </a>
                  </div>
                )}
              </div>

              {/* Konten Kartu */}
              <div className="p-6 flex-grow flex flex-col justify-between relative z-30 bg-gradient-to-b from-[#080d16]/0 to-[#080d16]">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00f2fe] transition-colors mb-3 drop-shadow-md leading-tight">
                    {cert.title}
                  </h3>
                  <div className="flex justify-between items-center text-sm text-gray-400 mt-auto">
                    <span className="font-medium text-gray-300 truncate pr-2" title={cert.issuer}>{cert.issuer}</span>
                    <span className="bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 px-2 py-1 rounded text-[10px] font-bold tracking-wider shrink-0">{cert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.div>
  );
}
