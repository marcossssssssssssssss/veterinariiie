import { Phone, MapPin, Instagram, PawPrint } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import { useLang } from '@/context/LanguageContext';

export function Footer() {
  const { t } = useLang();

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-brand-950 text-sand-200">
      <div className="max-w-8xl mx-auto container-px py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-600">
                <PawPrint className="w-5 h-5 text-white" />
              </span>
              <span className="font-display text-base font-600 text-white">
                Centre Veterinari Ballester
              </span>
            </div>
            <p className="text-sm text-sand-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-600 text-sand-400 tracking-widest uppercase mb-4">
              {t.footer.navTitle}
            </h4>
            <ul className="space-y-2.5">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(link.href, e)}
                    className="text-sm text-sand-300 hover:text-brand-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={clinicData.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sand-300 hover:text-brand-300 transition-colors"
                >
                  {t.footer.instagram}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-600 text-sand-400 tracking-widest uppercase mb-4">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-sand-300">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-400 flex-shrink-0" />
                <span>
                  {clinicData.address.street} · {clinicData.address.postalCode}{' '}
                  {clinicData.address.city} · {clinicData.address.neighborhood}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${clinicData.phoneRaw}`}
                  className="flex items-center gap-3 text-sand-300 hover:text-brand-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  {clinicData.phone}
                </a>
              </li>
              <li>
                <a
                  href={clinicData.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sand-300 hover:text-brand-300 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  {clinicData.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-brand-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sand-500">
            © {new Date().getFullYear()} Centre Veterinari Ballester. {t.footer.rights}
          </p>
          <p className="text-xs text-sand-500">
            {t.footer.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
