import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, MessageCircle, Phone, Filter } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/constants/products';
import productsHero from '@/assets/products-hero.jpg';

function RevealSection({ children, className = '', delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.6s ${delay}ms ease, transform 0.6s ${delay}ms ease` }}>
      {children}
    </div>
  );
}

const CATEGORY_COLORS: Record<string, string> = {
  Interior: '#F97316',
  Exterior: '#3B82F6',
  Wood: '#A0522D',
  Metal: '#64748B',
  Emulsion: '#8B5CF6',
  Primer: '#10B981',
  'Wall Preparation': '#F59E0B',
  Specialty: '#EC4899',
};

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-72 sm:h-96 flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={productsHero} alt="Products" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <RevealSection>
            <span className="text-orange-400 text-sm font-semibold tracking-widest uppercase font-body">Our Products</span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">
              Explore Paint Solutions<br />for Every Surface
            </h1>
            <p className="text-white/70 text-base max-w-xl font-body">
              Quality decorative paints and solutions for interior, exterior, wood, metal, and more.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Filters + Search */}
      <section className="bg-white border-b border-gray-100 sticky top-[60px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Category filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide w-full sm:w-auto">
              <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <div className="flex gap-2">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 font-body ${
                      activeCategory === cat
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64 flex-shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 font-body"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="font-display text-xl font-semibold text-gray-700 mb-2">No products found</h3>
              <p className="text-gray-400 font-body">Try a different category or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, i) => {
                const catColor = CATEGORY_COLORS[product.category] || '#F97316';
                return (
                  <RevealSection key={product.id} delay={i * 50}>
                    <div className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.13)] transition-all duration-400 hover:-translate-y-2 flex flex-col">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        {/* Category badge */}
                        <div
                          className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-semibold font-body"
                          style={{ backgroundColor: catColor }}
                        >
                          {product.category}
                        </div>
                        {product.brand && (
                          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-gray-700 text-xs font-semibold font-body">
                            {product.brand}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col p-5">
                        <h3 className="font-display font-semibold text-gray-900 text-base mb-1 leading-tight">{product.name}</h3>
                        <p className="text-gray-500 text-xs leading-relaxed mb-3 flex-1 font-body">{product.description}</p>

                        <div className="flex items-center gap-1.5 mb-4">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: catColor }} />
                          <span className="text-gray-400 text-xs font-body">{product.surface}</span>
                        </div>

                        <div className="flex gap-2 mt-auto">
                          <a
                            href="tel:+919876543210"
                            className="flex-1 flex items-center justify-center gap-1 text-white text-xs font-semibold py-2.5 rounded-xl transition-all duration-300 font-body"
                            style={{ backgroundColor: catColor }}
                          >
                            <Phone className="w-3.5 h-3.5" />
                            Get Best Deal
                          </a>
                          <a
                            href={`https://wa.me/919876543210?text=Hi%20Surya%20Agencies!%20I%27m%20interested%20in%20${encodeURIComponent(product.name)}.%20Please%20share%20more%20details.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-2.5 rounded-xl transition-all duration-300 hover:bg-green-100 font-body"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Enquire
                          </a>
                        </div>
                      </div>
                    </div>
                  </RevealSection>
                );
              })}
            </div>
          )}

          {/* Bottom CTA */}
          <RevealSection className="text-center mt-16">
            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">Can't Find What You're Looking For?</h3>
              <p className="text-gray-500 mb-6 font-body">Contact us and our team will help you find the perfect paint solution.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 font-body">
                  Send Enquiry <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 font-body"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
