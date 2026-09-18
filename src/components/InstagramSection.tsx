import { Instagram, ArrowUpRight } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function InstagramSection() {
  const { t } = useLang();

  return (
    <section className="py-24 sm:py-32 bg-sand-50">
      <div className="max-w-5xl mx-auto container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-white border border-sand-100 shadow-card px-6 py-16 sm:px-16 sm:py-20 text-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-b from-brand-50/60 to-transparent -z-10" />

            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white mb-6 shadow-soft">
              <Instagram className="w-8 h-8" strokeWidth={1.8} />
            </div>

            <h2 className="text-display-md font-display font-600 text-sand-900 mb-3 text-balance">
              {t.instagramSection.title}
            </h2>
            <p className="text-lg text-brand-600 font-500 mb-8">{clinicData.instagram}</p>

            <a
              href={clinicData.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-sand-900 hover:bg-sand-800 text-white text-base font-500 px-7 py-3.5 rounded-full transition-all shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 active:scale-[0.98]"
            >
              {t.instagramSection.cta}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
