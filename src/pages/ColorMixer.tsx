import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Copy, Check, Trash2, Save, RefreshCw, ArrowRight, MessageCircle, Sparkles, X } from 'lucide-react';
import { PAINT_COLORS, mixColors } from '@/constants/colors';
import { useSavedShades, useClipboard } from '@/hooks';
import type { PaintColor } from '@/types';
import roomLiving from '@/assets/room-living.jpg';
import roomBedroom from '@/assets/room-bedroom.jpg';
import roomKitchen from '@/assets/room-kitchen.jpg';
import roomExterior from '@/assets/room-exterior.jpg';
import colorMixerVideo from '@/assets/colormixing.mp4';

const ROOMS = [
  { id: 'living', label: 'Living Room', image: roomLiving },
  { id: 'bedroom', label: 'Bedroom', image: roomBedroom },
  { id: 'kitchen', label: 'Kitchen', image: roomKitchen },
  { id: 'exterior', label: 'Exterior Wall', image: roomExterior },
];

const RATIO_PRESETS = [
  { label: '100:0', value: 100 },
  { label: '75:25', value: 75 },
  { label: '50:50', value: 50 },
  { label: '25:75', value: 25 },
  { label: '0:100', value: 0 },
];

function PaintBucketSVG({ color, name, selected, selectionNum, onSelect }: {
  color: PaintColor;
  selected: boolean;
  selectionNum: 0 | 1 | 2;
  onSelect: () => void;
  name: string;
}) {
  const isWhite = color.id === 'white';
  return (
    <button
      onClick={onSelect}
      className={`paint-bucket flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 focus:outline-none ${
        selected
          ? 'ring-2 ring-offset-2 scale-105'
          : 'hover:bg-gray-50'
      }`}
      style={selected ? { ringColor: color.hex, boxShadow: `0 0 0 3px ${color.hex}` } : {}}
      aria-label={`Select ${name}`}
    >
      {/* Bucket SVG */}
      <div className="relative">
        <svg width="56" height="68" viewBox="0 0 56 68" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Handle */}
          <path d="M18 8 Q28 2 38 8" stroke={isWhite ? '#ccc' : color.hex} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          {/* Lid */}
          <rect x="10" y="10" width="36" height="6" rx="2" fill={isWhite ? '#e5e7eb' : color.hex} opacity="0.9"/>
          {/* Body */}
          <path d="M12 16 L14 62 Q28 66 42 62 L44 16 Z" fill={`url(#bg-${color.id})`}/>
          {/* Shine */}
          <path d="M16 18 L17 58 Q20 62 24 60 L23 20 Z" fill="white" opacity="0.12"/>
          {/* Label area */}
          <rect x="18" y="30" width="20" height="14" rx="3" fill="white" opacity="0.2"/>
          {/* Gradient defs */}
          <defs>
            <linearGradient id={`bg-${color.id}`} x1="12" y1="16" x2="44" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={color.hex} stopOpacity="1"/>
              <stop offset="100%" stopColor={color.hex} stopOpacity="0.7"/>
            </linearGradient>
          </defs>
        </svg>

        {/* Paint drip */}
        <div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 rounded-b-full opacity-80"
          style={{ backgroundColor: color.hex, height: selected ? '14px' : '8px', transition: 'height 0.3s' }}
        />

        {/* Selection badge */}
        {selected && (
          <div
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10"
            style={{ backgroundColor: color.hex, border: '2px solid white' }}
          >
            {selectionNum}
          </div>
        )}
      </div>

      <span className="text-xs font-medium text-gray-700 font-body mt-1">{name}</span>
      {selected && (
        <span className="text-[10px] text-gray-500 font-body">Color {selectionNum}</span>
      )}
    </button>
  );
}

