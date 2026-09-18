import {
  ShieldCheck,
  Scissors,
  ScanLine,
  TestTube,
  HeartPulse,
  Sparkles,
  Apple,
  PawPrint,
  type LucideIcon,
} from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Scissors,
  ScanLine,
  TestTube,
  HeartPulse,
  Sparkles,
  Apple,
  PawPrint,
};

export function Services() {
  const { t } = useLang();

  return (
    <section id="servicios" className="py-24 sm:py-32 bg-sand-50">
      <div className="max-w-8xl mx-auto container-px">
        {/* Section header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-600 text-brand-600 tracking-widest uppercase mb-4">
            <PawPrint className="w-4 h-4" />
            {t.services.eyebrow}
          </span>
          <h2 className="text-display-lg font-display font-600 text-sand-900 mb-4 text-balance">
            {t.services.title}
          </h2>
          <p className="text-base sm:text-lg text-sand-600">
            {t.services.subtitle}
          </p>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.services.items.map((service, i) => {
            const Icon = iconMap[service.icon] ?? PawPrint;
            return (
              <Reveal key={service.name} delay={(i % 4) * 80}>
                <div className="group bg-white rounded-2xl p-6 sm:p-7 shadow-soft hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 h-full border border-sand-100">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 mb-5">
                    <Icon className="w-6 h-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-display font-600 text-sand-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-sand-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
