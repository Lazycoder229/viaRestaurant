import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../types';

const CATEGORIES = ['Main Dishes', 'Beverages', 'Specials'] as const;

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]>('Main Dishes');

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Our Menu</span>
          <h2 className="text-5xl font-serif text-brand-dark mb-6">Discover Our Flavors</h2>
          <p className="text-brand-dark/60 max-w-2xl mx-auto text-lg">
            A curated selection of Filipino classics and international favorites, prepared with the finest local ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 md:gap-8 mb-16 border-b border-brand-dark/10">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`pb-4 text-sm uppercase tracking-[0.15em] font-bold transition-all relative ${
                activeCategory === category ? 'text-brand-gold' : 'text-brand-dark/40 hover:text-brand-dark'
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex justify-between items-start group"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="text-xl font-serif font-bold text-brand-dark group-hover:text-brand-gold transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex-1 border-b border-dotted border-brand-dark/20 h-0 mt-1"></div>
                    <span className="text-brand-gold font-serif font-bold text-xl">
                      ₱{item.price}
                    </span>
                  </div>
                  <p className="text-brand-dark/60 text-sm italic pr-12">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-20 text-center">
          <p className="text-brand-dark/50 text-sm mb-8">
            * Prices are subject to change without prior notice.
          </p>
          <a
            href="#contact"
            className="inline-block px-10 py-4 border-2 border-brand-gold text-brand-gold rounded-full font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-white transition-all"
          >
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
}
