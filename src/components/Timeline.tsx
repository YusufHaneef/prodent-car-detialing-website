import { motion } from 'motion/react';
import { PhoneCall, Search, Sparkles, CheckCircle2, Key } from 'lucide-react';

const steps = [
  {
    title: 'Consultation',
    description: 'We discuss your goals, assess your vehicle, and recommend the optimal detailing package.',
    icon: PhoneCall,
  },
  {
    title: 'Inspection',
    description: 'Under specialized lighting, we measure paint thickness and identify every imperfection.',
    icon: Search,
  },
  {
    title: 'Detailing',
    description: 'Our master technicians execute the selected services with surgical precision.',
    icon: Sparkles,
  },
  {
    title: 'Quality Check',
    description: 'A rigorous multi-point inspection ensures every centimeter meets our flawless standard.',
    icon: CheckCircle2,
  },
  {
    title: 'Delivery',
    description: 'We unveil your transformed vehicle and provide maintenance advice to preserve the finish.',
    icon: Key,
  },
];

export function Timeline() {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-[var(--color-brand)]" />
            <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
              Our Process
            </span>
            <div className="h-px w-12 bg-[var(--color-brand)]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            THE PATH TO PERFECTION
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line connecting steps */}
          <div className="absolute top-0 bottom-0 left-[28px] md:left-1/2 md:-translate-x-1/2 w-px bg-white/10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-16 last:mb-0 ${
                  isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                }`}
              >
                {/* Node */}
                <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-black border border-white/20 flex items-center justify-center z-10 text-[var(--color-brand)] shadow-[0_0_20px_rgba(230,0,0,0.2)]">
                  <Icon size={24} strokeWidth={1.5} />
                </div>

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16 md:text-right'}`}>
                  <div className="glass-card p-8 rounded-2xl relative group hover:border-[var(--color-brand)]/50 transition-colors duration-500">
                    <span className="absolute -top-4 -left-4 md:-top-6 md:-left-6 text-6xl md:text-8xl font-display font-bold text-white/5 select-none pointer-events-none">
                      0{index + 1}
                    </span>
                    <h3 className="text-2xl font-display font-bold mb-3 relative z-10">{step.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed relative z-10">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
