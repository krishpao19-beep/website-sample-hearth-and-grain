import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, Wheat, X } from 'lucide-react';

interface HeaderProps {
  totalItems: number;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#preorder', label: 'Pre-Order' },
  { href: '#story', label: 'Our Story' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit & Wholesale' },
];

export function Header({ totalItems }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-oat/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-2.5 text-espresso hover:text-terracotta transition-colors shrink-0 whitespace-nowrap"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
            <Wheat className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
            Hearth &amp; Grain
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal hover:text-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#preorder"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-xs sm:text-sm font-medium transition-colors shadow-xs shrink-0 whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Reserve</span>
            {totalItems > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-xs font-mono rounded-full bg-white text-terracotta font-semibold leading-none">
                {totalItems}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 rounded-lg border border-oat bg-white text-espresso hover:bg-linen transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-oat bg-cream px-4 py-4 space-y-1 shadow-md"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-espresso hover:bg-linen transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
