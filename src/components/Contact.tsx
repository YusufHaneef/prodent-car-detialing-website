import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#050505] relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-brand)]/5 to-transparent blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-12 bg-[var(--color-brand)]" />
              <span className="uppercase tracking-[0.2em] text-sm text-[var(--color-brand)] font-semibold">
                Get In Touch
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 leading-[1.1]"
            >
              BOOK YOUR <br />
              APPOINTMENT
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/60 font-light leading-relaxed mb-12 max-w-md"
            >
              Ready to elevate your vehicle? Contact us to schedule a consultation or book your detailing service.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand)] shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Studio Location</h4>
                  <p className="text-white/60 font-light">Al Quoz Industrial Area 3<br />Dubai, UAE</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand)] shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Direct Line</h4>
                  <p className="text-white/60 font-light">+971 50 123 4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand)] shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Email</h4>
                  <p className="text-white/60 font-light">info@prodent.ae</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand)] shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">Operating Hours</h4>
                  <p className="text-white/60 font-light">Mon - Sat: 9:00 AM - 7:00 PM<br />Sunday: Closed</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
          >
            <form className="glass-card p-8 md:p-12 rounded-3xl space-y-6" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-2xl font-display font-bold mb-8">Send a Message</h3>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-medium ml-4">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-black/40 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-medium ml-4">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-black/40 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-medium ml-4">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+971 50 000 0000"
                  className="w-full bg-black/40 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-medium ml-4">Service of Interest</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-full px-6 py-4 text-white appearance-none focus:outline-none focus:border-[var(--color-brand)] transition-colors">
                  <option className="bg-[#111]">Paint Correction</option>
                  <option className="bg-[#111]">Ceramic Coating</option>
                  <option className="bg-[#111]">PPF</option>
                  <option className="bg-[#111]">Full Detail</option>
                </select>
              </div>

              <div className="space-y-2 pt-4">
                <button 
                  type="submit"
                  className="w-full py-4 bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-dark)] transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.97] hover:shadow-[0_0_20px_rgba(230,0,0,0.4)] rounded-full font-medium tracking-widest uppercase"
                >
                  Request Quote
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
