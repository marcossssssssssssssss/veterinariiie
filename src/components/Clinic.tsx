import { Camera, PawPrint } from 'lucide-react';
import { clinicData, clinicImage } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function Clinic() {
  const { t } = useLang();

  return (
    <section id="clinica" className="py-24 sm:py-32 bg-white">
      <div className="max-w-8xl mx-auto container-px">
        
       {/* Section header */}
        <Reveal className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-600 text-brand-600 tracking-widest uppercase mb-4">
            <img 
              src="https://scontent-bcn1-1.cdninstagram.com/v/t51.82787-19/733194941_18192774901338487_6774513356531712911_n.jpg?stp=dst-jpg_s206x206_tt6&_nc_cat=105&ccb=7-5&_nc_sid=bf7eb4&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NDUuQzMifQ%3D%3D&_nc_ohc=e6hKYgGdElQQ7kNvwH6PovB&_nc_oc=AdozgFMT6A3pcQePmMpmFrFQQ3ZtlbsbUFFPJ3LeI_Zrn-jA7XHYg5A2dG2v-Ts1DDU&_nc_zt=24&_nc_ht=scontent-bcn1-1.cdninstagram.com&_nc_gid=uldxBAJzAcuk-UItA7J9Aw&_nc_ss=7baaf&oh=00_AQLtUtrBmFISQxzrVsQLfbekSDZ7n1AT0PudAEvU7MsY_Q&oe=6AB356E4" 
              className="w-4 h-4 object-contain" 
            />
            {t.clinic.eyebrow}
          </span>
          <h2 className="text-display-lg font-display font-600 text-sand-900 mb-6 text-balance">
            {t.clinic.title}
          </h2>
          <p className="text-xl sm:text-2xl font-display font-400 text-brand-700 leading-snug">
            {t.clinic.lead}
          </p>
        </Reveal>

        {/* Content: text + image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text */}
          <Reveal className="space-y-5">
            <p className="text-base sm:text-lg text-sand-700 leading-relaxed">
              {t.clinic.body}
            </p>
            <p className="text-base sm:text-lg text-sand-700 leading-relaxed">
              {t.clinic.body2}
            </p>

           {/* Feature list */}
            <ul className="pt-4 space-y-3">
              {t.clinic.features.map((feat) => (
                <li key={feat} className="flex items-center gap-3 text-sand-800">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center">
                    <img 
                      src="https://scontent-bcn1-1.cdninstagram.com/v/t51.82787-19/733194941_18192774901338487_6774513356531712911_n.jpg?stp=dst-jpg_s206x206_tt6&_nc_cat=105&ccb=7-5&_nc_sid=bf7eb4&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NDUuQzMifQ%3D%3D&_nc_ohc=e6hKYgGdElQQ7kNvwH6PovB&_nc_oc=AdozgFMT6A3pcQePmMpmFrFQQ3ZtlbsbUFFPJ3LeI_Zrn-jA7XHYg5A2dG2v-Ts1DDU&_nc_zt=24&_nc_ht=scontent-bcn1-1.cdninstagram.com&_nc_gid=uldxBAJzAcuk-UItA7J9Aw&_nc_ss=7baaf&oh=00_AQLtUtrBmFISQxzrVsQLfbekSDZ7n1AT0PudAEvU7MsY_Q&oe=6AB356E4" 
                      className="w-3 h-3 object-contain rounded-full" 
                    />
                  </span>
                  <span className="text-sm sm:text-base">{feat}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Image with decorative frame */}
          <Reveal delay={150}>
            <div className="relative">
              <div className="absolute -inset-3 sm:-inset-4 bg-brand-50 rounded-3xl -z-10" />
              <div className="relative rounded-2xl overflow-hidden shadow-card aspect-[4/5]">
                <img
                  src={clinicImage}
                  alt="Veterinaria atendiendo a una mascota en consulta"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/30 to-transparent" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interior photo placeholders */}
        <div className="mt-20 sm:mt-24">
          <Reveal className="flex items-center gap-3 mb-8">
            <Camera className="w-5 h-5 text-brand-500" />
            <h3 className="text-lg font-display font-600 text-sand-800">
              {t.clinic.comingTitle}
            </h3>
          </Reveal>
          <p className="text-sm text-sand-500 mb-8 max-w-2xl">
            {t.clinic.comingDesc}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {t.interiorPhotos.map((photo, i) => (
              <Reveal
                key={photo.label}
                delay={i * 60}
                className="group relative aspect-square rounded-xl border-2 border-dashed border-sand-200 hover:border-brand-300 bg-sand-50 hover:bg-brand-50/50 transition-colors flex flex-col items-center justify-center p-4 cursor-default"
              >
                <Camera className="w-6 h-6 text-sand-300 group-hover:text-brand-400 transition-colors mb-2" />
                <span className="text-xs text-sand-500 group-hover:text-brand-600 font-500 text-center transition-colors">
                  {photo.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
