import { Phone, ArrowDown, PawPrint } from 'lucide-react';
import { clinicData, heroImage } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';

export function Hero() {
  const { t } = useLang();

  const scrollToClinic = () => {
    const el = document.querySelector('#clinica');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Veterinaria examinando a un perro durante una revisión"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/85 via-brand-900/70 to-brand-800/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-1/4 -right-20 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-brand-300/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-8xl mx-auto container-px w-full pt-24 pb-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <PawPrint className="w-4 h-4 text-brand-200" />
            <span className="text-xs sm:text-sm text-white/90 font-500 tracking-wide">
              {t.hero.eyebrow}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-display-xl font-display font-600 text-white text-balance animate-fade-in-up">
            {t.hero.title}
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 text-lg sm:text-xl text-white/85 leading-relaxed max-w-xl animate-fade-in-up"
            style={{ animationDelay: '0.15s' }}
          >
            {t.hero.subtitle}
          </p>

          {/* Buttons */}
          <div
            className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <a
              href={`tel:${clinicData.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2.5 bg-brand-500 hover:bg-brand-400 text-white text-base font-600 px-8 py-4 rounded-full transition-all shadow-hero hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              <Phone className="w-5 h-5" />
              {t.hero.cta}
            </a>
            <button
              onClick={scrollToClinic}
              className="inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/20 text-white text-base font-500 px-8 py-4 rounded-full transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              {t.hero.knowUs}
              <ArrowDown className="w-5 h-5" />
            </button>
          </div>

          {/* Quick info bar */}
          <div
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70 animate-fade-in-up"
            style={{ animationDelay: '0.45s' }}
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-300" />
              {clinicData.address.street}, {clinicData.address.postalCode} {t.hero.addressInfo}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-300" />
              {clinicData.phone}
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
        <span className="text-xs text-white/50 tracking-widest uppercase">{t.hero.scroll}</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent">
          <div className="w-px h-4 bg-white animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}
