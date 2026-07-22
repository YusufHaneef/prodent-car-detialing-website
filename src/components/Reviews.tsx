import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Ahmed Al Maktoum',
    vehicle: 'Rolls Royce Phantom',
    text: 'The level of detail and perfection achieved by ProDent is unmatched in Dubai. My Phantom looks better than the day it left Goodwood. Truly a premium experience from start to finish.',
    rating: 5,
  },
  {
    name: 'Sarah Anderson',
    vehicle: 'Porsche 911 GT3',
    text: 'I brought my GT3 for full PPF and ceramic coating. The edges are completely invisible and the gloss is breathtaking. These guys are true artisans of their craft.',
    rating: 5,
  },
  {
    name: 'Faisal R.',
    vehicle: 'Lamborghini Urus',
    text: 'Professionalism at its finest. They removed scratches I thought would require a repaint. The interior detailing also brought back that factory-fresh leather scent.',
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-32 bg-black relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand)]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-[var(--color-brand)]" />
            <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
              Client Testimonials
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
            WORD OF MOUTH
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card p-10 rounded-2xl relative"
            >
              <Quote className="absolute top-8 right-8 text-white/5" size={80} />
              <div className="flex items-center gap-1 mb-6 text-[var(--color-brand)] relative z-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 font-light leading-relaxed mb-8 relative z-10">
                "{review.text}"
              </p>
              <div className="relative z-10 border-t border-white/10 pt-6">
                <h4 className="font-display font-semibold text-lg">{review.name}</h4>
                <p className="text-[var(--color-brand)] text-sm uppercase tracking-widest mt-1">
                  {review.vehicle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
