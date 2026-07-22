import { motion } from 'motion/react';
import { Sparkles, Shield, Droplets, Car, Sun, Wind, Settings, Eye } from 'lucide-react';
import { cn } from '../lib/utils';

const services = [
  {
    title: 'Paint Correction',
    description: 'Restore your vehicle\'s finish to factory perfection by removing swirls, scratches, and oxidation.',
    icon: Sparkles,
    image: 'https://prodent.ae/_ipx/w_3072&f_webp&q_20/bilder/Kratzer-repariert.jpeg',
  },
  {
    title: 'Ceramic Coating',
    description: 'Long-lasting nano-ceramic protection that repels water, dirt, and provides unparalleled gloss.',
    icon: Shield,
    image: 'https://prodent.ae/_ipx/w_640&f_webp&q_80/bilder/Service_box2.jpg',
  },
  {
    title: 'Interior Detailing',
    description: 'Deep cleaning and conditioning of all interior surfaces, restoring the luxurious feel of your cabin.',
    icon: Car,
    image: 'https://prodent.ae/_ipx/w_640&f_webp&q_80/bilder/Service_box3.jpg',
  },
  {
    title: 'Exterior Detailing',
    description: 'Meticulous hand wash, decontamination, and finishing to elevate your vehicle\'s exterior presence.',
    icon: Droplets,
    image: 'https://prodent.ae/_ipx/w_640&f_webp&q_80/bilder/Service_box1.jpg',
  },
  {
    title: 'Paint Protection Film',
    description: 'Invisible shield against rock chips and road debris with self-healing clear bra technology.',
    icon: Shield,
    image: 'https://prodent.ae/_ipx/w_640&f_webp&q_80/bilder/Service_box4.jpg',
  },
  {
    title: 'Window Tint',
    description: 'Premium ceramic window tinting for heat rejection, UV protection, and enhanced privacy.',
    icon: Sun,
    image: 'https://prodent.ae/_ipx/w_640&f_webp&q_80/bilder/Service_box5.jpg',
  },
  {
    title: 'Engine Bay',
    description: 'Safe and thorough degreasing and dressing of engine components for a showroom presentation.',
    icon: Settings,
    image: 'https://prodent.ae/_ipx/w_640&f_webp&q_80/bilder/Service_box6.jpg',
  },
  {
    title: 'Headlight Restoration',
    description: 'Clear up foggy or yellowed headlights to improve nighttime visibility and aesthetic appeal.',
    icon: Eye,
    image: 'https://prodent.ae/_ipx/_/./bilder/customer_voices.jpg',
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-black relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="h-px w-12 bg-[var(--color-brand)]" />
            <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
              Our Expertise
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-display font-bold max-w-2xl"
          >
            SIGNATURE SERVICES
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative h-[400px] rounded-2xl overflow-hidden cursor-none"
                data-cursor="view"
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black/90 transition-opacity duration-500 group-hover:opacity-80" />
                </div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-6 text-white group-hover:bg-[var(--color-brand)] group-hover:border-[var(--color-brand)] transition-colors duration-300">
                    <Icon size={24} />
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold mb-3 text-white">
                    {service.title}
                  </h3>
                  
                  <div className="overflow-hidden">
                    <p className="text-white/60 text-sm leading-relaxed transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      {service.description}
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
