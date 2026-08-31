import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  const whatsappMsg = encodeURIComponent(
    'Hi Surya Agencies, I need assistance with paint solutions for my project.'
  );

  return (
    <>
      {/* Desktop floating buttons */}
      <div className="fixed right-5 bottom-8 z-40 hidden sm:flex flex-col gap-3">
        <a
          href="tel:+919876543210"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-3 rounded-2xl shadow-xl hover:shadow-blue-300 transition-all duration-300 hover:-translate-y-1 group"
          aria-label="Call Us"
        >
          <Phone className="w-4 h-4" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
            Call Us
          </span>
        </a>
        <a
          href={`https://wa.me/919876543210?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-2xl shadow-xl hover:shadow-green-300 transition-all duration-300 hover:-translate-y-1 group"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile floating WhatsApp button */}
      <a
        href={`https://wa.me/919876543210?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-5 bottom-6 z-40 sm:hidden w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="WhatsApp Us"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold animate-pulse">
          1
        </span>
      </a>
    </>
  );
}
