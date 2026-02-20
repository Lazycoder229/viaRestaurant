import { Star, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920"
          alt="Restaurant Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <span className="text-white font-medium tracking-wider text-sm">5.0 RATING</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-serif text-white leading-[0.9] mb-8">
            Experience <br />
            <span className="text-brand-gold italic">Exquisite</span> Dining
          </h1>

          <p className="text-xl text-white/80 font-light mb-10 max-w-lg leading-relaxed">
            Welcome to Via Restaurant. Discover a fusion of traditional Filipino flavors and modern Western cuisine in the heart of Calapan City.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#menu"
              className="px-8 py-4 bg-brand-gold text-white rounded-full font-medium flex items-center gap-2 hover:bg-brand-gold/90 transition-all hover:translate-x-1"
            >
              View Menu <ChevronRight size={18} />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-medium flex items-center gap-2 hover:bg-white/20 transition-all"
            >
              <MapPin size={18} /> Get Directions
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 text-white/60 text-sm font-medium tracking-widest uppercase">
            <span>Dine-in</span>
            <div className="w-1 h-1 bg-brand-gold rounded-full"></div>
            <span>Takeout Available</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
      >
        <div className="w-[1px] h-12 bg-white/20 mx-auto"></div>
      </motion.div>
    </section>
  );
}
