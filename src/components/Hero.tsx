import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black z-10" />
        <motion.div
          style={{ y: backgroundY }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-[120%] -top-[10%] relative"
        >
          <img
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Car Detailing"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </div>

      <div className="container relative z-20 mx-auto px-6 max-w-7xl pt-32 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-[var(--color-brand)]" />
            <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
              Dubai's Elite Detailing Studio
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8"
          >
            PERFECTION <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
              IS OUR PROMISE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl font-light leading-relaxed"
          >
            Elevate your vehicle's aesthetic with our premium detailing, paint correction, and ceramic coating services. Handcrafted care for luxury automotive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-dark)] transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.97] hover:shadow-[0_0_20px_rgba(230,0,0,0.4)] rounded-full font-medium tracking-wider uppercase flex items-center justify-center gap-3 group relative overflow-hidden"
            >
              <span className="relative z-10">Book Consultation</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
            
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white hover:bg-white/5 transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.97] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] rounded-full font-medium tracking-wider uppercase flex items-center justify-center gap-3"
            >
              Explore Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 right-6 lg:right-12 z-20 hidden md:block"
      >
        <div className="glass-card p-6 rounded-2xl flex items-center gap-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-[var(--color-brand)] mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span className="text-2xl font-bold font-display">4.9/5</span>
            <span className="text-xs text-white/50 uppercase tracking-widest">Based on 500+ reviews</span>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-2xl font-bold font-display">10+</span>
            <span className="text-xs text-white/50 uppercase tracking-widest">Years Experience</span>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll</span>
        <div className="w-px h-16 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 64] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[var(--color-brand)]"
          />
        </div>
      </motion.div>
    </section>
  );
}
