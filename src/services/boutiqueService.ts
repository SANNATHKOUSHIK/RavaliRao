import { EDITORIAL_STORIES, HERO_SLIDES, PRODUCTS, TESTIMONIALS } from '../data/catalog';
import type {
  AppointmentRequest,
  CategorySlug,
  CurrencyCode,
  OccasionSlug,
  OrderDraft,
  Product,
} from '../types/boutique';

/**
 * BoutiqueService abstracts all catalog, wishlist, appointment, and order operations.
 * Currently backed by curated static data + localStorage persistence for demo mode.
 * Ready to swap with CloudDB (Supabase / Firebase / PlanetScale / REST API) post-demo
 * without touching any React UI components.
 */

const WISHLIST_STORAGE_KEY = 'ravali_rao_wishlist_v1';
const APPOINTMENTS_STORAGE_KEY = 'ravali_rao_appointments_v1';
const ORDERS_STORAGE_KEY = 'ravali_rao_orders_v1';
const NEWSLETTER_STORAGE_KEY = 'ravali_rao_newsletter_v1';

const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rateFromInr: number }> = {
  INR: { symbol: '₹', rateFromInr: 1 },
  USD: { symbol: '$', rateFromInr: 0.012 },
  GBP: { symbol: '£', rateFromInr: 0.0094 },
};

export function formatPrice(priceInr: number, currency: CurrencyCode): string {
  const { symbol, rateFromInr } = CURRENCY_CONFIG[currency];
  const converted = Math.round(priceInr * rateFromInr);
  if (currency === 'INR') {
    return `${symbol}${converted.toLocaleString('en-IN')}`;
  }
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

export const boutiqueService = {
  async listProducts(filters?: {
    category?: CategorySlug;
    occasion?: OccasionSlug | null;
    readyToShipOnly?: boolean;
    query?: string;
  }): Promise<Product[]> {
    // Future CloudDB hook: replace with `await cloudDb.collection('products').query(...)`
    let list = [...PRODUCTS];

    if (filters?.category && filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters?.occasion) {
      list = list.filter((p) => p.occasions.includes(filters.occasion!));
    }
    if (filters?.readyToShipOnly) {
      list = list.filter((p) => p.readyToShip);
    }
    if (filters?.query && filters.query.trim()) {
      const q = filters.query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return list;
  },

  getHeroSlides() {
    return HERO_SLIDES;
  },

  getEditorialStories() {
    return EDITORIAL_STORIES;
  },

  getTestimonials() {
    return TESTIMONIALS;
  },

  getWishlistIds(): string[] {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  },

  saveWishlistIds(ids: string[]): void {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // ignore storage errors in restricted environments
    }
  },

  async submitAppointment(
    payload: AppointmentRequest
  ): Promise<AppointmentRequest & { id: string; createdAt: string }> {
    const record = {
      ...payload,
      id: `APT-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem(APPOINTMENTS_STORAGE_KEY) || '[]');
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // ignore
    }
    return record;
  },

  async submitOrderInquiry(
    draft: OrderDraft
  ): Promise<OrderDraft & { id: string; createdAt: string }> {
    const record = {
      ...draft,
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // ignore
    }
    return record;
  },

  async subscribeNewsletter(email: string): Promise<{ ok: boolean; email: string }> {
    try {
      const existing = JSON.parse(localStorage.getItem(NEWSLETTER_STORAGE_KEY) || '[]');
      if (!existing.includes(email)) {
        localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify([email, ...existing]));
      }
    } catch {
      // ignore
    }
    return { ok: true, email };
  },
};
