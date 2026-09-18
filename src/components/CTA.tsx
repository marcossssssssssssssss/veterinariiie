import { Phone } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function CTA() {
  const { t } = useLang();

  return (
    <section className="py-20 sm:py-28 bg-sand-50">
      <div className="max-w-5xl mx-auto container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 px-6 py-16 sm:px-16 sm:py-20 text-center shadow-hero">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-300/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

            <div className="relative z-10">
              <h2 className="text-display-md font-display font-600 text-white mb-5 text-balance">
                {t.cta.title}
              </h2>
              <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-9 leading-relaxed">
                {t.cta.body}
              </p>
              <a
                href={`tel:${clinicData.phoneRaw}`}
                className="inline-flex items-center gap-3 bg-white hover:bg-brand-50 text-brand-700 text-lg font-600 px-8 py-4 rounded-full transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                <Phone className="w-5 h-5" />
                {t.cta.callNow} {clinicData.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