function ColorCard({ color, label }: { color: PaintColor | null; label: string }) {
  if (!color) {
    return (
      <div className="flex-1 flex flex-col items-center gap-3">
        <div className="text-xs text-gray-400 font-semibold tracking-wider uppercase font-body">{label}</div>
        <div className="w-32 h-32 rounded-2xl bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
          <span className="text-gray-300 text-3xl">?</span>
        </div>
        <div className="text-xs text-gray-400 font-body">Not selected</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center gap-3">
      <div className="text-xs text-gray-400 font-semibold tracking-wider uppercase font-body">{label}</div>
      <div
        className="w-32 h-32 rounded-2xl shadow-lg transition-all duration-500"
        style={{ backgroundColor: color.hex }}
      />
      <div className="text-center">
        <div className="font-display font-semibold text-gray-900 text-base">{color.name}</div>
        <div className="text-xs text-gray-500 font-mono">{color.hex}</div>
        <div className="text-xs text-gray-400 font-mono">
          RGB({color.rgb.r}, {color.rgb.g}, {color.rgb.b})
        </div>
      </div>
    </div>
  );
}

export default function ColorMixer() {
  const [searchParams] = useSearchParams();
  const [color1, setColor1] = useState<PaintColor | null>(null);
  const [color2, setColor2] = useState<PaintColor | null>(null);
  const [ratio, setRatio] = useState(50);
  const [selectedRoom, setSelectedRoom] = useState('living');
  const [notification, setNotification] = useState('');
  const [isMixing, setIsMixing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const { savedShades, saveShade, removeShade } = useSavedShades();
  const { copy: copyHex, copied: copiedHex } = useClipboard();
  const { copy: copyRgb, copied: copiedRgb } = useClipboard();
  const mixResultRef = useRef<HTMLDivElement>(null);

  // Preselect colors from URL params
  useEffect(() => {
    const c1Id = searchParams.get('color1');
    const c2Id = searchParams.get('color2');
    if (c1Id) {
      const c = PAINT_COLORS.find(c => c.id === c1Id);
      if (c) setColor1(c);
    }
    if (c2Id) {
      const c = PAINT_COLORS.find(c => c.id === c2Id);
      if (c) setColor2(c);
    }
  }, [searchParams]);

  const mixed = color1 && color2 ? mixColors(color1, color2, ratio) : null;

  const handleBucketSelect = (color: PaintColor) => {
    if (color1?.id === color.id) { setColor1(null); return; }
    if (color2?.id === color.id) { setColor2(null); return; }
    if (!color1) { setColor1(color); setIsMixing(true); setTimeout(() => setIsMixing(false), 600); return; }
    if (!color2) { setColor2(color); setIsMixing(true); setTimeout(() => setIsMixing(false), 600);
      setTimeout(() => mixResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 700);
      return;
    }
    showNotification('You have already selected two colours. Click a selected bucket to remove it.');
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3500);
  };

  const handleSave = () => {
    if (!mixed) return;
    saveShade({
      hex: mixed.hex,
      rgb: mixed.rgb,
      name: `${color1?.name} + ${color2?.name}`,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
    showNotification('Shade saved successfully!');
  };

  const handleRatioChange = (val: number) => {
    setRatio(val);
    setIsMixing(true);
    setTimeout(() => setIsMixing(false), 300);
  };

  const currentRoom = ROOMS.find(r => r.id === selectedRoom) || ROOMS[0];

  const mixedColorStyle = mixed ? mixed.hex : '#E5E7EB';

  return (
    <div className="min-h-screen bg-[#0A0A14] relative">
      {/* Full Page Background Video */}
      <div className="fixed inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-50 scale-125 origin-center"
        >
          <source src={colorMixerVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#0A0A14]/70" />
      </div>

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative pt-28 pb-16 overflow-hidden">
        {color1 && (
          <div className="absolute top-1/3 left-1/6 w-64 h-64 rounded-full blur-3xl opacity-20 transition-all duration-1000" style={{ backgroundColor: color1.hex }} />
        )}
        {color2 && (
          <div className="absolute top-1/3 right-1/6 w-64 h-64 rounded-full blur-3xl opacity-20 transition-all duration-1000" style={{ backgroundColor: color2.hex }} />
        )}
        {mixed && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 rounded-full blur-3xl opacity-20 transition-all duration-1000" style={{ backgroundColor: mixed.hex }} />
        )}

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-white/70 text-xs font-medium">Interactive Colour Studio</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Create Your Perfect Shade
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto font-body">
            Choose any two colours, experiment with the ratio, and discover a shade that is uniquely yours.
          </p>
        </div>
      </section>

      {/* Notification */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 max-w-sm w-full mx-4">
          <div className="notification bg-gray-900 border border-white/10 text-white text-sm px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-orange-400 flex-shrink-0" />
            <span className="font-body">{notification}</span>
            <button onClick={() => setNotification('')} className="ml-auto text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Bucket Selector */}
      <section className="py-12 bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-white mb-2">Choose Your Two Colours</h2>
            <p className="text-gray-400 text-sm font-body">
              {!color1 && !color2 && 'Click any bucket to select Color 1'}
              {color1 && !color2 && `Color 1: ${color1.name} selected. Now choose Color 2`}
              {color1 && color2 && `${color1.name} × ${color2.name} — Scroll down to see your mix!`}
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-3">
            {PAINT_COLORS.map((color) => {
              const sel = color1?.id === color.id ? 1 : color2?.id === color.id ? 2 : 0;
              return (
                <PaintBucketSVG
                  key={color.id}
                  color={color}
                  name={color.name}
                  selected={sel > 0}
                  selectionNum={sel as 0 | 1 | 2}
                  onSelect={() => handleBucketSelect(color)}
                />
              );
            })}
          </div>

          {(color1 || color2) && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => { setColor1(null); setColor2(null); }}
                className="flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm transition-colors font-body"
              >
                <RefreshCw className="w-4 h-4" /> Reset Selection
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Selected Colors + Mix */}
      <section className="py-16 bg-transparent" ref={mixResultRef}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Color Cards Row */}
          <div className="flex items-center justify-center gap-6 sm:gap-12 mb-12">
            <ColorCard color={color1} label="Color 1" />

            {/* Mixing Animation */}
            <div className="flex flex-col items-center gap-3 flex-shrink-0">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full transition-all duration-500 ${isMixing ? 'animate-splash-pulse' : ''}`}
                style={{
                  background: mixed
                    ? `radial-gradient(circle, ${mixedColorStyle} 40%, ${color1?.hex ?? '#888'} 70%, ${color2?.hex ?? '#888'} 100%)`
                    : 'radial-gradient(circle, #2D2D4A, #1A1A2E)',
                  boxShadow: mixed ? `0 0 40px ${mixedColorStyle}60` : 'none',
                }}
              />
              <div className="text-2xl text-gray-600">×</div>
            </div>

            <ColorCard color={color2} label="Color 2" />
          </div>

          {/* Ratio Slider */}
          {color1 && color2 && (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-12">
              <h3 className="font-display text-xl font-bold text-white text-center mb-6">
                Adjust Mix Ratio
              </h3>

              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 shadow-lg"
                  style={{ backgroundColor: color1.hex }}
                />
                <div className="flex-1">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ratio}
                    onChange={(e) => handleRatioChange(Number(e.target.value))}
                    className="ratio-slider w-full"
                    style={{
                      background: `linear-gradient(to right, ${color1.hex} 0%, ${color1.hex} ${ratio}%, ${color2.hex} ${ratio}%, ${color2.hex} 100%)`
                    }}
                  />
                </div>
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 shadow-lg"
                  style={{ backgroundColor: color2.hex }}
                />
              </div>

              <div className="text-center text-gray-300 font-mono text-sm mb-6">
                {ratio}% {color1.name} &nbsp;:&nbsp; {100 - ratio}% {color2.name}
              </div>

              {/* Preset buttons */}
              <div className="flex flex-wrap justify-center gap-2">
                {RATIO_PRESETS.map(({ label, value }) => (
                  <button
                    key={value}
                    onClick={() => handleRatioChange(value)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 font-body ${
                      ratio === value
                        ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Mixed Color Result */}
          {mixed && (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-12 text-center">
              <p className="text-gray-400 text-sm uppercase tracking-widest font-body mb-4">Your New Shade</p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                {/* Paint splash */}
                <div className="relative">
                  <div
                    className={`w-36 h-36 rounded-full shadow-2xl transition-all duration-700 ${isMixing ? 'scale-95' : 'scale-100'} animate-splash-pulse`}
                    style={{
                      backgroundColor: mixed.hex,
                      boxShadow: `0 0 60px ${mixed.hex}60, 0 0 120px ${mixed.hex}30`,
                    }}
                  />
                  {/* Blob drips */}
                  {[-30, 0, 30].map((deg, i) => (
                    <div
                      key={i}
                      className="absolute bottom-0 left-1/2 w-3 rounded-b-full"
                      style={{
                        backgroundColor: mixed.hex,
                        height: `${12 + i * 4}px`,
                        transform: `translateX(${-6 + i * 8}px)`,
                        opacity: 0.7,
                      }}
                    />
                  ))}
                </div>

                <div className="text-left space-y-3">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-body mb-1">HEX Code</div>
                    <div className="flex items-center gap-3">
                      <code className="font-mono text-2xl font-bold text-white">{mixed.hex}</code>
                      <button
                        onClick={() => copyHex(mixed.hex)}
                        className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-all font-body"
                      >
                        {copiedHex ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedHex ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider font-body mb-1">RGB Values</div>
                    <div className="flex items-center gap-3">
                      <code className="font-mono text-base text-gray-300">
                        RGB({mixed.rgb.r}, {mixed.rgb.g}, {mixed.rgb.b})
                      </code>
                      <button
                        onClick={() => copyRgb(`RGB(${mixed.rgb.r}, ${mixed.rgb.g}, ${mixed.rgb.b})`)}
                        className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-all font-body"
                      >
                        {copiedRgb ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedRgb ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 font-body">
                    Mix: {color1?.name} {ratio}% + {color2?.name} {100 - ratio}%
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 mt-8">
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-300 font-body ${
                    savedSuccess
                      ? 'bg-green-500 text-white'
                      : 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg hover:shadow-orange-500/30'
                  }`}
                >
                  {savedSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  {savedSuccess ? 'Saved!' : 'Save This Shade'}
                </button>
                <button
                  onClick={() => { setColor1(null); setColor2(null); setRatio(50); }}
                  className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 font-body"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Another Mix
                </button>
              </div>
            </div>
          )}

          {/* Saved Shades */}
          {savedShades.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-12">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-lg font-bold text-white">Saved Shades</h3>
                <span className="text-xs text-gray-400 font-body">{savedShades.length} shade{savedShades.length !== 1 ? 's' : ''}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {savedShades.map((shade) => (
                  <div key={shade.id} className="group relative flex flex-col items-center gap-1.5">
                    <div
                      className="w-12 h-12 rounded-xl shadow-lg cursor-pointer hover:scale-110 transition-transform"
                      style={{ backgroundColor: shade.hex }}
                      title={shade.name}
                    />
                    <code className="text-[10px] text-gray-500 font-mono">{shade.hex}</code>
                    <button
                      onClick={() => removeShade(shade.id)}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Remove shade"
                    >
                      <Trash2 className="w-2.5 h-2.5 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Wall Visualizer */}
      <section className="py-16 bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-white mb-3">See It on Your Walls</h2>
            <p className="text-gray-400 font-body">
              Preview how your chosen shade could transform a space.
            </p>
          </div>

          {/* Room selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {ROOMS.map((room) => (
              <button
                key={room.id}
                onClick={() => setSelectedRoom(room.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 font-body ${
                  selectedRoom === room.id
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {room.label}
              </button>
            ))}
          </div>

          {/* Room preview */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8">
            <div className="relative">
              <img src={currentRoom.image} alt={currentRoom.label} className="w-full h-72 sm:h-96 object-cover" />
              {/* Color overlay on wall */}
              <div
                className="absolute inset-0 transition-all duration-700 mix-blend-color"
                style={{ backgroundColor: mixedColorStyle, opacity: mixed ? 0.45 : 0 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              {/* Room label + color badge */}
              <div className="absolute top-4 left-4 flex items-center gap-3">
                <div className="bg-black/40 backdrop-blur-sm border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-xl font-body">
                  {currentRoom.label}
                </div>
                {mixed && (
                  <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-xl">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: mixed.hex }} />
                    <span className="text-white text-xs font-mono">{mixed.hex}</span>
                  </div>
                )}
              </div>

              {!mixed && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/50 backdrop-blur-sm border border-white/10 text-white text-sm px-6 py-3 rounded-xl font-body">
                    Select two colours above to preview on this room
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Legend */}
          {mixed && (
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 font-body">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gray-700" />
                Original Wall
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: mixed.hex }} />
                Your Selected Colour
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Expert Help CTA */}
      {mixed && (
        <section className="py-16 bg-transparent">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center border border-white/10">
              <div
                className="absolute inset-0 opacity-10"
                style={{ background: `radial-gradient(ellipse at center, ${mixed.hex}, transparent 70%)` }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl shadow-lg" style={{ backgroundColor: mixed.hex }} />
                  <div className="text-left">
                    <div className="text-white font-semibold">Your Selected Shade</div>
                    <div className="text-gray-400 font-mono text-sm">{mixed.hex}</div>
                    <div className="text-gray-500 font-mono text-xs">
                      RGB({mixed.rgb.r}, {mixed.rgb.g}, {mixed.rgb.b})
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">Love This Colour?</h3>
                <p className="text-gray-400 mb-8 font-body">
                  Need help finding the right paint product or finish for your project? 
                  Contact Surya Agencies for expert assistance.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href={`https://wa.me/919876543210?text=Hi%20Surya%20Agencies!%20I%20created%20a%20custom%20colour%20using%20your%20mixer.%20%0AHex:%20${mixed.hex}%0ARGB(${mixed.rgb.r},%20${mixed.rgb.g},%20${mixed.rgb.b})%0AMix:%20${color1?.name}%20${ratio}%25%20+%20${color2?.name}%20${100 - ratio}%25%0AI%20need%20help%20finding%20the%20right%20product%20for%20this%20shade.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl font-body"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us About This Colour
                  </a>
                  <Link
                    to="/contact"
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl font-body"
                  >
                    Get Expert Advice
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      </div>
    </div>
  );
}
