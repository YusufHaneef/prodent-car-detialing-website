import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { label: 'Vehicles Detailed', value: 2500, suffix: '+' },
  { label: 'Years Experience', value: 10, suffix: '+' },
  { label: 'Happy Customers', value: 2000, suffix: '+' },
  { label: '5-Star Reviews', value: 500, suffix: '+' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing out cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        setCount(Math.floor(easeOut * value));

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    }
  }, [inView, value]);

  return (
    <span ref={ref} className="text-5xl md:text-6xl font-display font-bold text-white">
      {count}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-brand)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <span className="mt-4 text-sm uppercase tracking-[0.2em] text-white/50 font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
