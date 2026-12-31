import { ProductReview, StoreReview } from '../types';
import { INITIAL_PRODUCT_REVIEWS, INITIAL_STORE_REVIEWS } from '../data/bakeryData';

const PRODUCT_REVIEWS_KEY = 'hg_product_reviews_v1';
const STORE_REVIEWS_KEY = 'hg_store_reviews_v1';
const NEWSLETTER_KEY = 'hg_newsletter_email_v1';
const ORDER_BAG_KEY = 'hg_preorder_bag_v1';

export const MAX_ITEM_QTY = 8;

export function loadOrderQuantities(): Record<string, number> {
  try {
    const raw = localStorage.getItem(ORDER_BAG_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const clamped: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (typeof qty === 'number' && Number.isFinite(qty) && qty >= 1) {
        clamped[id] = Math.min(MAX_ITEM_QTY, Math.max(1, Math.floor(qty)));
      }
    }
    return clamped;
  } catch {
    return {};
  }
}

export function saveOrderQuantities(quantities: Record<string, number>): void {
  try {
    const sanitized: Record<string, number> = {};
    for (const [id, qty] of Object.entries(quantities)) {
      if (typeof qty === 'number' && Number.isFinite(qty) && qty >= 1) {
        sanitized[id] = Math.min(MAX_ITEM_QTY, Math.max(1, Math.floor(qty)));
      }
    }
    localStorage.setItem(ORDER_BAG_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadProductReviews(): ProductReview[] {
  try {
    const raw = localStorage.getItem(PRODUCT_REVIEWS_KEY);
    if (!raw) return INITIAL_PRODUCT_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PRODUCT_REVIEWS;
  } catch {
    return INITIAL_PRODUCT_REVIEWS;
  }
}

export function saveProductReviews(reviews: ProductReview[]): void {
  try {
    localStorage.setItem(PRODUCT_REVIEWS_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadStoreReviews(): StoreReview[] {
  try {
    const raw = localStorage.getItem(STORE_REVIEWS_KEY);
    if (!raw) return INITIAL_STORE_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_STORE_REVIEWS;
  } catch {
    return INITIAL_STORE_REVIEWS;
  }
}

export function saveStoreReviews(reviews: StoreReview[]): void {
  try {
    localStorage.setItem(STORE_REVIEWS_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadNewsletterEmail(): string | null {
  try {
    return localStorage.getItem(NEWSLETTER_KEY);
  } catch {
    return null;
  }
}

export function saveNewsletterEmail(email: string): void {
  try {
    localStorage.setItem(NEWSLETTER_KEY, email);
  } catch {
    // Ignore storage quota errors
  }
}
