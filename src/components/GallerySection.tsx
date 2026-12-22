import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../config/salon';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

type GalleryCategory = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryCategory[] = ['All', 'Interiors', 'Hair', 'Beauty', 'Grooming'];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#171717] py-20 text-[#EADFD2] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-8 border-b border-[#EADFD2]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B99A70]">
              Our Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FFFFFF] text-balance"
            >
              Inside the salon, stations, and finishing details.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_FILTERS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 text-xs font-medium tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#B99A70] text-[#171717]'
                      : 'border border-[#EADFD2]/20 text-[#EADFD2]/80 hover:border-[#B99A70] hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={Math.min((idx % 4) * 60, 180)}
              className={item.featuredSpan && selectedCategory === 'All' ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title} in lightbox`}
                className="group relative block w-full overflow-hidden bg-[#242424] text-left focus-visible:outline-2 focus-visible:outline-[#B99A70]"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    item.featuredSpan && selectedCategory === 'All'
                      ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SalonImage
                    src={item.image}
                    alt={item.alt}
                    className={`h-full w-full object-cover ${item.imageClassName || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.category}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171717]/88 via-[#171717]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-[#EADFD2]/35 bg-[#171717]/55 text-[#FFFFFF] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#B99A70]">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium text-[#FFFFFF]">
                      {item.title}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0C0C]/94 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden bg-[#171717] text-[#EADFD2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EADFD2]/15 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3 text-xs tracking-[0.14em] text-[#B99A70]">
                <span className="tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#EADFD2]/25 text-[#FFFFFF] transition-colors hover:border-[#B99A70] hover:text-[#B99A70]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[68vh] min-h-[280px] items-center justify-center overflow-hidden bg-[#0E0E0E]">
              <SalonImage
                src={activeItem.image}
                alt={activeItem.alt}
                loading="eager"
                className="max-h-[68vh] w-full object-contain"
                fallbackTitle={activeItem.title}
                fallbackSubtitle={activeItem.category}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous gallery image"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#EADFD2]/35 bg-[#171717]/75 text-[#FFFFFF] transition-colors hover:border-[#B99A70] hover:text-[#B99A70] sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next gallery image"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#EADFD2]/35 bg-[#171717]/75 text-[#FFFFFF] transition-colors hover:border-[#B99A70] hover:text-[#B99A70] sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[#EADFD2]/15 px-5 py-5 sm:px-6">
              <h3 className="font-serif text-2xl font-medium text-[#FFFFFF]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#EADFD2]/80">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
