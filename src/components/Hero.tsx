import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import { STORE_INFO } from '../data/bakeryData';

interface HeroProps {
  averageRating: number;
  reviewCount: number;
}

export function Hero({ averageRating, reviewCount }: HeroProps) {
  return (
    <section
      id="top"
      className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-oat/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-bg text-sage-text border border-sage-text/15 text-xs sm:text-sm font-medium">
              <span
                className="w-2 h-2 rounded-full bg-sage-solid animate-pulse"
                aria-hidden="true"
              />
              <span>{STORE_INFO.hoursShort}</span>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-rye">
                Small-Batch Sourdough Micro-Bakery · Portland, OR
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-espresso leading-[1.08] tracking-tight">
                Hearth &amp; Grain
              </h1>
              <p className="text-base sm:text-lg text-charcoal leading-relaxed max-w-xl">
                {STORE_INFO.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white font-medium text-sm sm:text-base transition-colors shadow-sm"
              >
                <span>View This Week&apos;s Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#preorder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-linen text-espresso border border-oat font-medium text-sm sm:text-base transition-colors"
              >
                <span>Pre-Order for the Weekend</span>
              </a>
            </div>

            {/* Quick Info Strip (Above the Fold) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-oat">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-linen/70 border border-oat/70">
                <Clock
                  className="w-4 h-4 text-terracotta-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rye">
                    Hours
                  </p>
                  <p className="text-sm font-medium text-espresso">
                    Wed–Sun, 7am–2pm
                  </p>
                </div>
              </div>

              <a
                href="#visit"
                className="flex items-start gap-2.5 p-3 rounded-xl bg-linen/70 border border-oat/70 hover:border-terracotta/40 transition-colors"
              >
                <MapPin
                  className="w-4 h-4 text-terracotta-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rye">
                    Storefront
                  </p>
                  <p className="text-sm font-medium text-espresso truncate">
                    418 NE Alder St
                  </p>
                </div>
              </a>

              <a
                href="#reviews"
                className="flex items-start gap-2.5 p-3 rounded-xl bg-linen/70 border border-oat/70 hover:border-terracotta/40 transition-colors"
              >
                <Star
                  className="w-4 h-4 fill-gold text-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rye">
                    Google Rating
                  </p>
                  <p className="text-sm font-medium text-espresso">
                    {averageRating.toFixed(1)} · {reviewCount} reviews
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-oat bg-linen shadow-md">
              <img
                src="/images/hero-sourdough.webp"
                alt="Blistered country sourdough boule and freshly twisted Swedish cardamom buns on a flour-dusted oak counter"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:max-w-sm bg-cream/95 backdrop-blur-sm border border-oat rounded-xl px-4 py-2.5 shadow-sm">
                <p className="text-xs font-mono text-rye uppercase tracking-wider">
                  36-Hour Cold Fermentation
                </p>
                <p className="text-sm font-medium text-espresso">
                  Fresh loaves pull from the deck oven at 7:00 AM sharp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
