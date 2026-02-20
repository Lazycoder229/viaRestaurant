import { MapPin, Phone, Clock, Globe, Send, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Get in Touch</span>
            <h2 className="text-5xl font-serif text-brand-dark mb-10">Visit Us Today</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl mb-2">Location</h4>
                  <p className="text-brand-dark/60 leading-relaxed">
                    95R8+MC9, Strong Republic Nautical Hwy,<br />
                    Calapan City, 5200 Oriental Mindoro, Philippines
                  </p>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=13.4116,121.1814"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-brand-gold text-sm font-bold mt-3 hover:underline"
                  >
                    Get Directions <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl mb-2">Business Hours</h4>
                  <p className="text-brand-dark/60">
                    Monday - Sunday: 10:00 AM - 8:00 PM
                  </p>
                  <div className="mt-2 inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-widest">
                    Open Now
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl mb-2">Contact</h4>
                  <p className="text-brand-dark/60">Phone: (Placeholder) +63 XXX XXX XXXX</p>
                  <p className="text-brand-dark/60">Email: hello@viarestaurant.com</p>
                </div>
              </div>
            </div>

            {/* Simple Reservation Form */}
            <div className="bg-brand-cream p-8 rounded-2xl">
              <h4 className="font-serif font-bold text-2xl mb-6">Online Reservation</h4>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-gold transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-white border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-white border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-gold transition-colors"
                  />
                  <select className="w-full px-4 py-3 bg-white border border-brand-dark/10 rounded-xl focus:outline-none focus:border-brand-gold transition-colors">
                    <option>2 People</option>
                    <option>3 People</option>
                    <option>4 People</option>
                    <option>5+ People</option>
                  </select>
                </div>
                <button className="w-full py-4 bg-brand-gold text-white rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-brand-gold/90 transition-all">
                  <Send size={18} /> Book Table
                </button>
              </form>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <iframe
              title="Via Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.3456789!2d121.1814!3d13.4116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDI0JzQxLjgiTiAxMjHCsDEwJzUwLjQiRQ!5e0!3m2!1sen!2sph!4v1600000000000!5m2!1sen!2sph"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute top-6 right-6 bg-white p-4 rounded-2xl shadow-xl max-w-[200px]">
              <p className="text-xs font-bold text-brand-dark/40 uppercase tracking-widest mb-1">Status</p>
              <p className="text-sm font-bold text-brand-dark">Open until 8:00 PM</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
