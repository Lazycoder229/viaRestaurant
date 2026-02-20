import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS } from '../types';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Testimonials</span>
          <h2 className="text-5xl font-serif text-brand-dark mb-6">What Our Guests Say</h2>
          <div className="flex justify-center items-center gap-2">
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <span className="text-brand-dark font-bold text-lg">5.0 / 5.0</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-10 rounded-2xl shadow-sm relative group hover:shadow-xl transition-shadow"
            >
              <div className="absolute top-6 right-8 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors">
                <Quote size={60} />
              </div>
              
              <div className="flex text-brand-gold mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-brand-dark/80 italic mb-8 leading-relaxed text-lg">
                "{review.comment}"
              </p>

              <div>
                <h4 className="font-serif font-bold text-brand-dark text-xl mb-1">{review.author}</h4>
                <span className="text-xs uppercase tracking-widest text-brand-dark/40 font-bold">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://www.google.com/maps/place/Via+Restaurant/@13.4116,121.1814"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-gold font-bold uppercase tracking-widest text-xs border-b-2 border-brand-gold pb-1 hover:text-brand-dark hover:border-brand-dark transition-all"
          >
            Read More Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
