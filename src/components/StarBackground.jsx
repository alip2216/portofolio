import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function StarBackground() {
  const [stars, setStars] = useState([]);
  const [shootingStars, setShootingStars] = useState([]);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // 1. Static and blinking stars with varied colors
    const generatedStars = Array.from({ length: 80 }).map(() => ({
      id: Math.random(),
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 2,
      color: Math.random() > 0.8 ? '#00f2fe' : Math.random() > 0.5 ? '#ffe600' : '#ffffff',
    }));
    setStars(generatedStars);

    // 2. Floating modern particles
    const generatedParticles = Array.from({ length: 20 }).map(() => ({
      id: Math.random(),
      left: Math.random() * 100,
      bottom: Math.random() * -20,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(generatedParticles);

    // 3. Falling meteors (shooting stars)
    const shootingInterval = setInterval(() => {
      const newShootingStar = {
        id: Date.now(),
        top: Math.random() * -20, // Start above the screen
        left: Math.random() * 100 + 20, // Start from right to fall left
        duration: Math.random() * 1 + 0.8,
        delay: Math.random() * 0.5,
      };
      setShootingStars((prev) => [...prev.slice(-6), newShootingStar]);
    }, 800);

    return () => clearInterval(shootingInterval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#050505]">
      
      {/* Ambient Space Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#00f2fe]/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[#7000ff]/10 blur-[150px] rounded-full"></div>

      {/* Cyberpunk Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #00f2fe 1px, transparent 1px),
            linear-gradient(to bottom, #00f2fe 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(3)',
          transformOrigin: 'top center',
        }}
      ></div>

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: `0 0 ${star.size * 2}px ${star.color}`,
          }}
          animate={{
            opacity: [0.1, 1, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#00f2fe] opacity-30 shadow-[0_0_10px_#00f2fe]"
          style={{
            left: `${particle.left}%`,
            bottom: `${particle.bottom}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={{
            y: [0, -1000],
            opacity: [0, 0.5, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Falling Meteors */}
      {shootingStars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute h-[2px] w-[120px] bg-gradient-to-l from-white via-[#00f2fe] to-transparent shadow-[0_0_15px_#00f2fe]"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
          }}
          initial={{ opacity: 0, x: 0, y: 0, rotate: -45 }}
          animate={{
            opacity: [0, 1, 0],
            x: [0, -1200],
            y: [0, 1200],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Horizon / Earth Wireframe Arc at the Bottom */}
      <div className="absolute -bottom-64 left-1/2 -translate-x-1/2 w-[1400px] h-[700px] rounded-t-full border-t border-[#00f2fe]/30 bg-gradient-to-t from-[#00f2fe]/10 to-transparent opacity-60">
        <div className="absolute inset-0 rounded-t-full" style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,242,254,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </div>
  );
}