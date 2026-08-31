import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrollHeader } from '@/hooks';
import { Palette, Menu, X, Phone, MessageCircle } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Colour Inspiration', path: '/colour-inspiration' },
  { label: 'Color Mixer', path: '/color-mixer' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const scrolled = useScrollHeader();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.08)] py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg group-hover:shadow-orange-200 transition-shadow duration-300">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"></div>
            </div>
            <div className="leading-tight">
              <div
                className={`font-display font-bold text-lg tracking-wide transition-colors duration-300 ${
                  scrolled ? 'text-gray-900' : 'text-white drop-shadow-md'
                }`}
              >
                SURYA AGENCIES
              </div>
              <div
                className={`font-body text-xs tracking-wider uppercase transition-colors duration-300 ${
                  scrolled ? 'text-orange-500' : 'text-orange-300'
                }`}
              >
                Decorative Paint Solutions
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 text-sm font-medium font-body rounded-lg transition-all duration-300 group ${
                  isActive(item.path)
                    ? scrolled
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-orange-300 bg-white/10'
                    : scrolled
                    ? 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
                {isActive(item.path) && (
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-orange-500 rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/919876543210?text=Hi%20Surya%20Agencies%2C%20I%20need%20help%20with%20paint%20solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              Get Best Deal
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 z-40 transition-all duration-400 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-80 max-w-[90vw] bg-white shadow-2xl transition-transform duration-400 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Mobile menu header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                  <Palette className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-gray-900">SURYA AGENCIES</div>
                  <div className="text-xs text-orange-500">Paint Solutions</div>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium font-body transition-colors duration-200 ${
                    isActive(item.path)
                      ? 'bg-orange-50 text-orange-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-orange-600'
                  }`}
                >
                  {item.label}
                  {isActive(item.path) && (
                    <span className="ml-auto w-2 h-2 bg-orange-500 rounded-full"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Mobile CTAs */}
            <div className="p-6 space-y-3 border-t border-gray-100">
              <a
                href="https://wa.me/919876543210?text=Hi%20Surya%20Agencies%2C%20I%20need%20help%20with%20paint%20solutions."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-500 text-white font-semibold py-3 rounded-xl"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full bg-orange-500 text-white font-semibold py-3 rounded-xl"
              >
                <Phone className="w-4 h-4" />
                Get Best Deal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
