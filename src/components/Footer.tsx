import { UtensilsCrossed, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center text-white">
                <UtensilsCrossed size={16} />
              </div>
              <span className="text-xl font-serif font-bold tracking-tighter">
                VIA <span className="text-brand-gold">RESTAURANT</span>
              </span>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed mb-8">
              Experience the finest culinary delights in Calapan City. We bring you a fusion of traditional Filipino flavors and modern international cuisine.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-brand-gold">Quick Links</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Our Menu</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-brand-gold">Contact Us</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li>95R8+MC9, Strong Republic Nautical Hwy, Calapan City</li>
              <li>Oriental Mindoro, 5200</li>
              <li>Phone: +63 XXX XXX XXXX</li>
              <li>Email: hello@viarestaurant.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs uppercase tracking-widest font-bold">
          <p>© {new Date().getFullYear()} VIA RESTAURANT. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
