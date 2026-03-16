import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden bg-[#020205]">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-50" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="flex flex-col items-center text-center space-y-12">
          {/* Main Identity Group */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
            {/* Logo (Left) */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, x: -100, rotate: -10 }}
              animate={{ 
                scale: 1, 
                opacity: 1, 
                x: 0, 
                rotate: 0,
                y: [0, -20, 0] // Floating effect
              }}
              transition={{ 
                x: { type: "spring", stiffness: 100, damping: 20 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                delay: 0.1
              }}
              className="relative shrink-0"
            >
              <img src="/logo_fc.png" alt="FLIX CODER Brand" className="w-40 h-40 md:w-64 md:h-64 object-contain drop-shadow-[0_0_50px_rgba(59,130,246,0.3)]" />
              <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full -z-10" />
            </motion.div>

            {/* Brand Name (Center) */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center text-center px-4"
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white uppercase italic whitespace-nowrap">
                <span className="text-primary italic-none">F</span>LIX <span className="text-secondary">C</span>ODER
              </h1>
              <div className="mt-2 w-full h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent" />
              <p className="mt-4 text-[10px] md:text-sm uppercase tracking-[0.5em] font-black text-zinc-400">
                Innovative Solutions & Creative Development
              </p>
            </motion.div>

            {/* Personal Image (Right) */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, x: 100, rotate: 10 }}
              animate={{ 
                scale: 1, 
                opacity: 1, 
                x: 0, 
                rotate: 0,
                y: [0, 20, 0] // Floating effect (reverse)
              }}
              transition={{ 
                x: { type: "spring", stiffness: 100, damping: 20 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                delay: 0.2
              }}
              className="relative shrink-0"
            >
              <div className="relative group">
                {/* Advanced Tactical Frame */}
                <div className="w-48 h-64 md:w-72 md:h-96 rounded-[30px] p-1 glass-premium border border-white/10 overflow-hidden relative shadow-2xl transition-all duration-500 group-hover:border-secondary/50">
                  {/* Internal Glow Backdrop */}
                  <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent z-0" />
                  
                  {/* Image Container */}
                  <div className="w-full h-full relative z-10 rounded-[25px] overflow-hidden bg-black/40">
                    <img 
                      src="/port.png" 
                      alt="FLIX CODER Operator" 
                      className="w-full h-full object-contain transition-all duration-700 group-hover:scale-105" 
                    />
                    
                    {/* Tactical Overlays */}
                    <div className="absolute inset-0 pointer-events-none">
                      {/* Subtle scan line effect */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
                      
                      {/* Corner Accents */}
                      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-secondary/40" />
                      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
                    </div>
                  </div>

                  {/* Operator Tag */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] py-2 glass-premium border border-white/10 rounded-xl z-20 text-center backdrop-blur-xl">
                      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white">Abdelkarim Touairi</span>
                  </div>
                </div>

                {/* Outer Cinematic Glow */}
                <div className="absolute inset-0 bg-secondary/20 blur-[60px] rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center space-y-8"
          >
            <p className="max-w-3xl text-xl md:text-2xl text-zinc-400 font-medium leading-relaxed italic">
              "Transforming complex challenges into <span className="text-white font-bold">elegant digital masterpieces</span>."
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button className="btn-primary-cinematic px-10 py-4 flex items-center group overflow-hidden relative">
                <span className="relative z-10 flex items-center gap-3 font-black uppercase tracking-widest text-sm">
                  Explore Mastery <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <div className="flex items-center space-x-4">
                 <a href="#" className="p-4 glass rounded-[20px] hover:text-white transition-all hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"><Github size={24} /></a>
                 <a href="#" className="p-4 glass rounded-[20px] hover:text-white transition-all hover:border-secondary/50 hover:shadow-[0_0_20px_rgba(244,114,182,0.3)]"><Linkedin size={24} /></a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
