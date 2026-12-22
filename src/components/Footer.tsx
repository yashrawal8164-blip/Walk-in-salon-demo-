import { Instagram, MessageCircle } from 'lucide-react';
import {
  SALON_BRAND,
  SALON_CONTACT,
  SERVICE_CATEGORIES,
  buildWhatsAppUrl,
  isSafeHttpUrl,
} from '../config/salon';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SALON_BRAND.name}, I would like to inquire about an appointment.`,
  );
  const instagramHref =
    SALON_CONTACT.instagramUrl && isSafeHttpUrl(SALON_CONTACT.instagramUrl)
      ? SALON_CONTACT.instagramUrl
      : null;

  return (
    <footer className="border-t border-[#EADFD2]/15 bg-[#171717] text-[#EADFD2]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-serif text-2xl font-medium tracking-[0.14em] text-[#FFFFFF]"
            >
              {SALON_BRAND.name}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#EADFD2]/72">
              {SALON_BRAND.heroSubtitle}
            </p>

            {(whatsappUrl || instagramHref) && (
              <div className="mt-6 flex items-center gap-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact us on WhatsApp"
                    className="flex h-10 w-10 items-center justify-center border border-[#EADFD2]/25 text-[#EADFD2] transition-colors hover:border-[#B99A70] hover:text-[#B99A70]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {instagramHref && (
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Instagram"
                    className="flex h-10 w-10 items-center justify-center border border-[#EADFD2]/25 text-[#EADFD2] transition-colors hover:border-[#B99A70] hover:text-[#B99A70]"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#B99A70]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EADFD2]/78">
              <li>
                <a href="#about" className="transition-colors hover:text-[#FFFFFF]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#FFFFFF]">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#FFFFFF]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#why-us" className="transition-colors hover:text-[#FFFFFF]">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#appointment" className="transition-colors hover:text-[#FFFFFF]">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#B99A70]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EADFD2]/78">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.key}>
                  <a href="#services" className="transition-colors hover:text-[#FFFFFF]">
                    {category.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#B99A70]">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#EADFD2]/78">
              <p>
                {SALON_CONTACT.address || 'Salon address to be confirmed'}
              </p>
              <p className="tabular-nums">
                {SALON_CONTACT.phoneDisplay || 'Contact number to be confirmed'}
              </p>
              {SALON_CONTACT.email && (
                <p>
                  <a
                    href={`mailto:${SALON_CONTACT.email}`}
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    {SALON_CONTACT.email}
                  </a>
                </p>
              )}
              {SALON_CONTACT.openingHours.length > 0 ? (
                <p>{SALON_CONTACT.openingHours[0].days}: {SALON_CONTACT.openingHours[0].hours}</p>
              ) : (
                <p>Opening hours to be confirmed</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#EADFD2]/15 pt-8 text-xs text-[#EADFD2]/60 sm:flex-row sm:items-center">
          <p>
            &copy; {SALON_BRAND.copyrightYear} {SALON_BRAND.name}. All rights reserved.
          </p>
          <a href="#top" className="transition-colors hover:text-[#FFFFFF]">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
