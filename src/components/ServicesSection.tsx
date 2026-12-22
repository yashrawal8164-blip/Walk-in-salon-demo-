import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ACTIVE_SERVICES,
  SERVICE_CATEGORIES,
  SalonServiceItem,
  ServiceCategoryKey,
} from '../config/salon';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

type FilterKey = 'all' | ServiceCategoryKey;

const CATEGORY_LABEL_MAP = SERVICE_CATEGORIES.reduce<Record<ServiceCategoryKey, string>>(
  (acc, item) => {
    acc[item.key] = item.label;
    return acc;
  },
  {
    hair: 'Hair Services',
    beauty: 'Beauty Services',
    grooming: 'Grooming',
    other: 'Other Services',
  },
);

const CATEGORY_INDEX_MAP = SERVICE_CATEGORIES.reduce<Record<ServiceCategoryKey, string>>(
  (acc, item) => {
    acc[item.key] = item.index;
    return acc;
  },
  {
    hair: '01',
    beauty: '02',
    grooming: '03',
    other: '04',
  },
);

function ServiceVisual({ service, orderNumber }: { service: SalonServiceItem; orderNumber: string }) {
  if (service.image) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171717]">
        <SalonImage
          src={service.image}
          alt={service.imageAlt || `${service.name} at Walk In Unisex Salon`}
          className={`h-full w-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          fallbackTitle={service.name}
          fallbackSubtitle={CATEGORY_LABEL_MAP[service.category]}
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-[#171717] p-6 text-[#EADFD2]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#B99A70]/30 transition-colors duration-300 group-hover:border-[#B99A70]/60"
      />
      <div className="relative flex items-center justify-between text-xs tracking-[0.18em] text-[#B99A70]">
        <span>{CATEGORY_LABEL_MAP[service.category]}</span>
        <span className="tabular-nums">{orderNumber}</span>
      </div>
      <div className="relative">
        <p className="font-serif text-3xl font-medium leading-tight text-[#FFFFFF]">
          {service.name}
        </p>
        <span aria-hidden="true" className="mt-3 block h-px w-10 bg-[#B99A70]" />
      </div>
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const availableCategories = useMemo(
    () =>
      SERVICE_CATEGORIES.filter((category) =>
        ACTIVE_SERVICES.some((service) => service.category === category.key),
      ),
    [],
  );

  const visibleServices = useMemo(() => {
    if (activeFilter === 'all') return ACTIVE_SERVICES;
    return ACTIVE_SERVICES.filter((service) => service.category === activeFilter);
  }, [activeFilter]);

  const handleRequestService = (serviceName: string) => {
    onSelectService(serviceName);
    const section = document.getElementById('appointment');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FFFFFF] py-20 text-[#171717] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading + Filter Row */}
        <Reveal className="flex flex-col justify-between gap-8 border-b border-[#171717]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#7B603B]">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#171717] text-balance"
            >
              Thoughtful hair, beauty, and grooming under one roof.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#171717]/72">
            Explore our core service menu below. Select any treatment to pre-fill your appointment request.
          </p>
        </Reveal>

        {/* Interactive category tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`min-h-[42px] px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 sm:px-5 ${
              activeFilter === 'all'
                ? 'bg-[#171717] text-[#FFFFFF]'
                : 'border border-[#171717]/15 bg-[#F3ECE3]/60 text-[#171717]/80 hover:border-[#171717]/40 hover:text-[#171717]'
            }`}
          >
            All Services ({ACTIVE_SERVICES.length})
          </button>

          {availableCategories.map((category) => {
            const count = ACTIVE_SERVICES.filter((s) => s.category === category.key).length;
            const isSelected = activeFilter === category.key;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category.key)}
                className={`min-h-[42px] px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 sm:px-5 ${
                  isSelected
                    ? 'bg-[#171717] text-[#FFFFFF]'
                    : 'border border-[#171717]/15 bg-[#F3ECE3]/60 text-[#171717]/80 hover:border-[#171717]/40 hover:text-[#171717]'
                }`}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const orderNumber = String(index + 1).padStart(2, '0');
            return (
              <Reveal key={service.id} delayMs={Math.min((index % 3) * 70, 140)}>
                <article className="group flex h-full flex-col border-b border-[#171717]/12 pb-6">
                  <ServiceVisual service={service} orderNumber={orderNumber} />

                  <div className="mt-5 flex items-center gap-2 text-xs text-[#7B603B]">
                    <span className="tabular-nums">{CATEGORY_INDEX_MAP[service.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABEL_MAP[service.category]}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-[26px] font-medium leading-tight text-[#171717]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#171717]/75">
                    {service.description}
                  </p>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => handleRequestService(service.name)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#171717] transition-colors hover:text-[#7B603B]"
                    >
                      Request this service
                      <ArrowUpRight className="h-4 w-4 text-[#B99A70] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Quiet note for owner customization */}
        <p className="mt-12 text-center text-xs leading-relaxed text-[#171717]/60">
          Service availability may vary by appointment. Contact the salon to confirm pricing and exact timings.
        </p>
      </div>
    </section>
  );
}
