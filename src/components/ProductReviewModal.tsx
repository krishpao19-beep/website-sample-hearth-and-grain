import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { MenuItem, ProductReview } from '../types';
import { StarDisplay, StarInput } from './StarRating';

interface ProductReviewModalProps {
  item: MenuItem | null;
  reviews: ProductReview[];
  onClose: () => void;
  onAddReview: (review: Omit<ProductReview, 'id' | 'date'>) => void;
}

export function ProductReviewModal({
  item,
  reviews,
  onClose,
  onAddReview,
}: ProductReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isOpen = Boolean(item);

  useEffect(() => {
    setRating(5);
    setAuthor('');
    setComment('');
    setError('');
    setSubmitted(false);
  }, [item?.id]);

  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusableSelector =
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(focusableSelector)
      );

      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (
          document.activeElement === first ||
          !modalRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !modalRef.current.contains(document.activeElement)
      ) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, [isOpen]);

  if (!item) return null;

  const itemReviews = reviews.filter((r) => r.productId === item.id);
  const avg =
    itemReviews.length > 0
      ? itemReviews.reduce((s, r) => s + r.rating, 0) / itemReviews.length
      : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim()) {
      setError('Please enter your name or initials.');
      return;
    }
    if (comment.trim().length < 6) {
      setError('Please share a brief tasting note (at least 6 characters).');
      return;
    }

    onAddReview({
      productId: item.id,
      author: author.trim(),
      rating,
      comment: comment.trim(),
    });

    setAuthor('');
    setComment('');
    setRating(5);
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-review-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-cream border border-oat shadow-xl p-6 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 rounded-xl object-cover border border-oat shrink-0"
            />
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-terracotta-accent">
                Product Rating &amp; Feedback
              </p>
              <h3
                id="product-review-title"
                className="font-serif text-2xl font-semibold text-espresso"
              >
                {item.name}
              </h3>
              <div className="flex items-center gap-2 pt-0.5">
                <StarDisplay rating={avg} size="md" />
                <span className="font-mono text-sm font-semibold text-espresso">
                  {itemReviews.length > 0 ? avg.toFixed(1) : 'New'}
                </span>
                <span className="text-xs text-rye">
                  ({itemReviews.length}{' '}
                  {itemReviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close reviews modal"
            className="p-2 rounded-full border border-oat bg-white hover:bg-linen text-espresso transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Review Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-white border border-oat p-4 space-y-3.5"
        >
          <h4 className="font-medium text-sm text-espresso">
            Rate this bake
          </h4>

          <div>
            <StarInput
              value={rating}
              onChange={setRating}
              label={`Rate ${item.name}`}
            />
          </div>

          <div className="space-y-2.5">
            <div>
              <label
                htmlFor="pr-author"
                className="block text-xs font-medium text-charcoal mb-1"
              >
                Your Name
              </label>
              <input
                id="pr-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Jordan M."
                className="w-full px-3 py-2 rounded-lg border border-oat bg-cream/60 text-sm text-espresso placeholder:text-rye/70"
              />
            </div>

            <div>
              <label
                htmlFor="pr-comment"
                className="block text-xs font-medium text-charcoal mb-1"
              >
                Tasting Notes
              </label>
              <textarea
                id="pr-comment"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="How was the crust, crumb, or flavor?"
                className="w-full px-3 py-2 rounded-lg border border-oat bg-cream/60 text-sm text-espresso placeholder:text-rye/70"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-terracotta">
              {error}
            </p>
          )}

          {submitted && (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-sage-text">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Thanks! Your product rating has been added.</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Post Product Review
          </button>
        </form>

        {/* Existing Reviews */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-rye">
            Neighbor Feedback
          </h4>
          {itemReviews.length === 0 ? (
            <p className="text-sm text-charcoal italic">
              No reviews yet. Share the first tasting note above!
            </p>
          ) : (
            <ul className="space-y-2.5">
              {itemReviews.map((rev) => (
                <li
                  key={rev.id}
                  className="rounded-xl bg-linen/70 border border-oat/80 p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-espresso">
                      {rev.author}
                    </span>
                    <div className="flex items-center gap-2">
                      <StarDisplay rating={rev.rating} size="sm" />
                      <span className="text-xs font-mono text-rye">
                        {rev.date}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-charcoal">{rev.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
