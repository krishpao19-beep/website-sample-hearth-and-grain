export type MenuCategory = 'Breads' | 'Pastries';

export type DietaryTag =
  | 'Sourdough'
  | 'Pastry'
  | 'Vegan'
  | 'Contains Nuts'
  | 'Weekend Only';

export type MenuFilter = 'All' | 'Breads' | 'Pastries' | 'Weekend Only' | 'Vegan';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: MenuCategory;
  tags: DietaryTag[];
  weekendSpecial?: boolean;
  soldOut?: boolean;
  image: string;
  allergenNote?: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface StoreReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  highlights: string[];
}

export type PickupDay = 'Saturday' | 'Sunday';

export type PickupWindow = '8:00–10:00 AM' | '10:00 AM–12:00 PM' | '12:00–2:00 PM';

export interface PreOrderSubmission {
  referenceCode: string;
  pickupDay: PickupDay;
  pickupDateLabel: string;
  pickupWindow: PickupWindow;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  createdAt: string;
}

export interface WholesaleInquiry {
  businessName: string;
  contactName: string;
  email: string;
  products: string[];
  weeklyVolume: string;
  notes: string;
}
