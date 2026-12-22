import { ArrowDownRight } from 'lucide-react';
import { SALON_BRAND, SALON_IMAGES } from '../config/salon';
import { SalonImage } from './SalonImage';

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Welcome to Walk In Unisex Salon"
      className="relative flex min-h-[90svh] w-full items-end overflow-hidden bg-[#171717] pb-16 pt-28 sm:pb-20 lg:min-h-[94svh] lg:items-center lg:pb-24 lg:pt-32"
    >
      {/* Background photograph */}
      <div className="absolute inset-0">
        <SalonImage
          src={SALON_IMAGES.heroInterior}
          alt="Walk In Unisex Salon interior featuring arched champagne gold mirrors, charcoal stone floor, and modern styling chairs"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/92 via-[#171717]/52 to-[#171717]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/75 via-[#171717]/25 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-[#B99A70]" />
            <p className="text-xs font-medium tracking-[0.2em] text-[#EADFD2]">
              Hair, Beauty &amp; Grooming
            </p>
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.9rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FFFFFF] text-balance">
            {SALON_BRAND.heroHeadline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EADFD2]/92 sm:text-lg">
            {SALON_BRAND.heroSubtitle}
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#appointment"
              className="inline-flex min-h-[48px] items-center justify-center bg-[#B99A70] px-7 py-3 text-sm font-semibold tracking-[0.06em] text-[#171717] transition-colors duration-200 hover:bg-[#CEB38D] whitespace-nowrap shrink-0"
            >
              Book an Appointment
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#EADFD2]/45 bg-[#171717]/25 px-7 py-3 text-sm font-medium tracking-[0.04em] text-[#FFFFFF] backdrop-blur-xs transition-colors duration-200 hover:border-[#B99A70] hover:bg-[#171717]/55 whitespace-nowrap shrink-0"
            >
              Explore Services
              <ArrowDownRight className="h-4 w-4 text-[#B99A70]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quiet bottom service discipline line */}
        <div className="mt-14 hidden items-center justify-between border-t border-[#EADFD2]/20 pt-6 text-xs tracking-[0.12em] text-[#EADFD2]/80 md:flex">
          <div className="flex items-center gap-3">
            <span>Hair Services</span>
            <span aria-hidden="true" className="text-[#B99A70]">·</span>
            <span>Beauty Services</span>
            <span aria-hidden="true" className="text-[#B99A70]">·</span>
            <span>Grooming</span>
            <span aria-hidden="true" className="text-[#B99A70]">·</span>
            <span>Bridal &amp; Nail Care</span>
          </div>
          <a
            href="#about"
            className="transition-colors hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
          >
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
