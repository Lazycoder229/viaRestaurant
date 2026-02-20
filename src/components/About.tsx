import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="text-5xl font-serif text-brand-dark mb-8 leading-tight">
              A Culinary Journey Along the <span className="italic">Nautical Highway</span>
            </h2>
            <div className="space-y-6 text-brand-dark/70 leading-relaxed text-lg">
              <p>
                Located along the Strong Republic Nautical Highway in Calapan City, Via Restaurant is more than just a dining spot—it's a destination for food lovers seeking quality and comfort.
              </p>
              <p>
                Our journey began with a simple vision: to create a space where the rich culinary heritage of Oriental Mindoro meets contemporary international techniques. We pride ourselves on our cozy ambiance, making every guest feel right at home.
              </p>
              <p>
                With a perfect 5.0 rating from our valued guests, we continue to strive for excellence in every dish we serve, whether you're joining us for a quick takeout or a leisurely dine-in experience.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <span className="text-4xl font-serif text-brand-gold block mb-1">5.0</span>
                <span className="text-xs uppercase tracking-widest text-brand-dark/50 font-bold">Customer Rating</span>
              </div>
              <div>
                <span className="text-4xl font-serif text-brand-gold block mb-1">100%</span>
                <span className="text-xs uppercase tracking-widest text-brand-dark/50 font-bold">Fresh Ingredients</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000"
                alt="Chef preparing food"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-64 aspect-square bg-brand-gold rounded-2xl p-8 flex flex-col justify-end text-white shadow-xl hidden lg:flex">
              <span className="text-6xl font-serif mb-2">“</span>
              <p className="font-serif italic text-xl leading-snug">
                Quality food is our language, and satisfaction is our mission.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
