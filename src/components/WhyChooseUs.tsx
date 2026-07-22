import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Award, Clock, ThumbsUp, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'Elite Craftsmanship',
    description: 'Our certified technicians treat every vehicle as a masterpiece, utilizing industry-leading techniques.',
    icon: Award,
  },
  {
    title: 'Time Precision',
    description: 'We value your time. Our workflow is optimized to deliver flawless results within the promised timeframe.',
    icon: Clock,
  },
  {
    title: 'Premium Products',
    description: 'We exclusively use the highest tier of detailing products and ceramic coatings available globally.',
    icon: ShieldCheck,
  },
  {
    title: 'Satisfaction Guaranteed',
    description: 'We do not compromise. Your complete satisfaction with the final result is our absolute priority.',
    icon: ThumbsUp,
  },
];

export function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} id="why-us" className="py-32 bg-black relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury background" 
          className="w-full h-[150%] object-cover object-center -mt-[25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </motion.div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-12 bg-[var(--color-brand)]" />
              <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
                The ProDent Advantage
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 leading-[1.1]"
            >
              EXCELLENCE IN EVERY DETAIL
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/60 text-lg font-light leading-relaxed mb-12 max-w-xl"
            >
              We are not just a car wash. We are a luxury automotive detailing studio dedicated to the preservation and enhancement of fine automobiles. Our obsession with perfection sets us apart.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-3 border-b border-white pb-2 font-display uppercase tracking-widest text-sm hover:text-[var(--color-brand)] hover:border-[var(--color-brand)] transition-colors group"
              >
                <span>Discover our process</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="glass-card p-8 rounded-2xl group hover:bg-white/5 transition-colors duration-500"
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--color-brand)]/10 text-[var(--color-brand)] flex items-center justify-center mb-6 group-hover:bg-[var(--color-brand)] group-hover:text-white transition-colors duration-300">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-4">{feature.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
