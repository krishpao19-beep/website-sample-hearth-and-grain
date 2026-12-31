import { ProductReview, StoreReview } from '../types';
import { INITIAL_PRODUCT_REVIEWS, INITIAL_STORE_REVIEWS } from '../data/bakeryData';

const PRODUCT_REVIEWS_KEY = 'hg_product_reviews_v1';
const STORE_REVIEWS_KEY = 'hg_store_reviews_v1';
const NEWSLETTER_KEY = 'hg_newsletter_email_v1';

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
