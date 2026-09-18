import { Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function Contact() {
  const { t } = useLang();

  const mapQuery = encodeURIComponent(
    `${clinicData.address.street}, ${clinicData.address.postalCode} ${clinicData.address.city}`
  );

  return (
    <section id="contacto" className="py-24 sm:py-32 bg-white">
      <div className="max-w-8xl mx-auto container-px">
      {/* Section header */}
        <Reveal className="max-w-2xl mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-600 text-brand-600 tracking-widest uppercase mb-4">
            <img 
              src="https://scontent-bcn1-1.cdninstagram.com/v/t51.82787-19/733194941_18192774901338487_6774513356531712911_n.jpg?stp=dst-jpg_s206x206_tt6&_nc_cat=105&ccb=7-5&_nc_sid=bf7eb4&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NDUuQzMifQ%3D%3D&_nc_ohc=e6hKYgGdElQQ7kNvwH6PovB&_nc_oc=AdozgFMT6A3pcQePmMpmFrFQQ3ZtlbsbUFFPJ3LeI_Zrn-jA7XHYg5A2dG2v-Ts1DDU&_nc_zt=24&_nc_ht=scontent-bcn1-1.cdninstagram.com&_nc_gid=uldxBAJzAcuk-UItA7J9Aw&_nc_ss=7baaf&oh=00_AQLtUtrBmFISQxzrVsQLfbekSDZ7n1AT0PudAEvU7MsY_Q&oe=6AB356E4" 
              className="w-4 h-4 object-contain" 
            />
            {t.contact.eyebrow}
          </span>
          <h2 className="text-display-lg font-display font-600 text-sand-900 text-balance">
            {t.contact.title}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact info */}
          <Reveal className="lg:col-span-2 space-y-6">
            {/* Address */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-sand-50 border border-sand-100">
              <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-brand-50 text-brand-600">
                <MapPin className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-sm font-600 text-sand-900 mb-1">{t.contact.address}</h3>
                <p className="text-sm text-sand-600 leading-relaxed">
                  {clinicData.address.street}
                  <br />
                  {clinicData.address.postalCode} {clinicData.address.city}
                  <br />
                  {clinicData.address.neighborhood}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-sand-50 border border-sand-100">
              <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-brand-50 text-brand-600">
                <Phone className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-600 text-sand-900 mb-1">{t.contact.phone}</h3>
                <p className="text-sm text-sand-600">{clinicData.phone}</p>
                <a
                  href={`tel:${clinicData.phoneRaw}`}
                  className="inline-flex items-center gap-2 mt-3 bg-brand-600 hover:bg-brand-700 text-white text-sm font-500 px-5 py-2.5 rounded-full transition-all shadow-soft hover:shadow-card-hover active:scale-[0.97]"
                >
                  <Phone className="w-4 h-4" />
                  {t.contact.callNow}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-sand-50 border border-sand-100">
              <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-brand-50 text-brand-600">
                <Clock className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-600 text-sand-900 mb-1">
                  {t.contact.hoursLabel}
                </h3>
                {clinicData.hours.schedule.map((s, i) => (
                  <div key={i} className="text-sm text-sand-600 space-y-0.5">
                    <p className="font-500 text-sand-700">{s.days}</p>
                    <p>
                      {t.contact.morning}: <span className="text-sand-600">{s.morning}</span>
                    </p>
                    <p>
                      {t.contact.afternoon}: <span className="text-sand-600">{s.afternoon}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Instagram */}
            <a
              href={clinicData.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-br from-brand-50 to-sand-50 border border-sand-100 hover:shadow-card transition-all group"
            >
              <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white group-hover:scale-105 transition-transform">
                <Instagram className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-sm font-600 text-sand-900">{t.contact.instagram}</h3>
                <p className="text-sm text-brand-600 group-hover:text-brand-700">
                  {clinicData.instagram}
                </p>
              </div>
            </a>
          </Reveal>

          {/* Map */}
          <Reveal delay={150} className="lg:col-span-3">
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-card border border-sand-100">
              <iframe
                title="Mapa Centre Veterinari Ballester"
                src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-full min-h-[400px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
