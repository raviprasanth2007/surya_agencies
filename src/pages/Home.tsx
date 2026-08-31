import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Star, ChevronRight, CheckCircle2, Zap, Sparkles,
  Phone, MessageCircle, MapPin, Clock, Award, Users, Palette
} from 'lucide-react';
import { useScrollReveal, useCounter } from '@/hooks';
import { PAINT_SOLUTIONS } from '@/constants/products';
import { COLOR_PALETTES } from '@/constants/inspiration';
import heroInterior from '@/assets/hero-interior.jpg';
import colorMixerHero from '@/assets/color-mixer-hero.jpg';
import colorMixerVideo from '@/assets/colormixing.mp4';
import heroVideo from '@/assets/coloring.mp4';

// ─── Scroll reveal hook for elements ───────────────────────────────────────
function RevealSection({ children, className = '', delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Stats Counter Component ────────────────────────────────────────────────
function StatCounter({ target, suffix = '', label, isVisible }: {
  target: number; suffix?: string; label: string; isVisible: boolean;
}) {
  const count = useCounter(target, 2000, isVisible);
  return (
    <div className="text-center">
      <div className="font-display text-4xl lg:text-5xl font-bold text-white mb-1">
        {count}{suffix}
      </div>
      <div className="text-gray-400 text-sm tracking-wide">{label}</div>
    </div>
  );
}

// ─── HOME PAGE ──────────────────────────────────────────────────────────────
export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [activePalette, setActivePalette] = useState<string | null>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.unobserve(el); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Paint splash accents */}
        <div className="absolute top-20 right-[10%] w-64 h-64 rounded-full bg-orange-500/10 blur-3xl animate-color-pulse" />
        <div className="absolute bottom-20 right-[20%] w-80 h-80 rounded-full bg-purple-500/10 blur-3xl animate-color-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-white/90 text-xs font-medium tracking-wide">Trusted Paint Solutions Since 2002</span>
            </div>

            {/* Headline */}
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
              style={{ animation: 'fadeUp 0.9s 0.2s ease both' }}
            >
              Bring Your Walls
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-300">
                to Life
              </span>
              <br />
              with the Perfect Colour.
            </h1>

            <p
              className="text-white/80 text-lg lg:text-xl leading-relaxed mb-8 max-w-xl"
              style={{ animation: 'fadeUp 0.9s 0.4s ease both' }}
            >
              Discover quality decorative paints, beautiful colour combinations, 
              and solutions designed to transform every space.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap gap-4 mb-12"
              style={{ animation: 'fadeUp 0.9s 0.6s ease both' }}
            >
              <Link
                to="/colour-inspiration"
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 text-base"
              >
                <Palette className="w-5 h-5" />
                Explore Colours
              </Link>
              <Link
                to="/color-mixer"
                className="flex items-center gap-2 font-semibold px-7 py-4 rounded-2xl transition-all duration-300 hover:-translate-y-1 text-base text-white border-2 border-white/30 hover:bg-white/10 backdrop-blur-sm"
                style={{
                  background: 'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(139,92,246,0.2))',
                }}
              >
                <span>🎨</span>
                Mix Your Own Shade
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div
              className="flex flex-wrap gap-6"
              style={{ animation: 'fadeUp 0.9s 0.8s ease both' }}
            >
              {[
                { icon: Award, text: '24+ Years of Experience' },
                { icon: Sparkles, text: 'Wide Range of Paint Solutions' },
                { icon: CheckCircle2, text: 'Trusted Paint Dealer' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-orange-400" />
                  </div>
                  <span className="text-white/80 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-60">
          <div className="w-5 h-8 rounded-full border-2 border-white/40 flex items-center justify-center">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
          <span className="text-white/40 text-xs">Scroll</span>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#0F0F1A] py-16" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { target: 24, suffix: '+', label: 'Years of Experience' },
              { target: 2002, suffix: '', label: 'Year Established' },
              { target: 4, suffix: '.8★', label: 'Customer Rating' },
            ].map(({ target, suffix, label }, i) => (
              <StatCounter key={label} target={target} suffix={suffix} label={label} isVisible={statsVisible} />
            ))}
            <div className="text-center">
              <div className="font-display text-3xl lg:text-4xl font-bold text-white mb-1">
                Coimbatore
              </div>
              <div className="text-gray-400 text-sm tracking-wide">Serving Local Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAINT SOLUTIONS ───────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAF8F3] paint-stroke-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Our Products</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Paint Solutions for Every Surface
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto font-body">
              From beautiful interiors to durable exterior finishes, find the right solution for every project.
            </p>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PAINT_SOLUTIONS.map((solution, i) => (
              <RevealSection key={solution.id} delay={i * 60}>
                <div
                  className="group relative bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.13)] transition-all duration-400 hover:-translate-y-2 cursor-pointer overflow-hidden"
                >
                  <div
                    className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    style={{ background: solution.color }}
                  />
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${solution.color}15` }}
                  >
                    {solution.icon}
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 mb-2 text-base">{solution.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-body mb-4">{solution.description}</p>
                  <div
                    className="flex items-center gap-1 text-xs font-semibold font-body opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: solution.color }}
                  >
                    Explore <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 font-body"
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* ── COLOR INSPIRATION SECTION ──────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Colour Palettes</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Find the Colour That Feels Like Home.
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto font-body">
              Explore carefully curated colour combinations for every mood, room, and style.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLOR_PALETTES.map((palette, i) => (
              <RevealSection key={palette.id} delay={i * 80}>
                <div
                  className="group relative rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.15)] transition-all duration-500 cursor-pointer"
                  onMouseEnter={() => setActivePalette(palette.id)}
                  onMouseLeave={() => setActivePalette(null)}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={palette.image}
                      alt={palette.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-display font-bold text-white text-xl">{palette.name}</h3>
                      <p className="text-white/70 text-xs mt-0.5">{palette.mood}</p>
                    </div>
                  </div>

                  <div className="p-5 bg-white">
                    <p className="text-gray-500 text-sm mb-4 font-body">{palette.description}</p>
                    <div className="flex items-center gap-2 mb-4">
                      {palette.colors.map((color, ci) => (
                        <div
                          key={ci}
                          className="h-7 rounded-lg transition-all duration-300 group-hover:scale-y-125"
                          style={{
                            backgroundColor: color,
                            flex: activePalette === palette.id ? `${1 + (ci === 2 ? 1 : 0)}` : '1',
                          }}
                        />
                      ))}
                    </div>
                    <Link
                      to="/colour-inspiration"
                      className="flex items-center gap-1 text-orange-500 hover:text-orange-600 text-sm font-semibold font-body transition-colors"
                    >
                      Explore Palette <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="text-center mt-12">
            <Link
              to="/colour-inspiration"
              className="inline-flex items-center gap-2 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 font-body"
            >
              Explore More Colour Ideas <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* ── COLOR MIXER PROMO ────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src={colorMixerVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0F0F1A]/40" />
        </div>

        {/* Ambient color glows */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-red-500/20 blur-3xl animate-color-pulse" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-yellow-500/20 blur-3xl animate-color-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-orange-500/25 blur-3xl animate-color-pulse" style={{ animationDelay: '0.5s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-12">
            <p className="text-gray-400 text-lg mb-3 font-body">Can't Find the Perfect Shade?</p>
            <h2 className="font-display text-5xl lg:text-7xl font-bold mb-6">
              <span className="text-white">Create </span>
              <span className="shimmer-text">Your Own.</span>
            </h2>
            <p className="text-gray-300 text-xl max-w-xl mx-auto font-body">
              Choose any two colours, adjust the mixing ratio, and discover a completely new shade.
            </p>
          </RevealSection>

          {/* Paint Bucket Illustration */}
          <RevealSection className="flex items-center justify-center gap-6 lg:gap-16 mb-14">
            {/* Red Bucket */}
            <div className="text-center animate-float-bob">
              <div className="relative mx-auto mb-3">
                <div className="w-20 h-24 lg:w-28 lg:h-32 rounded-b-3xl relative overflow-hidden shadow-2xl" style={{ background: 'linear-gradient(160deg, #F87171, #E53E3E, #B91C1C)' }}>
                  <div className="absolute top-0 left-0 right-0 h-3 rounded-t-lg" style={{ background: '#B91C1C' }}></div>
                  <div className="absolute top-3 left-0 right-0 h-3 bg-red-400/30"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-6 bg-black/10"></div>
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-red-500 rounded-b-full animate-paint-drip origin-top" style={{ animation: 'paintDrip 2s 0.5s ease-in-out infinite' }}></div>
              </div>
              <div className="text-white font-semibold text-lg mt-6">RED</div>
            </div>

            {/* Plus */}
            <div className="text-4xl lg:text-6xl text-white/40 font-light">×</div>

            {/* Yellow Bucket */}
            <div className="text-center animate-float-bob" style={{ animationDelay: '1.5s' }}>
              <div className="relative mx-auto mb-3">
                <div className="w-20 h-24 lg:w-28 lg:h-32 rounded-b-3xl relative overflow-hidden shadow-2xl" style={{ background: 'linear-gradient(160deg, #FDE68A, #ECC94B, #D97706)' }}>
                  <div className="absolute top-0 left-0 right-0 h-3 rounded-t-lg" style={{ background: '#D97706' }}></div>
                  <div className="absolute top-3 left-0 right-0 h-3 bg-yellow-400/30"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-6 bg-black/10"></div>
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-yellow-400 rounded-b-full origin-top" style={{ animation: 'paintDrip 2s 1s ease-in-out infinite' }}></div>
              </div>
              <div className="text-white font-semibold text-lg mt-6">YELLOW</div>
            </div>

            {/* Arrow & Result */}
            <div className="flex flex-col items-center gap-3">
              <div className="text-white/30 text-3xl">↓</div>
              <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full animate-splash-pulse shadow-2xl flex items-center justify-center" style={{ background: 'radial-gradient(circle, #FBBF24, #F97316, #EA580C)' }}>
                <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-full opacity-60" style={{ background: 'radial-gradient(circle at 35% 35%, #FDE68A, #F97316)' }}></div>
              </div>
              <div className="text-orange-400 font-bold text-lg">ORANGE</div>
            </div>
          </RevealSection>

          <RevealSection className="text-center">
            <Link
              to="/color-mixer"
              className="inline-flex items-center gap-3 font-semibold text-lg px-10 py-5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl text-white font-body"
              style={{
                background: 'linear-gradient(135deg, #F97316, #EF4444, #8B5CF6)',
                boxShadow: '0 8px 32px rgba(249,115,22,0.4)',
              }}
            >
              <span>🎨</span>
              Try the Color Mixer
              <ArrowRight className="w-5 h-5" />
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Simple Steps</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-gray-900 mt-3">
              Finding Your Perfect Colour Is Simple.
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-orange-200 via-orange-400 to-orange-200"></div>

            {[
              {
                step: '01',
                icon: '🪣',
                title: 'Choose Your Colours',
                desc: 'Select any two colours that inspire you from our interactive paint bucket palette.',
              },
              {
                step: '02',
                icon: '🎨',
                title: 'Mix and Experiment',
                desc: 'Adjust the mixing ratio and discover beautiful new shades in real time.',
              },
              {
                step: '03',
                icon: '🏠',
                title: 'Visualize Your Space',
                desc: 'See how your selected colour can transform your walls with our room preview.',
              },
            ].map(({ step, icon, title, desc }, i) => (
              <RevealSection key={step} delay={i * 150}>
                <div className="relative text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)] flex items-center justify-center text-3xl mx-auto mb-5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_32px_rgba(249,115,22,0.2)] relative z-10">
                    {icon}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 text-xl mb-3">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-body max-w-xs mx-auto">{desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Why Us</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-gray-900 mt-3">
              Why Choose Surya Agencies?
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏆', title: '24+ Years of Experience', desc: 'Serving customers with trusted paint solutions since 2002.', color: '#F97316' },
              { icon: '🎨', title: 'Wide Range of Products', desc: 'Explore paint solutions for interiors, exteriors, wood, metal, and more.', color: '#8B5CF6' },
              { icon: '💡', title: 'Expert Guidance', desc: 'Get assistance in choosing the right paint and colour for your project.', color: '#3B82F6' },
              { icon: '✅', title: 'Trusted Paint Solutions', desc: 'Quality products from recognised paint brands.', color: '#10B981' },
              { icon: '📍', title: 'Convenient Location', desc: 'Located on Sathy Road in Ganapathy, Coimbatore.', color: '#EF4444' },
              { icon: '❤️', title: 'Customer Focused', desc: 'Helping customers find the right solution for every painting requirement.', color: '#EC4899' },
            ].map(({ icon, title, desc, color }, i) => (
              <RevealSection key={title} delay={i * 80}>
                <div className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${color}15` }}
                  >
                    {icon}
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-body">{desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ──────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-red-600">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-black/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealSection>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4">
              Ready to Transform Your Space?
            </h2>
            <p className="text-orange-100 text-lg mb-10 font-body">
              Visit Surya Agencies or connect with us to find the right paint solution for your project.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-base font-body"
              >
                Get Best Deal
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/919876543210?text=Hi%20Surya%20Agencies%2C%20I%20want%20to%20discuss%20a%20paint%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-base font-body"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── LOCATION SECTION ─────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0F0F1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Find Us</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mt-3">
              Visit Surya Agencies
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Info */}
            <RevealSection>
              <div className="space-y-6">
                <div className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold mb-1">Address</div>
                    <div className="text-gray-400 text-sm leading-relaxed font-body">
                      Opposite Tex Tool, Sathy Road,<br />
                      Ganapathy, Coimbatore – 641006,<br />
                      Tamil Nadu
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold mb-1">Business Hours</div>
                    <div className="text-gray-400 text-sm font-body">
                      <span className="text-green-400 font-medium">Mon – Sat:</span> 9:00 AM – 8:00 PM<br />
                      <span className="text-red-400 font-medium">Sunday:</span> Closed
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://maps.google.com/?q=Ganapathy+Coimbatore+Tamil+Nadu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-300 font-body"
                  >
                    <MapPin className="w-4 h-4" />
                    Get Directions
                  </a>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-300 font-body"
                  >
                    <Phone className="w-4 h-4" />
                    Call Us
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 hover:bg-green-500/30 text-green-400 text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-300 font-body"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </RevealSection>

            {/* Map Placeholder */}
            <RevealSection delay={200}>
              <div className="h-80 rounded-2xl overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.524!2d76.9754!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7ca20e7d5f3%3A0x0!2sGanapathy%2C+Coimbatore%2C+Tamil+Nadu!5e0!3m2!1sen!2sin!4v1617180000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Surya Agencies Location"
                ></iframe>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
