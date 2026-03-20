import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-emerald-900 pt-20">
      {/* Background Islamic Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="pattern-hex" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
             <path d="M50 0 L100 25 L100 75 L50 100 L0 75 L0 25 Z" fill="none" stroke="white" strokeWidth="1" />
             <circle cx="50" cy="50" r="10" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern-hex)" />
        </svg>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-gold-400 uppercase bg-white/5 border border-gold-500/30 rounded-full backdrop-blur-sm">
            Menyambut Idul Fitri 1447 H
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-8">
            Selamat Hari Raya <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600">
              Idul Fitri
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-emerald-50 mb-10 leading-relaxed font-light">
            Mari bersihkan hati, sucikan jiwa, dan saling memaafkan di hari yang penuh kemenangan ini. Semoga berkah Idul Fitri senantiasa menyertai kita semua.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#greeting"
              className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-emerald-950 text-lg font-bold rounded-2xl shadow-xl shadow-gold-500/20 transition-all flex items-center gap-2"
            >
              Kirim Ucapan
              <MousePointer2 size={20} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#about"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-lg font-semibold rounded-2xl border border-white/20 backdrop-blur-md transition-all"
            >
              Pelajari Makna
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Ornaments */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-40 -left-10 md:left-10 opacity-30 md:opacity-60 pointer-events-none"
      >
        <div className="w-32 h-32 md:w-48 md:h-48 border-4 border-gold-500 rounded-full opacity-20"></div>
      </motion.div>
      
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-20 -right-10 md:right-10 opacity-30 md:opacity-60 pointer-events-none"
      >
        <div className="w-40 h-40 md:w-56 md:h-56 border-4 border-emerald-400 rounded-3xl rotate-45 opacity-20"></div>
      </motion.div>

      {/* Moon / Lantern Mockup (SVG) */}
      <div className="absolute top-10 right-10 md:right-20 pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40 filter drop-shadow(0 0 10px rgba(251, 191, 36, 0.4))">
          <circle cx="50" cy="50" r="40" fill="#FBBF24" fillOpacity="0.2" />
          <path d="M70 30C70 30 50 20 40 40C30 60 50 80 50 80C50 80 30 70 20 50C10 30 30 10 30 10C30 10 50 20 70 30Z" fill="#FBBF24" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
