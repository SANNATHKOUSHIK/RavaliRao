export type CurrencyCode = 'INR' | 'USD' | 'GBP';

export type CategorySlug =
  | 'all'
  | 'sarees'
  | 'lehengas'
  | 'kurta-sets'
  | 'summer-pret'
  | 'bridesmaid';

export type OccasionSlug =
  | 'haldi'
  | 'mehendi'
  | 'sangeet'
  | 'cocktail'
  | 'wedding-guest'
  | 'trousseau';

export interface ProductVariantColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'all'>;
  occasions: OccasionSlug[];
  priceInr: number;
  compareAtInr?: number;
  badge?: 'New Arrival' | 'Bestseller' | 'Express Ship' | 'Limited Edit';
  readyToShip: boolean;
  fabric: string;
  craftsmanship: string;
  deliveryWindow: string;
  blouseIncluded: boolean;
  images: string[];
  colors: ProductVariantColor[];
  sizes: string[];
  description: string;
  stylingNote: string;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  id: string; // composite key productId + size + color + stitching
  product: Product;
  size: string;
  color: string;
  stitchingOption: 'Unstitched Blouse' | 'Custom Tailored (+₹2,500)' | 'Standard Sizing';
  customMeasurements?: string;
  quantity: number;
  unitPriceInr: number;
}

export interface EditorialStory {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  content: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  city: string;
  occasion: string;
  outfitTitle: string;
  quote: string;
  rating: number;
  avatarImage: string;
}

export interface AppointmentRequest {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  consultationType: 'Flagship Atelier Visit' | 'Bridal Trousseau Consultation';
  preferredDate: string;
  occasion: string;
  notes?: string;
  createdAt?: string;
}

export interface OrderDraft {
  id?: string;
  customerName: string;
  email: string;
  phone: string;
  shippingCity: string;
  shippingCountry: string;
  currency: CurrencyCode;
  items: CartItem[];
  totalInr: number;
  createdAt?: string;
}
