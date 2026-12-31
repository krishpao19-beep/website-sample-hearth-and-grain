import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageSquareHeart,
} from 'lucide-react';
import {
  STORE_INFO,
  STORE_REVIEW_HIGHLIGHT_OPTIONS,
} from '../data/bakeryData';
import { MenuItem, ProductReview, StoreReview } from '../types';
import { StarDisplay, StarInput } from './StarRating';

interface StoreReviewsSectionProps {
  storeReviews: StoreReview[];
  productReviews: ProductReview[];
  menuItems: MenuItem[];
  onAddStoreReview: (review: Omit<StoreReview, 'id' | 'date'>) => void;
  onOpenProductModal: (productId: string) => void;
}

export function StoreReviewsSection({
  storeReviews,
  productReviews,
  menuItems,
  onAddStoreReview,
  onOpenProductModal,
}: StoreReviewsSectionProps) {
  const [activeTab, setActiveTab] = useState<'store' | 'products'>('store');
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [highlights, setHighlights] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const avgRating =
    storeReviews.length > 0
      ? storeReviews.reduce((sum, r) => sum + r.rating, 0) / storeReviews.length
      : 5.0;

  const toggleHighlight = (tag: string) => {
    setHighlights((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 8) {
      setError('Please write a short review (at least 8 characters).');
      return;
    }

    onAddStoreReview({
      author: author.trim(),
      rating,
      comment: comment.trim(),
      highlights,
    });

    setAuthor('');
    setComment('');
    setHighlights([]);
    setRating(5);
    setError('');
    setSubmitted(true);
  };

  const getStarCount = (star: number) =>
    storeReviews.filter((r) => r.rating === star).length;

  return (
    <section id="reviews" className="py-14 sm:py-20 border-b border-oat/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta-accent">
              Community &amp; Google Search Listing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Bakery Rating &amp; Customer Feedback
            </h2>
            <p className="text-charcoal text-base">
              Verified Schema.org <code className="font-mono text-xs bg-linen px-1.5 py-0.5 rounded">Bakery</code> &amp;{' '}
              <code className="font-mono text-xs bg-linen px-1.5 py-0.5 rounded">AggregateRating</code>{' '}
              metadata stays synced with customer reviews for Google Search &amp; Maps discovery.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Google Maps Style Rating Summary + Write Store Review Form */}
          <div className="lg:col-span-5 space-y-6">
            {/* Google Maps / Search Rating Card */}
            <div className="rounded-2xl bg-white border border-oat shadow-sm p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-sage-text bg-sage-bg px-2.5 py-0.5 rounded-full">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>Google Maps Ready</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-espresso pt-1">
                    {STORE_INFO.name}
                  </h3>
                  <p className="text-xs text-rye">
                    Artisan Bakery &middot; $$ &middot; {STORE_INFO.neighborhood}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-serif text-4xl font-bold text-espresso leading-none">
                    {avgRating.toFixed(1)}
                  </p>
                  <div className="mt-1">
                    <StarDisplay rating={avgRating} size="sm" />
                  </div>
                  <p className="text-xs text-rye mt-0.5">
                    {storeReviews.length} reviews
                  </p>
                </div>
              </div>

              {/* 5-star distribution bars */}
              <div className="space-y-1.5 pt-2 border-t border-oat/70">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = getStarCount(star);
                  const pct =
                    storeReviews.length > 0
                      ? Math.round((count / storeReviews.length) * 100)
                      : 0;
                  return (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="w-3 font-mono text-rye">{star}</span>
                      <div className="flex-1 h-2 rounded-full bg-linen overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gold transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-6 text-right font-mono text-rye">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-oat bg-cream hover:bg-linen text-sm font-medium text-espresso transition-colors"
              >
                <span>Open Location in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Write a Store Review Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-oat p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <MessageSquareHeart
                  className="w-4 h-4 text-terracotta-accent"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-lg font-semibold text-espresso">
                  Leave a Store Rating
                </h3>
              </div>

              <div>
                <StarInput
                  value={rating}
                  onChange={setRating}
                  label="Rate Hearth & Grain"
                />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-charcoal">
                  What stood out? (Optional)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STORE_REVIEW_HIGHLIGHT_OPTIONS.map((tag) => {
                    const selected = highlights.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleHighlight(tag)}
                        aria-pressed={selected}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-espresso text-cream border-espresso'
                            : 'bg-cream text-charcoal border-oat hover:bg-linen'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sr-author"
                  className="block text-xs font-medium text-charcoal mb-1"
                >
                  Your Name
                </label>
                <input
                  id="sr-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Samira K."
                  className="w-full px-3.5 py-2 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                />
              </div>

              <div>
                <label
                  htmlFor="sr-comment"
                  className="block text-xs font-medium text-charcoal mb-1"
                >
                  Your Feedback
                </label>
                <textarea
                  id="sr-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share how your visit, loaf, or weekend pickup went..."
                  className="w-full px-3.5 py-2 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-terracotta">
                  {error}
                </p>
              )}

              {submitted && (
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-sage-text">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Thank you! Store rating &amp; Schema.org data updated.</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Submit Store Review
              </button>
            </form>
          </div>

          {/* Right: Tabbed Reviews Feed (Bakery Reviews vs Product Feedback) */}
          <div className="lg:col-span-7 space-y-5">
            <div
              className="inline-flex p-1 rounded-full bg-linen border border-oat"
              role="tablist"
              aria-label="Review categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'store'}
                onClick={() => setActiveTab('store')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'store'
                    ? 'bg-espresso text-cream'
                    : 'text-charcoal hover:text-espresso'
                }`}
              >
                Bakery Reviews ({storeReviews.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'products'}
                onClick={() => setActiveTab('products')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'products'
                    ? 'bg-espresso text-cream'
                    : 'text-charcoal hover:text-espresso'
                }`}
              >
                Product Feedback ({productReviews.length})
              </button>
            </div>

            {activeTab === 'store' ? (
              <div className="space-y-4">
                {storeReviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-2xl bg-white border border-oat p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-linen border border-oat flex items-center justify-center font-serif font-semibold text-sm text-espresso">
                          {review.author.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <p className="font-semibold text-sm text-espresso">
                            {review.author}
                          </p>
                          <p className="text-xs font-mono text-rye">
                            {review.date}
                          </p>
                        </div>
                      </div>
                      <StarDisplay rating={review.rating} size="sm" />
                    </div>

                    <p className="text-sm text-charcoal leading-relaxed">
                      {review.comment}
                    </p>

                    {review.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {review.highlights.map((h) => (
                          <span
                            key={h}
                            className="px-2.5 py-0.5 rounded-full text-xs bg-linen text-charcoal border border-oat/70"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {productReviews.map((pr) => {
                  const product = menuItems.find((m) => m.id === pr.productId);
                  return (
                    <article
                      key={pr.id}
                      className="rounded-2xl bg-white border border-oat p-5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProductModal(pr.productId)}
                          className="font-serif font-semibold text-base text-espresso hover:text-terracotta underline underline-offset-2 cursor-pointer text-left"
                        >
                          {product ? product.name : pr.productId}
                        </button>
                        <StarDisplay rating={pr.rating} size="sm" />
                      </div>
                      <p className="text-sm text-charcoal leading-relaxed">
                        &ldquo;{pr.comment}&rdquo;
                      </p>
                      <p className="text-xs font-mono text-rye">
                        &mdash; {pr.author} &middot; {pr.date}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
