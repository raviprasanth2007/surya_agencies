import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Paint splash */}
        <div className="relative inline-flex items-center justify-center w-32 h-32 mb-8">
          <div className="w-28 h-28 rounded-full animate-splash-pulse" style={{ background: 'radial-gradient(circle, #F97316, #EF4444, #8B5CF6)', opacity: 0.8 }} />
          <span className="absolute font-display text-white font-bold text-4xl">404</span>
        </div>

        <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">Page Not Found</h1>
        <p className="text-gray-500 font-body mb-8">
          Looks like this page has been painted over. Let's get you back to the right place.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 font-body"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
