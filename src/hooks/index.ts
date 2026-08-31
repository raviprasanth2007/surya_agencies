import { useState, useEffect, useRef, useCallback } from 'react';

export function useScrollReveal() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export function useCounter(target: number, duration: number = 2000, isVisible: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return count;
}

export function useScrollHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrolled;
}

export function useSavedShades() {
  const [savedShades, setSavedShades] = useState<Array<{
    id: string;
    hex: string;
    rgb: { r: number; g: number; b: number };
    name: string;
    savedAt: number;
  }>>(() => {
    try {
      const stored = localStorage.getItem('surya_saved_shades');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const saveShade = useCallback((shade: {
    hex: string;
    rgb: { r: number; g: number; b: number };
    name: string;
  }) => {
    const newShade = {
      ...shade,
      id: Date.now().toString(),
      savedAt: Date.now(),
    };
    setSavedShades(prev => {
      const updated = [newShade, ...prev].slice(0, 20);
      localStorage.setItem('surya_saved_shades', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeShade = useCallback((id: string) => {
    setSavedShades(prev => {
      const updated = prev.filter(s => s.id !== id);
      localStorage.setItem('surya_saved_shades', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearShades = useCallback(() => {
    setSavedShades([]);
    localStorage.removeItem('surya_saved_shades');
  }, []);

  return { savedShades, saveShade, removeShade, clearShades };
}

export function useClipboard() {
  const [copied, setCopied] = useState(false);

  const copy = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return { copy, copied };
}
