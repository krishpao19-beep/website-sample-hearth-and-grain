import { useState } from 'react';
import {
  Check,
  MessageSquarePlus,
  Minus,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import { DietaryTag, MenuFilter, MenuItem, ProductReview } from '../types';
import { StarDisplay } from './StarRating';

interface MenuSectionProps {
  items: MenuItem[];
  productReviews: ProductReview[];
  orderQuantities: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenReviewModal: (itemId: string) => void;
}

const FILTERS: MenuFilter[] = [
  'All',
  'Breads',
  'Pastries',
  'Weekend Only',
  'Vegan',
];

function getTagStyle(tag: DietaryTag): string {
  switch (tag) {
    case 'Vegan':
      return 'bg-sage-bg text-sage-text border-sage-text/15';
    case 'Weekend Only':
      return 'bg-terracotta/10 text-terracotta border-terracotta/20';
    case 'Contains Nuts':
      return 'bg-parchment text-charcoal border-oat';
    default:
      return 'bg-linen text-charcoal border-oat';
  }
}

export function MenuSection({
  items,
  productReviews,
  orderQuantities,
  onUpdateQuantity,
  onOpenReviewModal,
}: MenuSectionProps) {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>('All');
  const [hideSoldOut, setHideSoldOut] = useState(false);

  const weekendSpecials = items.filter((item) => item.weekendSpecial);

  const matchesFilter = (item: MenuItem, filter: MenuFilter): boolean => {
    if (filter === 'All') return true;
    if (filter === 'Breads' || filter === 'Pastries') {
      return item.category === filter;
    }
    return item.tags.includes(filter);
  };

  const filteredItems = items.filter(
    (item) => matchesFilter(item, activeFilter) && (!hideSoldOut || !item.soldOut)
  );

  const getProductStats = (productId: string) => {
    const reviews = productReviews.filter((r) => r.productId === productId);
    const count = reviews.length;
    const avg =
      count > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / count
        : 0;
    return { count, avg };
  };

  return (
    <section id="menu" className="py-14 sm:py-20 border-b border-oat/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta-accent">
              Baked Fresh Wed–Sun
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              This Week&apos;s Bake Menu
            </h2>
            <p className="text-charcoal text-base">
              Tap any item to add it to your weekend pre-order, or read &amp;
              leave tasting notes from neighbors.
            </p>
          </div>
          <a
            href="#preorder"
            className="text-sm font-medium text-terracotta hover:text-terracotta-hover underline underline-offset-4 self-start md:self-auto"
          >
            Jump to Weekend Pre-Order &rarr;
          </a>
        </div>

        {/* This Weekend's Specials Highlight */}
        <div className="rounded-2xl bg-linen border border-oat p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles
                className="w-4 h-4 text-terracotta-accent"
                aria-hidden="true"
              />
              <h3 className="font-serif text-xl font-semibold text-espresso">
                This Weekend&apos;s Specials
              </h3>
            </div>
            <span className="text-xs font-mono text-rye uppercase tracking-wider">
              Sat &amp; Sun Limited Batch
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {weekendSpecials.map((special) => {
              const qty = orderQuantities[special.id] || 0;
              return (
                <div
                  key={special.id}
                  className="bg-white rounded-xl border border-oat overflow-hidden flex flex-col justify-between group"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-linen">
                    <img
                      src={special.image}
                      alt={special.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif font-semibold text-espresso text-base leading-snug">
                          {special.name}
                        </h4>
                        <span className="font-mono text-sm font-semibold text-espresso shrink-0">
                          ${special.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-charcoal line-clamp-2">
                        {special.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-oat/60">
                      <span className="text-xs font-medium text-terracotta">
                        Weekend Only
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(special.id, 1)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-terracotta/10 hover:bg-terracotta text-terracotta hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reserve</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage-text bg-sage-bg px-2.5 py-1 rounded-full">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{qty} in bag</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Filter Bar (No Page Reload) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
            role="tablist"
            aria-label="Filter menu by category or dietary tag"
          >
            {FILTERS.map((filter) => {
              const count = items.filter((i) => matchesFilter(i, filter)).length;
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-espresso text-cream shadow-xs'
                      : 'bg-white text-charcoal border border-oat hover:bg-linen'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/15 text-cream'
                        : 'bg-linen text-rye'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-charcoal cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hideSoldOut}
              onChange={(e) => setHideSoldOut(e.target.checked)}
              className="w-4 h-4 rounded accent-terracotta cursor-pointer"
            />
            <span>Hide sold-out items</span>
          </label>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => {
            const qty = orderQuantities[item.id] || 0;
            const { count, avg } = getProductStats(item.id);

            return (
              <article
                key={item.id}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all group ${
                  item.soldOut
                    ? 'bg-linen/50 border-soldout-border opacity-90'
                    : 'bg-white border-oat hover:border-terracotta/35 shadow-2xs'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-linen border-b border-oat/60">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        item.soldOut
                          ? 'grayscale-[35%] opacity-85'
                          : 'group-hover:scale-[1.03]'
                      }`}
                    />
                    {item.soldOut && (
                      <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-soldout-bg/95 text-soldout-text border border-soldout-border font-semibold shadow-xs">
                        Sold Out
                      </span>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif text-xl font-semibold text-espresso">
                            {item.name}
                          </h3>
                          {item.soldOut && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono uppercase tracking-wider bg-soldout-bg text-soldout-text border border-soldout-border font-semibold">
                              Sold Out
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-mono uppercase tracking-wider text-rye">
                          {item.category}
                        </p>
                      </div>

                      <span className="font-mono text-lg font-semibold text-espresso shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-sm text-charcoal leading-relaxed">
                      {item.description}
                    </p>

                    {/* Dietary & Category Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getTagStyle(
                            tag
                          )}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Product Rating + Pre-Order Control */}
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-oat/70 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenReviewModal(item.id)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm text-charcoal hover:text-terracotta transition-colors cursor-pointer group"
                    aria-label={`Read or write reviews for ${item.name}`}
                  >
                    {count > 0 ? (
                      <>
                        <StarDisplay rating={avg} size="sm" />
                        <span className="font-mono font-semibold text-espresso">
                          {avg.toFixed(1)}
                        </span>
                        <span className="text-rye group-hover:text-terracotta underline underline-offset-2">
                          ({count} {count === 1 ? 'review' : 'reviews'})
                        </span>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rye group-hover:text-terracotta underline underline-offset-2">
                        <Star className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Be first to rate</span>
                      </span>
                    )}
                    <MessageSquarePlus
                      className="w-3.5 h-3.5 text-rye group-hover:text-terracotta"
                      aria-hidden="true"
                    />
                  </button>

                  {item.soldOut ? (
                    <span className="text-xs font-medium text-soldout-text italic">
                      Sold out for today&apos;s bake
                    </span>
                  ) : qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Pre-Order</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-linen border border-oat rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="w-7 h-7 rounded-full bg-white hover:bg-parchment text-espresso flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="w-6 text-center font-mono text-sm font-semibold text-espresso"
                        aria-live="polite"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="w-7 h-7 rounded-full bg-terracotta hover:bg-terracotta-hover text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
