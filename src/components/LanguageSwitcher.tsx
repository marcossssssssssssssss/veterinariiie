import { useState, useRef, useEffect } from 'react';
import { Globe, Check } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { LANGS, type Lang } from '@/data/translations';

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
}

export function LanguageSwitcher({ variant = 'dark' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = LANGS.find((l) => l.code === lang)!;

  const baseClasses =
    variant === 'dark'
      ? 'text-white hover:bg-white/10'
      : 'text-sand-700 hover:bg-sand-100';

  const dropdownClasses =
    variant === 'dark'
      ? 'bg-white/95 backdrop-blur-md shadow-xl border border-white/20'
      : 'bg-white shadow-xl border border-sand-100';

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-500 transition-colors ${baseClasses}`}
        aria-label="Language"
      >
        <Globe className="w-4 h-4" />
        <span className="uppercase tracking-wide text-xs">{current.flag}</span>
      </button>

      {open && (
        <div
          className={`absolute right-0 mt-2 min-w-[140px] rounded-xl py-1.5 z-50 ${dropdownClasses}`}
        >
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code as Lang);
                setOpen(false);
              }}
              className={`flex items-center justify-between w-full px-4 py-2 text-sm transition-colors ${
                l.code === lang
                  ? 'text-brand-600 font-600'
                  : 'text-sand-700 hover:bg-brand-50'
              }`}
            >
              {l.label}
              {l.code === lang && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
