import { SALON_BRAND, SALON_IMAGES } from '../config/salon';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#EADFD2] py-20 text-[#171717] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interior photograph */}
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[540px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full border border-[#B99A70]/60 sm:block"
              />
              <div className="relative h-full w-full overflow-hidden bg-[#171717]">
                <SalonImage
                  src={SALON_IMAGES.aboutLounge}
                  alt="Warm travertine reception desk and serene client waiting lounge at Walk In Unisex Salon"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  fallbackTitle="Walk In Unisex Salon"
                  fallbackSubtitle="Reception & Lounge"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial narrative */}
          <Reveal delayMs={100} className="flex flex-col justify-center lg:col-span-6 lg:pl-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#7B603B]">
              About Us
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#171717] text-balance"
            >
              {SALON_BRAND.aboutHeading}
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.75] text-[#171717]/82 sm:text-base">
              {SALON_BRAND.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#171717]/15 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#171717]">
                  Welcoming to All
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
                  Thoughtful hair, skin, and grooming services tailored comfortably for both women and men.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#171717]">
                  Calm &amp; Unhurried
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
                  Clean stations, warm lighting, and attentive consultations before every service begins.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center border-b border-[#171717] pb-1 text-sm font-medium tracking-[0.04em] text-[#171717] transition-colors hover:border-[#7B603B] hover:text-[#7B603B]"
              >
                View our full service menu
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
