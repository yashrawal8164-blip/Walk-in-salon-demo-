import { WHY_CHOOSE_US } from '../config/salon';
import { Reveal } from './Reveal';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-[#EADFD2] py-20 text-[#171717] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="grid grid-cols-1 gap-8 border-b border-[#171717]/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#7B603B]">
              Why Choose Us
            </p>
            <h2
              id="why-us-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#171717] text-balance"
            >
              Built around clarity, comfort, and dependable care.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#171717]/75 lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Every detail of Walk In Unisex Salon is designed to keep your visit relaxed, straightforward, and tailored to your look.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={Math.min((idx % 3) * 70, 140)}
              className={idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <article className="flex h-full flex-col justify-between border border-[#171717]/12 bg-[#F3ECE3]/85 p-7 transition-colors duration-200 hover:border-[#B99A70] sm:p-8">
                <div>
                  <span className="font-serif text-3xl font-normal tabular-nums text-[#7B603B]">
                    {item.index}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#171717]/78">
                    {item.description}
                  </p>
                </div>
                <span aria-hidden="true" className="mt-7 block h-px w-10 bg-[#B99A70]" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
