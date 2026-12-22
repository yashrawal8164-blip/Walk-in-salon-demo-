import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_BRAND } from '../config/salon';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#EADFD2]/15 bg-[#171717]/95 backdrop-blur-md'
          : 'border-b border-[#FFFFFF]/10 bg-[#171717]/35 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-[0.14em] text-[#FFFFFF] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {SALON_BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#EADFD2]/90 transition-colors duration-200 hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#B99A70] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#appointment"
            className="hidden min-h-[40px] items-center justify-center bg-[#B99A70] px-5 py-2 text-xs font-semibold tracking-[0.06em] text-[#171717] transition-colors duration-200 hover:bg-[#CEB38D] whitespace-nowrap shrink-0 lg:inline-flex"
          >
            Book Appointment
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#EADFD2]/25 text-[#FFFFFF] transition-colors hover:border-[#B99A70] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#EADFD2]/15 bg-[#171717] px-5 pb-8 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EADFD2]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[52px] items-center font-serif text-2xl text-[#EADFD2] transition-colors hover:text-[#B99A70]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#appointment"
            onClick={handleLinkClick}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-[#B99A70] px-6 py-3 text-sm font-semibold tracking-[0.06em] text-[#171717] transition-colors hover:bg-[#CEB38D]"
          >
            Book an Appointment
          </a>
        </div>
      )}
    </header>
  );
}
