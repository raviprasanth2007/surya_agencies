import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight, Palette, Filter } from 'lucide-react';
import { COLOR_PALETTES, INSPIRATION_CARDS } from '@/constants/inspiration';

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

const ROOMS = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office', 'Exterior'];

export default function ColourInspiration() {
  const [activeRoom, setActiveRoom] = useState('All');
  const [savedPalettes, setSavedPalettes] = useState<string[]>([]);
  const navigate = useNavigate();

  const filteredCards = INSPIRATION_CARDS.filter(
    (card) => activeRoom === 'All' || card.room === activeRoom
  );

  const toggleSave = (id: string) => {
    setSavedPalettes((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const tryInMixer = (color1Id?: string, color2Id?: string) => {
    const params = new URLSearchParams();
    if (color1Id) params.set('color1', color1Id);
    if (color2Id) params.set('color2', color2Id);
    navigate(`/color-mixer?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-[#1A1030] via-[#2D1B5E] to-[#0F1A2E]">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `radial-gradient(circle at 20% 50%, #8B5CF6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #3B82F6 0%, transparent 50%), radial-gradient(circle at 50% 80%, #F97316 0%, transparent 50%)` }} />

        {/* Floating color swatches */}
        {['#E53E3E','#F97316','#ECC94B','#38A169','#3182CE','#805AD5'].map((c, i) => (
          <div
            key={c}
            className="absolute w-16 h-16 rounded-2xl opacity-20 rotate-12 animate-float-bob"
            style={{
              backgroundColor: c,
              top: `${15 + (i % 3) * 25}%`,
              left: `${5 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.3}s`,
            }}
          />
        ))}

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealSection>
            <span className="text-purple-300 text-sm font-semibold tracking-widest uppercase font-body">Colour Inspiration</span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mt-3 mb-5">
              Colours That<br />Transform Spaces
            </h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto font-body">
              Explore carefully curated colour combinations and room inspiration for every mood and style.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Featured Palettes */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-14">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">Curated Palettes</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3">
              Paint Colour Collections
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {COLOR_PALETTES.map((palette, i) => (
              <RevealSection key={palette.id} delay={i * 70}>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.14)] transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <img src={palette.image} alt={palette.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="font-display font-bold text-white text-xl">{palette.name}</h3>
                      <p className="text-white/60 text-xs">{palette.mood}</p>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-gray-500 text-sm mb-4 font-body leading-relaxed">{palette.description}</p>
                    <div className="flex gap-2 mb-4">
                      {palette.colors.map((c, ci) => (
                        <div key={ci} className="flex-1 h-8 rounded-lg group-hover:scale-y-110 transition-transform duration-300" style={{ backgroundColor: c }} title={c} />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 text-xs text-gray-400 font-body flex items-center gap-1">
                        {palette.colors.length} shades
                      </div>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Room Inspiration */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center mb-10">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase font-body">By Room</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mt-3">
              Room Colour Ideas
            </h2>
          </RevealSection>

          {/* Room filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Filter className="w-5 h-5 text-gray-400 self-center" />
            {ROOMS.map((room) => (
              <button
                key={room}
                onClick={() => setActiveRoom(room)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 font-body ${
                  activeRoom === room
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {room}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCards.map((card, i) => (
              <RevealSection key={card.id} delay={i * 80}>
                <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-400 hover:-translate-y-2">
                  <div className="relative h-52 overflow-hidden">
                    <img src={card.image} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full font-body">
                        {card.room}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleSave(card.id)}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        savedPalettes.includes(card.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/80 text-gray-600 hover:bg-white'
                      }`}
                      aria-label="Save palette"
                    >
                      <Heart className={`w-4 h-4 ${savedPalettes.includes(card.id) ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display font-semibold text-gray-900 text-base mb-1">{card.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 font-body leading-relaxed">{card.description}</p>

                    {/* Color swatches with names */}
                    <div className="flex gap-2 mb-4">
                      {card.colors.map((color) => (
                        <div key={color.hex} className="group/swatch flex flex-col items-center gap-1 flex-1">
                          <div
                            className="w-full h-8 rounded-lg transition-transform duration-300 group-hover/swatch:scale-y-110 cursor-pointer"
                            style={{ backgroundColor: color.hex }}
                            title={`${color.name}: ${color.hex}`}
                          />
                          <div className="text-[9px] text-gray-400 font-mono text-center leading-tight">{color.hex}</div>
                        </div>
                      ))}
                    </div>

                    {/* Swatch names */}
                    <div className="flex gap-2 mb-4">
                      {card.colors.map((color) => (
                        <div key={color.name} className="flex-1 text-center">
                          <span className="text-[10px] text-gray-500 font-body">{color.name}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => tryInMixer(card.color1Id, card.color2Id)}
                      className="w-full flex items-center justify-center gap-2 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-600 text-sm font-semibold py-2.5 rounded-xl transition-all duration-300 font-body"
                    >
                      <Palette className="w-4 h-4" />
                      Try These Colours in the Mixer
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          {filteredCards.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🎨</div>
              <p className="text-gray-400 font-body">No inspiration found for this room. Try another category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-blue-600 to-purple-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <RevealSection>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Found Your Inspiration?
            </h2>
            <p className="text-white/70 text-lg mb-8 font-body">
              Mix your favourite colours and see how they transform your space.
            </p>
            <button
              onClick={() => tryInMixer()}
              className="inline-flex items-center gap-3 bg-white text-purple-700 hover:bg-purple-50 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl text-base font-body"
            >
              <span>🎨</span>
              Open Color Mixer
              <ArrowRight className="w-5 h-5" />
            </button>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
