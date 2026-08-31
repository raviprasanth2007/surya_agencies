import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Palette } from 'lucide-react';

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

const TIMELINE = [
  {
    year: '2002',
    title: 'Surya Agencies Established',
    desc: 'Founded on Sathy Road, Ganapathy, Coimbatore with a focus on quality decorative paint solutions.',
    color: '#F97316',
  },
  {
    year: '2010s',
    title: 'Growing Product Portfolio',
    desc: 'Expanded our range to include interior, exterior, wood, metal, emulsion paints, primers, and wall putty.',
    color: '#8B5CF6',
  },
  {
    year: '2015+',
    title: 'Serving Thousands of Customers',
    desc: 'Became a trusted paint destination for homeowners, contractors, and interior designers across Coimbatore.',
    color: '#3B82F6',
  },
  {
    year: 'Today',
    title: '24+ Years, Still Growing',
    desc: 'Continuing to serve customers with quality paint solutions, expert guidance, and a wide product range.',
    color: '#10B981',
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-36 overflow-hidden bg-gradient-to-br from-[#1A0F30] via-[#0F1F3D] to-[#0A1420]">
        <div className="absolute inset-0 opacity-20">
          {['#F97316','#8B5CF6','#3B82F6','#ECC94B','#10B981'].map((c, i) => (
            <div key={c} className="absolute rounded-full blur-3xl animate-color-pulse"
              style={{ backgroundColor: c, width: `${180 + i * 30}px`, height: `${180 + i * 30}px`, top: `${10 + i * 15}%`, left: `${5 + i * 18}%`, animationDelay: `${i * 0.6}s` }} />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealSection>
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 mb-6">
              <Award className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium font-body">Trusted Since 2002</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mb-5">
              Colouring Spaces<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">Since 2002</span>
            </h1>
            <p className="text-white/60 text-xl font-body max-w-2xl mx-auto">
              Surya Agencies is a trusted decorative paint dealer in Ganapathy, Coimbatore 
              with over 24 years of experience helping customers find the perfect paint solution.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Our Story</span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3 mb-6">
                More Than a Paint Shop — A Paint Experience.
              </h2>
              <div className="space-y-5 text-gray-600 font-body leading-relaxed">
                <p>
                  Established in 2002, Surya Agencies began with a simple vision: to help people in Coimbatore 
                  find the right paint for every surface, every project, and every budget.
                </p>
                <p>
                  Located on Sathy Road, Ganapathy, Coimbatore — at the heart of the community — we've grown 
                  over 24 years to become a reliable name in decorative paint solutions. 
                  From homeowners to contractors and interior designers, our customers trust us for 
                  quality products and genuine guidance.
                </p>
                <p>
                  We stock a comprehensive range of paint types including interior emulsion, exterior emulsion, 
                  acrylic paints, distempers, wood paints, metal paints, wall primers, wall putty, and spray paints.
                </p>
                <p>
                  At Surya Agencies, we believe that the right colour can completely transform a space. 
                  That's why we don't just sell paint — we help customers discover the perfect colour 
                  for their vision.
                </p>
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: '24+', label: 'Years of Experience', color: '#F97316', bg: '#FFF7ED' },
                  { number: '2002', label: 'Year Established', color: '#8B5CF6', bg: '#F5F3FF' },
                  { number: '4.8★', label: 'Customer Rating', color: '#ECC94B', bg: '#FFFBEB' },
                  { number: '100%', label: 'Genuine Products', color: '#10B981', bg: '#ECFDF5' },
                ].map(({ number, label, color, bg }) => (
                  <div key={label} className="rounded-2xl p-6 text-center" style={{ backgroundColor: bg }}>
                    <div className="font-display text-3xl font-bold mb-1" style={{ color }}>{number}</div>
                    <div className="text-gray-600 text-sm font-body">{label}</div>
                  </div>
                ))}

                <div className="col-span-2 rounded-2xl p-6 bg-white border border-gray-100 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-xl flex-shrink-0">📍</div>
                    <div>
                      <div className="font-semibold text-gray-900 font-body mb-1">Visit Our Store</div>
                      <div className="text-gray-500 text-sm font-body leading-relaxed">
                        Opposite Tex Tool, Sathy Road,<br />
                        Ganapathy, Coimbatore – 641006, Tamil Nadu<br />
                        <span className="text-green-600 font-medium">Mon–Sat: 9AM–8PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Our Journey</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3">
              24 Years of Serving Coimbatore
            </h2>
          </RevealSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-200 via-purple-200 to-green-200" />

            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <RevealSection key={item.year} delay={i * 150}>
                  <div className={`flex items-center gap-6 sm:gap-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} flex-row`}>
                    {/* Content */}
                    <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'} ml-14 sm:ml-0`}>
                      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-shadow">
                        <div className="font-display font-bold text-xl mb-1" style={{ color: item.color }}>{item.year}</div>
                        <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{item.title}</h3>
                        <p className="text-gray-500 text-sm font-body leading-relaxed">{item.desc}</p>
                      </div>
                    </div>

                    {/* Timeline dot */}
                    <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 flex-shrink-0">
                      <div className="w-5 h-5 rounded-full border-4 border-white shadow-md" style={{ backgroundColor: item.color }} />
                    </div>

                    {/* Spacer */}
                    <div className="hidden sm:block flex-1" />
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-14">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Our Values</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3">
              What We Stand For
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎨', title: 'Colour Excellence', desc: 'We take colour seriously. From selection to application, we guide every step.' },
              { icon: '🤝', title: 'Customer Trust', desc: 'Building lasting relationships through honest advice and reliable service.' },
              { icon: '✨', title: 'Quality Products', desc: 'Only genuine, high-quality products from trusted paint manufacturers.' },
              { icon: '💡', title: 'Expert Knowledge', desc: 'Decades of experience means better guidance for your paint project.' },
            ].map(({ icon, title, desc }, i) => (
              <RevealSection key={title} delay={i * 80}>
                <div className="bg-white rounded-2xl p-6 text-center shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.11)] transition-all duration-300 hover:-translate-y-1.5">
                  <div className="text-4xl mb-4">{icon}</div>
                  <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm font-body leading-relaxed">{desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0F0F1A]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <RevealSection>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-gray-400 text-lg mb-8 font-body">
              Visit us at Ganapathy or explore our colour solutions online.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/products" className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 font-body">
                <Palette className="w-4 h-4" />
                Explore Products
              </Link>
              <Link to="/contact" className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-300 font-body">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
