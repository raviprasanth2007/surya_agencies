import { Link } from 'react-router-dom';
import { Palette, MapPin, Clock, Phone, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F0F1A] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-base">SURYA AGENCIES</div>
                <div className="text-xs text-orange-400 tracking-wide">Decorative Paint Solutions</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Trusted decorative paint dealer in Ganapathy, Coimbatore since 2002. 
              Helping you discover the perfect colour for every space.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-orange-500 flex items-center justify-center transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-orange-500 flex items-center justify-center transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-orange-500 flex items-center justify-center transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-base mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Products', path: '/products' },
                { label: 'Colour Inspiration', path: '/colour-inspiration' },
                { label: 'Color Mixer', path: '/color-mixer' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-base mb-5 text-white">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                <div className="text-gray-400 text-sm leading-relaxed">
                  Opposite Tex Tool,<br />
                  Sathy Road, Ganapathy,<br />
                  Coimbatore – 641006,<br />
                  Tamil Nadu
                </div>
              </div>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-gray-400 hover:text-orange-400 text-sm transition-colors duration-200"
              >
                <Phone className="w-4 h-4 text-orange-400 flex-shrink-0" />
                +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-green-400 text-sm transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-display font-semibold text-base mb-5 text-white">Business Hours</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-white font-medium">Monday – Saturday</div>
                  <div className="text-sm text-gray-400">9:00 AM – 8:00 PM</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-500 font-medium">Sunday</div>
                  <div className="text-sm text-gray-600">Closed</div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-orange-400 font-medium mb-1 uppercase tracking-wide">Established</div>
              <div className="font-display text-2xl font-bold text-white">2002</div>
              <div className="text-xs text-gray-400">24+ Years of Trust</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center">
              © {currentYear} Surya Agencies. All Rights Reserved.
            </p>
            <p className="text-gray-600 text-xs text-center">
              Decorative Paint Dealer · Ganapathy, Coimbatore, Tamil Nadu
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
