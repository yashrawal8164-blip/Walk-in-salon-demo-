import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  SALON_BRAND,
  SALON_CONTACT,
  buildWhatsAppUrl,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  isSafeHttpUrl,
} from '../config/salon';
import { Reveal } from './Reveal';

export function ContactSection() {
  const mapsEmbedUrl = getGoogleMapsEmbedUrl();
  const mapsDirectionsUrl = getGoogleMapsDirectionsUrl();
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SALON_BRAND.name}, I would like to inquire about your services and availability.`,
  );
  const instagramHref =
    SALON_CONTACT.instagramUrl && isSafeHttpUrl(SALON_CONTACT.instagramUrl)
      ? SALON_CONTACT.instagramUrl
      : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FFFFFF] py-20 text-[#171717] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#7B603B]">
            Contact &amp; Location
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#171717] text-balance"
          >
            Visit us or reach out directly.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Contact details */}
          <Reveal className="flex flex-col justify-between border border-[#171717]/12 bg-[#F3ECE3]/55 p-7 sm:p-9 lg:col-span-5">
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4 border-b border-[#171717]/10 pb-6">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#7B603B]" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#171717]">
                    Salon Address
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]/80">
                    {SALON_CONTACT.address || 'To be updated once confirmed by Walk In Unisex Salon.'}
                  </p>
                </div>
              </div>

              {/* Contact Number */}
              <div className="flex items-start gap-4 border-b border-[#171717]/10 pb-6">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#7B603B]" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#171717]">
                    Contact Number
                  </h3>
                  {SALON_CONTACT.phoneDisplay ? (
                    <a
                      href={
                        SALON_CONTACT.phoneHref
                          ? `tel:${SALON_CONTACT.phoneHref.replace(/[^\d+]/g, '')}`
                          : `tel:${SALON_CONTACT.phoneDisplay.replace(/[^\d+]/g, '')}`
                      }
                      className="mt-2 inline-block text-sm font-medium tabular-nums text-[#171717] underline-offset-4 hover:text-[#7B603B] hover:underline"
                    >
                      {SALON_CONTACT.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-[#171717]/75">
                      To be updated once confirmed by Walk In Unisex Salon.
                    </p>
                  )}
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#7B603B]" strokeWidth={1.6} aria-hidden="true" />
                <div className="w-full">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#171717]">
                    Opening Hours
                  </h3>
                  {SALON_CONTACT.openingHours.length > 0 ? (
                    <ul className="mt-2 space-y-1.5 text-sm text-[#171717]/80">
                      {SALON_CONTACT.openingHours.map((entry) => (
                        <li key={entry.days} className="flex items-center justify-between gap-4">
                          <span>{entry.days}</span>
                          <span className="tabular-nums font-medium text-[#171717]">
                            {entry.hours}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-[#171717]/75">
                      To be updated once confirmed by Walk In Unisex Salon.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Action buttons: WhatsApp & Instagram */}
            <div className="mt-9 flex flex-col gap-3 border-t border-[#171717]/10 pt-7 sm:flex-row">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#2A2A2A] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#B99A70]" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : (
                <a
                  href="#appointment"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#2A2A2A] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#B99A70]" aria-hidden="true" />
                  Book Online
                </a>
              )}

              {instagramHref ? (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-[#171717]/25 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#171717] transition-colors hover:border-[#171717] whitespace-nowrap"
                >
                  <Instagram className="h-4 w-4 text-[#7B603B]" aria-hidden="true" />
                  {SALON_CONTACT.instagramHandle || 'Instagram'}
                </a>
              ) : (
                <span className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-[#171717]/15 px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#171717]/55 whitespace-nowrap">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram pending
                </span>
              )}
            </div>
          </Reveal>

          {/* Right: Google Maps location */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="flex h-full min-h-[360px] flex-col overflow-hidden border border-[#171717]/12 bg-[#EADFD2]">
              {mapsEmbedUrl ? (
                <>
                  <iframe
                    title={`${SALON_BRAND.name} location on Google Maps`}
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[360px] w-full flex-1 border-0"
                  />
                  {mapsDirectionsUrl && (
                    <div className="flex items-center justify-between border-t border-[#171717]/12 bg-[#FFFFFF] px-5 py-3.5 text-xs">
                      <span className="truncate font-medium text-[#171717]">
                        {SALON_CONTACT.address || SALON_CONTACT.googleMapsQuery}
                      </span>
                      <a
                        href={mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-4 inline-flex shrink-0 items-center gap-1.5 font-semibold tracking-[0.06em] text-[#7B603B] hover:text-[#171717]"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <div className="relative flex h-full min-h-[360px] flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EADFD2] via-[#F3ECE3] to-[#E2D4C3] p-8 text-center">
                  {/* Architectural hairline map grid motif */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-35"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(23,23,23,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.12) 1px, transparent 1px)',
                      backgroundSize: '48px 48px',
                    }}
                  />
                  <div className="relative max-w-md border border-[#171717]/15 bg-[#FFFFFF]/95 p-8 shadow-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#B99A70] bg-[#171717] text-[#B99A70]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#171717]">
                      Google Maps Location
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#171717]/75">
                      Add the salon’s verified street address or Google Maps query in{' '}
                      <code className="font-mono text-xs text-[#171717]">src/config/salon.ts</code>{' '}
                      to display the live interactive map pin and directions link here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
