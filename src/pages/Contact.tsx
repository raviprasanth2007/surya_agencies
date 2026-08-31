import { useState, useRef, useEffect } from 'react';
import { MapPin, Clock, Phone, MessageCircle, CheckCircle2, Send } from 'lucide-react';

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

const PRODUCT_OPTIONS = [
  'Interior Paint', 'Exterior Paint', 'Interior Emulsion', 'Exterior Emulsion',
  'Acrylic Paint', 'Acrylic Distemper', 'Wood Paint', 'Metal Paint',
  'Wall Primer', 'Wall Putty', 'Spray Paint', 'General Enquiry',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
    }, 1500);
  };

  const whatsappMsg = `Hi Surya Agencies!%0AName: ${encodeURIComponent(form.name || 'Customer')}%0APhone: ${encodeURIComponent(form.phone || '')}%0AProduct: ${encodeURIComponent(form.product || 'General Enquiry')}%0AMessage: ${encodeURIComponent(form.message || 'I need paint advice.')}`;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-36 bg-gradient-to-br from-[#0A1420] via-[#1A1030] to-[#0F1A2E] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 40% 60%, #F97316 0%, transparent 50%), radial-gradient(circle at 70% 30%, #8B5CF6 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealSection>
            <span className="text-orange-400 text-sm font-semibold tracking-widest uppercase font-body">Contact Us</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
              Let's Find the Right Colour for Your Space.
            </h1>
            <p className="text-white/60 text-lg font-body">
              Reach out to our team for product enquiries, colour advice, and paint solutions.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <RevealSection>
              <div className="bg-white rounded-3xl p-8 shadow-[0_4px_32px_rgba(0,0,0,0.08)]">
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Send an Enquiry</h2>
                <p className="text-gray-500 text-sm mb-8 font-body">We'll get back to you as soon as possible.</p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-gray-900 mb-2">Enquiry Sent!</h3>
                    <p className="text-gray-500 font-body mb-6">Thank you for reaching out. We'll contact you shortly.</p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', product: '', message: '' }); }}
                      className="text-orange-500 hover:text-orange-600 text-sm font-semibold font-body"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5 font-body" htmlFor="name">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-colors font-body"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5 font-body" htmlFor="phone">
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Your phone number"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-colors font-body"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5 font-body" htmlFor="email">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-colors font-body"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5 font-body" htmlFor="product">
                        Product or Service Needed
                      </label>
                      <select
                        id="product"
                        name="product"
                        value={form.product}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-colors font-body"
                      >
                        <option value="">Select a product / service</option>
                        {PRODUCT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5 font-body" htmlFor="message">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or requirement..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-colors resize-none font-body"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 font-body"
                      >
                        {submitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Submit Enquiry
                          </>
                        )}
                      </button>
                      <a
                        href={`https://wa.me/919876543210?text=${whatsappMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3.5 px-5 rounded-xl transition-all duration-300 font-body"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </RevealSection>

            {/* Contact Info */}
            <RevealSection delay={200}>
              <div className="space-y-6">
                {/* Info Cards */}
                {[
                  {
                    icon: MapPin,
                    color: '#F97316',
                    bg: '#FFF7ED',
                    title: 'Visit Our Store',
                    content: (
                      <div className="text-gray-500 text-sm font-body leading-relaxed">
                        Opposite Tex Tool,<br />
                        Sathy Road, Ganapathy,<br />
                        Coimbatore – 641006,<br />
                        Tamil Nadu
                      </div>
                    ),
                    action: (
                      <a
                        href="https://maps.google.com/?q=Ganapathy+Coimbatore"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-500 hover:text-orange-600 text-sm font-semibold font-body mt-2 inline-block"
                      >
                        Get Directions →
                      </a>
                    ),
                  },
                  {
                    icon: Clock,
                    color: '#3B82F6',
                    bg: '#EFF6FF',
                    title: 'Business Hours',
                    content: (
                      <div className="text-sm font-body space-y-1">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Monday – Saturday</span>
                          <span className="text-green-600 font-medium">9:00 AM – 8:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sunday</span>
                          <span className="text-red-500 font-medium">Closed</span>
                        </div>
                      </div>
                    ),
                    action: null,
                  },
                  {
                    icon: Phone,
                    color: '#10B981',
                    bg: '#ECFDF5',
                    title: 'Call / WhatsApp',
                    content: (
                      <div className="flex flex-col gap-3 mt-1">
                        <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-700 hover:text-green-600 text-sm font-body transition-colors">
                          <Phone className="w-4 h-4 text-green-500 flex-shrink-0" />
                          +91 98765 43210
                        </a>
                        <a
                          href="https://wa.me/919876543210"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 text-gray-700 hover:text-green-600 text-sm font-body transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          Chat on WhatsApp
                        </a>
                      </div>
                    ),
                    action: null,
                  },
                ].map(({ icon: Icon, color, bg, title, content, action }) => (
                  <div key={title} className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.07)] flex gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: bg }}>
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-semibold text-gray-900 mb-2">{title}</h3>
                      {content}
                      {action}
                    </div>
                  </div>
                ))}

                {/* Map */}
                <div className="rounded-2xl overflow-hidden h-56 shadow-[0_4px_20px_rgba(0,0,0,0.07)]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.524!2d76.9754!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7ca20e7d5f3%3A0x0!2sGanapathy%2C+Coimbatore%2C+Tamil+Nadu!5e0!3m2!1sen!2sin!4v1617180000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Store Location"
                  />
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
