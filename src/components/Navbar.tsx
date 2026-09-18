import { useEffect, useState } from 'react';
import { Phone, Menu, X, PawPrint } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-8xl mx-auto container-px">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="flex items-center gap-2.5 group"
          >
            <span
              className={`flex items-center justify-center w-9 h-9 rounded-xl transition-colors ${
                scrolled ? 'bg-brand-600' : 'bg-white/15 backdrop-blur-sm'
              }`}
            >
              <PawPrint className="w-5 h-5 text-white" />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-sm sm:text-base font-600 tracking-tight transition-colors ${
                  scrolled ? 'text-sand-900' : 'text-white'
                }`}
              >
                Centre Veterinari
              </span>
              <span
                className={`text-[10px] sm:text-xs tracking-[0.2em] uppercase font-500 transition-colors ${
                  scrolled ? 'text-brand-600' : 'text-brand-200'
                }`}
              >
                Ballester
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {t.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-sm font-500 transition-colors relative group ${
                  scrolled ? 'text-sand-700 hover:text-brand-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    scrolled ? 'bg-brand-600' : 'bg-white'
                  }`}
                />
              </a>
            ))}
            <LanguageSwitcher variant={scrolled ? 'light' : 'dark'} />
            <a
              href={`tel:${clinicData.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-500 px-5 py-2.5 rounded-full transition-all shadow-soft hover:shadow-card-hover active:scale-[0.97]"
            >
              <Phone className="w-4 h-4" />
              {t.nav.askAppointment}
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-1 lg:hidden">
            <LanguageSwitcher variant={scrolled ? 'light' : 'dark'} />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                scrolled ? 'text-sand-900 hover:bg-sand-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Menú"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white ${
          mobileOpen ? 'max-h-[400px] shadow-soft' : 'max-h-0'
        }`}
      >
        <div className="container-px py-6 space-y-1">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block px-4 py-3 text-base font-500 text-sand-800 hover:bg-brand-50 hover:text-brand-700 rounded-xl transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${clinicData.phoneRaw}`}
            className="flex items-center justify-center gap-2 mt-3 bg-brand-600 text-white text-base font-500 px-5 py-3.5 rounded-xl"
          >
            <Phone className="w-5 h-5" />
            {t.nav.askAppointment} · {clinicData.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
