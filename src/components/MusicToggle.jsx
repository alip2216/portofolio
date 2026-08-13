import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Play, Pause, SkipBack, SkipForward, ChevronDown, X } from 'lucide-react';

export default function MusicPlayer() {
  // viewState mengatur tampilan apa yang sedang aktif: 'toggle', 'list', atau 'player'
  const [viewState, setViewState] = useState('toggle'); 
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Daftar musik yang Anda sediakan
  const playlist = [
    { title: 'Menantang Rasi Bintang', artist: 'FSTVLST', src: '/fstvlst.mp3' },
    { title: '33x', artist: 'Perunggu', src: '/perunggu.mp3' },
    { title: 'Virus', artist: 'Slank', src: '/slank.mp3' }
  ];

  // State untuk menyimpan lagu apa yang sedang dipilih (default lagu pertama)
  const [activeSong, setActiveSong] = useState(playlist[0]);
  
  // Ref untuk elemen audio HTML
  const audioRef = useRef(null);

  // Effect untuk mengontrol pemutaran audio
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, activeSong]);

  // Fungsi ketika sebuah lagu di klik dari daftar
  const playSong = (song) => {
    setActiveSong(song);
    setViewState('player'); // Pindah ke tampilan widget penuh
    setIsPlaying(true);     // Otomatis play
  };

  // Fungsi untuk lagu selanjutnya
  const handleNext = () => {
    const currentIndex = playlist.findIndex(s => s.src === activeSong.src);
    const nextIndex = (currentIndex + 1) % playlist.length;
    playSong(playlist[nextIndex]);
  };

  // Fungsi untuk lagu sebelumnya
  const handlePrev = () => {
    const currentIndex = playlist.findIndex(s => s.src === activeSong.src);
    const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    playSong(playlist[prevIndex]);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {/* AnimatePresence memungkinkan elemen keluar dengan animasi saat dihapus dari layar */}
      <AnimatePresence mode="wait">
        
        {/* ==============================
            TAHAP 1: TOMBOL TOGGLE AWAL
            ============================== */}
        {viewState === 'toggle' && (
          <motion.button
            key="toggle"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setViewState('list')}
            className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-[#00f2fe] text-[#00f2fe] flex items-center justify-center hover:bg-[#00f2fe] hover:text-[#0a0a0a] transition-all shadow-[0_0_15px_rgba(0,242,254,0.3)] cursor-pointer"
          >
            <Music size={20} />
          </motion.button>
        )}

        {/* ==============================
            TAHAP 2: DAFTAR MUSIK (LIST)
            ============================== */}
        {viewState === 'list' && (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-[#0a0a0a]/90 backdrop-blur-md border border-gray-800 rounded-xl p-4 w-64 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-2">
              <span className="text-[10px] text-gray-400 font-cyber tracking-[0.2em] uppercase">Select Track</span>
              <button onClick={() => setViewState('toggle')} className="text-gray-500 hover:text-white transition-colors cursor-pointer">
                <X size={16} />
              </button>
            </div>
            
            <div className="flex flex-col gap-2">
              {playlist.map((song, idx) => (
                <button
                  key={idx}
                  onClick={() => playSong(song)}
                  className="text-left px-3 py-2 rounded-lg hover:bg-gray-800/60 transition-colors group cursor-pointer border border-transparent hover:border-gray-700 flex justify-between items-center"
                >
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 group-hover:text-[#00f2fe] transition-colors">{song.title}</h4>
                    <p className="text-xs text-gray-500">{song.artist}</p>
                  </div>
                  <Play size={14} className="text-gray-600 group-hover:text-[#00f2fe] opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ==============================
            TAHAP 3: WIDGET PLAYER PENUH
            ============================== */}
        {viewState === 'player' && (
          <motion.div
            key="player"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="relative bg-[#0a0a0a]/80 backdrop-blur-md border border-gray-800 rounded-2xl p-5 w-[280px] shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden group"
          >
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#00f2fe]/20 blur-[30px] rounded-full pointer-events-none transition-opacity duration-500 group-hover:bg-[#00f2fe]/30"></div>

            <div className="flex items-center justify-between mb-5">
              <span className="text-[9px] text-gray-400 tracking-[0.2em] uppercase font-cyber font-bold">
                Now Playing ✦
              </span>
              {/* Tombol ChevronDown untuk me-minimize kembali ke toggle awal */}
              <button onClick={() => setViewState('toggle')} className="text-gray-500 hover:text-white transition-colors cursor-pointer">
                <ChevronDown size={16} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-10 h-10 rounded-lg bg-gray-800/60 border border-gray-700/50 flex items-center justify-center shadow-inner relative overflow-hidden">
                <Music size={16} className="text-[#00f2fe] relative z-10" />
                {/* Efek denyut biru di belakang ikon saat musik menyala */}
                {isPlaying && <div className="absolute inset-0 bg-[#00f2fe]/20 animate-pulse"></div>}
              </div>
              <div className="flex-1">
                {/* Data lagu yang tampil mengambil dari activeSong */}
                <h4 className="text-sm font-bold text-white tracking-wide mb-1">{activeSong.title}</h4>
                <p className="text-[11px] text-gray-400 tracking-wider">{activeSong.artist}</p>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 relative z-10">
              <button onClick={handlePrev} className="text-gray-500 hover:text-white transition-colors cursor-pointer">
                <SkipBack size={18} />
              </button>
              
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 rounded-full bg-[#00f2fe] flex items-center justify-center text-[#0a0a0a] hover:scale-105 hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all cursor-pointer"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
              </button>
              
              <button onClick={handleNext} className="text-gray-500 hover:text-white transition-colors cursor-pointer relative">
                <SkipForward size={18} />
                <span className="absolute -bottom-2 -right-2 text-[10px] text-gray-400 group-hover:text-[#00f2fe] transition-colors">+</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio element ditempatkan di LUAR kondisi viewState agar musik tetap berjalan saat widget ditutup */}
      <audio 
        ref={audioRef} 
        src={activeSong.src} 
        onEnded={handleNext} 
      />
    </div>
  );
}