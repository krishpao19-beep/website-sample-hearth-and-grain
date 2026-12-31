import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { MobileOrderBar } from './components/MobileOrderBar';
import { PreOrderSection } from './components/PreOrderSection';
import { ProductReviewModal } from './components/ProductReviewModal';
import { StoreReviewsSection } from './components/StoreReviewsSection';
import { StorySection } from './components/StorySection';
import { VisitWholesaleSection } from './components/VisitWholesaleSection';
import { MENU_ITEMS } from './data/bakeryData';
import { ProductReview, StoreReview } from './types';
import { syncBakeryJsonLd } from './utils/jsonLd';
import {
  MAX_ITEM_QTY,
  loadOrderQuantities,
  loadProductReviews,
  loadStoreReviews,
  saveOrderQuantities,
  saveProductReviews,
  saveStoreReviews,
} from './utils/storage';

export function App() {
  const [orderQuantities, setOrderQuantities] = useState<
    Record<string, number>
  >(() => {
    const saved = loadOrderQuantities();
    const validIds = new Set(
      MENU_ITEMS.filter((m) => !m.soldOut).map((m) => m.id)
    );
    const filtered: Record<string, number> = {};
    for (const [id, qty] of Object.entries(saved)) {
      if (validIds.has(id) && qty > 0) {
        filtered[id] = Math.min(MAX_ITEM_QTY, qty);
      }
    }
    return filtered;
  });
  const [productReviews, setProductReviews] = useState<ProductReview[]>(() =>
    loadProductReviews()
  );
  const [storeReviews, setStoreReviews] = useState<StoreReview[]>(() =>
    loadStoreReviews()
  );
  const [activeReviewItemId, setActiveReviewItemId] = useState<string | null>(
    null
  );

  useEffect(() => {
    saveOrderQuantities(orderQuantities);
  }, [orderQuantities]);

  useEffect(() => {
    syncBakeryJsonLd(storeReviews, MENU_ITEMS, productReviews);
  }, [storeReviews, productReviews]);

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    const item = MENU_ITEMS.find((m) => m.id === itemId);
    if (!item || item.soldOut) return;

    setOrderQuantities((prev) => {
      const nextQty = Math.min(
        MAX_ITEM_QTY,
        Math.max(0, (prev[itemId] || 0) + delta)
      );
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleClearOrder = () => {
    setOrderQuantities({});
  };

  const handleAddProductReview = (
    review: Omit<ProductReview, 'id' | 'date'>
  ) => {
    const newReview: ProductReview = {
      ...review,
      id: `pr-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setProductReviews((prev) => {
      const updated = [newReview, ...prev];
      saveProductReviews(updated);
      return updated;
    });
  };

  const handleAddStoreReview = (review: Omit<StoreReview, 'id' | 'date'>) => {
    const newReview: StoreReview = {
      ...review,
      id: `sr-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setStoreReviews((prev) => {
      const updated = [newReview, ...prev];
      saveStoreReviews(updated);
      return updated;
    });
  };

  const { totalItems, totalPrice } = useMemo(() => {
    let itemsCount = 0;
    let priceSum = 0;
    for (const item of MENU_ITEMS) {
      if (item.soldOut) continue;
      const qty = orderQuantities[item.id] || 0;
      itemsCount += qty;
      priceSum += qty * item.price;
    }
    return { totalItems: itemsCount, totalPrice: priceSum };
  }, [orderQuantities]);

  const averageStoreRating = useMemo(() => {
    if (storeReviews.length === 0) return 5.0;
    return (
      storeReviews.reduce((sum, r) => sum + r.rating, 0) / storeReviews.length
    );
  }, [storeReviews]);

  const activeReviewItem = useMemo(
    () => MENU_ITEMS.find((m) => m.id === activeReviewItemId) ?? null,
    [activeReviewItemId]
  );

  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-espresso focus:text-cream focus:text-sm"
      >
        Skip to Weekly Bake Menu
      </a>

      <Header totalItems={totalItems} />

      <main className="flex-1">
        <Hero
          averageRating={averageStoreRating}
          reviewCount={storeReviews.length}
        />

        <MenuSection
          items={MENU_ITEMS}
          productReviews={productReviews}
          orderQuantities={orderQuantities}
          maxQtyPerItem={MAX_ITEM_QTY}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenReviewModal={setActiveReviewItemId}
        />

        <PreOrderSection
          items={MENU_ITEMS}
          orderQuantities={orderQuantities}
          maxQtyPerItem={MAX_ITEM_QTY}
          onUpdateQuantity={handleUpdateQuantity}
          onClearOrder={handleClearOrder}
        />

        <StorySection />

        <StoreReviewsSection
          storeReviews={storeReviews}
          productReviews={productReviews}
          menuItems={MENU_ITEMS}
          onAddStoreReview={handleAddStoreReview}
          onOpenProductModal={setActiveReviewItemId}
        />

        <VisitWholesaleSection />
      </main>

      <Footer />

      <MobileOrderBar totalItems={totalItems} totalPrice={totalPrice} />

      <ProductReviewModal
        item={activeReviewItem}
        reviews={productReviews}
        onClose={() => setActiveReviewItemId(null)}
        onAddReview={handleAddProductReview}
      />
    </div>
  );
}

export default App;
