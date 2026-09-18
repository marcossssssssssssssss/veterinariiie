import { HeartHandshake, Stethoscope, MapPin, type LucideIcon } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';

const iconMap: Record<string, LucideIcon> = {
  HeartHandshake,
  Stethoscope,
  MapPin,
};

export function Highlights() {
  const { t } = useLang();

  return (
    <section className="relative -mt-16 sm:-mt-20 z-20 max-w-8xl mx-auto container-px">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {t.highlights.map((item, i) => {
          const Icon = iconMap[item.icon] ?? HeartHandshake;
          return (
            <Reveal key={item.title} delay={i * 100}>
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="w-6 h-6" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-600 text-sand-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-sand-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
