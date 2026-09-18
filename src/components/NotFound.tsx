import { PawPrint, ArrowLeft, Home } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { clinicData } from '@/data/clinic';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export function NotFound() {
  const { t } = useLang();

  const backHome = () => {
    window.location.href = '/';
  };

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 -right-20 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-brand-300/10 rounded-full blur-3xl" />

      {/* Language switcher */}
      <div className="absolute top-6 right-5 sm:right-8 z-20">
        <LanguageSwitcher variant="dark" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto container-px text-center">
        {/* Big 404 */}
        <div className="mb-8 animate-fade-in-up">
          <div className="relative inline-block">
            <span className="font-display text-[8rem] sm:text-[12rem] font-700 text-white/10 leading-none select-none">
              404
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-brand-500 shadow-hero">
                <PawPrint className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </span>
            </span>
          </div>
        </div>

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2 mb-6 animate-fade-in-up">
          <PawPrint className="w-4 h-4 text-brand-200" />
          <span className="text-xs sm:text-sm text-white/90 font-500 tracking-wide">
            {t.notFound.eyebrow}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-display-md font-display font-600 text-white mb-5 text-balance animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {t.notFound.title}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/80 max-w-lg mx-auto mb-9 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {t.notFound.subtitle}
        </p>

        {/* Button */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button
            onClick={backHome}
            className="inline-flex items-center gap-2.5 bg-brand-500 hover:bg-brand-400 text-white text-base font-600 px-8 py-4 rounded-full transition-all shadow-hero hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            <Home className="w-5 h-5" />
            {t.notFound.backHome}
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </button>
        </div>

        {/* Contact link */}
        <p className="mt-12 text-sm text-white/50 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {clinicData.phone} · {clinicData.address.street}, {clinicData.address.postalCode} {clinicData.address.city}
        </p>
      </div>
    </section>
  );
}
