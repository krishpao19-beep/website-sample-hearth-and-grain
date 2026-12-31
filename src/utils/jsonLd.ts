import { MenuItem, ProductReview, StoreReview } from '../types';
import { STORE_INFO } from '../data/bakeryData';

export function syncBakeryJsonLd(
  storeReviews: StoreReview[],
  menuItems: MenuItem[],
  productReviews: ProductReview[]
): void {
  const scriptEl = document.getElementById('bakery-jsonld');
  if (!scriptEl) return;

  const avgStoreRating =
    storeReviews.length > 0
      ? Number(
          (
            storeReviews.reduce((sum, r) => sum + r.rating, 0) / storeReviews.length
          ).toFixed(1)
        )
      : 5.0;

  const payload = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: STORE_INFO.name,
    description: STORE_INFO.tagline,
    url: 'https://hearthandgrain.example',
    telephone: '+1-503-555-0148',
    priceRange: '$$',
    servesCuisine: ['Sourdough Bread', 'Artisan Pastries', 'Viennoiserie'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '418 NE Alder St',
      addressLocality: 'Portland',
      addressRegion: 'OR',
      postalCode: '97214',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: STORE_INFO.coordinates.lat,
      longitude: STORE_INFO.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '14:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgStoreRating.toString(),
      reviewCount: storeReviews.length.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: storeReviews.slice(0, 6).map((r) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: r.author,
      },
      datePublished: r.date,
      reviewBody: r.comment,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating.toString(),
        bestRating: '5',
        worstRating: '1',
      },
    })),
    hasMenu: {
      '@type': 'Menu',
      name: 'Weekly Bake Menu',
      hasMenuSection: ['Breads', 'Pastries'].map((category) => ({
        '@type': 'MenuSection',
        name: category,
        hasMenuItem: menuItems
          .filter((item) => item.category === category)
          .map((item) => {
            const reviewsForItem = productReviews.filter(
              (pr) => pr.productId === item.id
            );
            const itemAvg =
              reviewsForItem.length > 0
                ? Number(
                    (
                      reviewsForItem.reduce((s, r) => s + r.rating, 0) /
                      reviewsForItem.length
                    ).toFixed(1)
                  )
                : null;

            return {
              '@type': 'MenuItem',
              name: item.name,
              description: item.description,
              image: `https://hearthandgrain.example${item.image}`,
              offers: {
                '@type': 'Offer',
                price: item.price.toFixed(2),
                priceCurrency: 'USD',
                availability: item.soldOut
                  ? 'https://schema.org/SoldOut'
                  : 'https://schema.org/InStock',
              },
              ...(itemAvg && {
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: itemAvg.toString(),
                  reviewCount: reviewsForItem.length.toString(),
                  bestRating: '5',
                  worstRating: '1',
                },
              }),
            };
          }),
      })),
    },
  };

  scriptEl.textContent = JSON.stringify(payload, null, 2);
}
