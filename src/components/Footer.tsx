import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#020202] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[var(--color-brand)]/50 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-2 mb-6 group inline-flex">
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand)] flex items-center justify-center font-display font-bold text-xl text-white">
                P
              </div>
              <span className="font-display font-bold tracking-widest text-2xl uppercase group-hover:text-white/80 transition-colors">
                ProDent
              </span>
            </a>
            <p className="text-white/50 font-light leading-relaxed max-w-sm mb-8">
              Dubai's premier destination for luxury automotive detailing, paint correction, and ceramic coating services.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-[var(--color-brand)] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-[var(--color-brand)] transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-[var(--color-brand)] transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="font-display font-semibold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Paint Correction</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Ceramic Coating</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Paint Protection Film</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Interior Detailing</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Window Tint</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold mb-6 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">About Us</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Gallery</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Reviews</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">Contact</a></li>
              <li><a href="#" className="text-white/50 hover:text-[var(--color-brand)] transition-colors font-light">FAQ</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold mb-6 uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/50 hover:text-white transition-colors font-light">Privacy Policy</a></li>
              <li><a href="#" className="text-white/50 hover:text-white transition-colors font-light">Terms of Service</a></li>
              <li><a href="#" className="text-white/50 hover:text-white transition-colors font-light">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} ProDent UAE. All rights reserved.
          </p>
          <div className="text-white/40 text-sm font-light">
            Designed for Excellence
          </div>
        </div>
      </div>
    </footer>
  );
}
