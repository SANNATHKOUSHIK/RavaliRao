import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Heart,
  Plus,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { formatPrice } from '../services/boutiqueService';
import type { CategorySlug, CurrencyCode, Product } from '../types/boutique';

export interface HotCategoryTab {
  id: string;
  label: string;
  badge?: string;
  thumb: string;
  filterCategory?: CategorySlug;
  productIds?: string[];
  readyOnly?: boolean;
}

const HOT_TABS: HotCategoryTab[] = [
  {
    id: 'top-picks',
    label: 'Top Picks',
    badge: 'HOT',
    thumb: './images/prod-pink-saree.jpg',
    productIds: [
      'prod-pink-zareen',
      'prod-alice-lehenga',
      'prod-blue-crystal',
      'prod-red-anargul',
      'prod-mint-sharara',
      'prod-haldi-anarkali',
    ],
  },
  {
    id: 'chiffon-sarees',
    label: 'Chiffon Sarees',
    thumb: './images/prod-champagne-organza.jpg',
    filterCategory: 'sarees',
  },
  {
    id: 'bridal-lehengas',
    label: 'Bridal Lehengas',
    thumb: './images/prod-alice-lehenga.jpg',
    filterCategory: 'lehengas',
  },
  {
    id: 'haldi-festive',
    label: 'Haldi & Kurtas',
    thumb: './images/prod-haldi-kurta.jpg',
    filterCategory: 'kurta-sets',
  },
  {
    id: 'bridesmaid',
    label: 'Bridesmaid',
    thumb: './images/prod-mint-sharara.jpg',
    filterCategory: 'bridesmaid',
  },
  {
    id: 'summer-pret',
    label: 'Resort Pret',
    thumb: './images/prod-lavender-coord.jpg',
    filterCategory: 'summer-pret',
  },
  {
    id: 'express-48h',
    label: '48-Hr Express',
    thumb: './images/prod-red-anargul.jpg',
    readyOnly: true,
  },
];

interface HotCategoriesShelfProps {
  currency: CurrencyCode;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onViewAllCategory: (cat: CategorySlug, readyOnly?: boolean) => void;
}

/**
 * Zepto-inspired "Top Hot Categories" tabbed shelf styled in Ravali Rao Design's
 * signature dusty-blush (#DFB4A5), warm champagne, and espresso palette.
 * Active category tab seamlessly merges downward into the horizontal product tray.
 */
export function HotCategoriesShelf({
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
  onViewAllCategory,
}: HotCategoriesShelfProps) {
  const [activeTabId, setActiveTabId] = useState<string>(HOT_TABS[0].id);
  const railRef = useRef<HTMLDivElement>(null);

  const activeTab = HOT_TABS.find((t) => t.id === activeTabId) || HOT_TABS[0];

  const shelfProducts = PRODUCTS.filter((p) => {
    if (activeTab.productIds) {
      return activeTab.productIds.includes(p.id);
    }
    if (activeTab.readyOnly) {
      return p.readyToShip;
    }
    if (activeTab.filterCategory && activeTab.filterCategory !== 'all') {
      return p.category === activeTab.filterCategory;
    }
    return true;
  });

  const scrollRail = (dir: 'left' | 'right') => {
    if (!railRef.current) return;
    const offset = dir === 'left' ? -340 : 340;
    railRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="hot-categories"
      className="relative bg-gradient-to-b from-[#F3EDE6] via-[#F7F3EE] to-[#FAF8F5] pt-8 pb-10 sm:pt-12 sm:pb-14 border-b border-[#E6DACB] scroll-mt-32"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-8">
        {/* Editorial Header Banner inside the Hot Categories Zone */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 px-1">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#8A7D74] font-medium">
              <Flame className="w-3.5 h-3.5 text-[#B88B72] fill-[#B88B72]" />
              <span>Ravali Rao Design • Trending Right Now</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-4xl text-[#231F20] tracking-wide uppercase mt-0.5">
              Top Hot Categories
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              onViewAllCategory(activeTab.filterCategory || 'all', activeTab.readyOnly);
              document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#231F20] bg-white hover:bg-[#FAF8F5] px-4 py-2 rounded-full border border-[#DECFC0] transition-colors cursor-pointer"
          >
            <span>Explore {activeTab.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Zepto-Style Connected Icon Tabs Row */}
        <div className="flex items-stretch gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-0 px-0.5">
          {HOT_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`relative shrink-0 w-[86px] sm:w-[118px] flex flex-col items-center pt-2.5 pb-3 px-2 transition-all cursor-pointer rounded-t-2xl ${
                  isActive
                    ? 'bg-white text-[#231F20] border-t border-x border-[#E6DACB] shadow-[0_-4px_14px_rgba(35,31,32,0.04)] z-10 -mb-px'
                    : 'bg-[#EAE2D7]/70 hover:bg-white/75 text-[#4A423D] mb-1.5 rounded-2xl border border-transparent'
                }`}
              >
                {tab.badge && (
                  <span className="absolute top-1.5 right-1.5 bg-[#231F20] text-[#FAF8F5] text-[8px] font-semibold tracking-wider px-1.5 py-0.5 rounded-full">
                    {tab.badge}
                  </span>
                )}
                <div
                  className={`w-13 h-13 sm:w-16 sm:h-16 rounded-xl overflow-hidden border mb-2 bg-[#EFE8DF] ${
                    isActive ? 'border-[#B88B72] ring-2 ring-[#E8DDD1]' : 'border-[#E2D6C8]'
                  }`}
                >
                  <img
                    src={tab.thumb}
                    alt={tab.label}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span
                  className={`text-[11px] sm:text-xs text-center leading-tight line-clamp-2 ${
                    isActive ? 'font-semibold text-[#231F20]' : 'font-medium text-[#5A504A]'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Connected Trending Product Shelf */}
        <div className="relative bg-white rounded-b-2xl rounded-tr-2xl border border-[#E6DACB] shadow-sm px-3 sm:px-6 py-5 sm:py-6">
          {/* Desktop Scroll Arrows */}
          <button
            type="button"
            onClick={() => scrollRail('left')}
            aria-label="Scroll hot products left"
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#DFD2C3] shadow-md items-center justify-center text-[#231F20] hover:bg-[#231F20] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail('right')}
            aria-label="Scroll hot products right"
            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#DFD2C3] shadow-md items-center justify-center text-[#231F20] hover:bg-[#231F20] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Horizontal Scrollable Cards (Zepto card ergonomics in Luxury Couture styling) */}
          <div
            ref={railRef}
            className="flex gap-3.5 sm:gap-5 overflow-x-auto scroll-smooth pb-2 px-1"
          >
            {shelfProducts.map((product) => {
              const wishlisted = wishlistIds.includes(product.id);
              const savingsInr =
                product.compareAtInr && product.compareAtInr > product.priceInr
                  ? product.compareAtInr - product.priceInr
                  : 0;

              return (
                <div
                  key={product.id}
                  className="shrink-0 w-[176px] sm:w-[224px] flex flex-col group"
                >
                  {/* Card Thumbnail + Top Heart + Zepto-style Bottom-Right "+" Add Button */}
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#EFE8DF] border border-[#E9DED2] mb-2.5">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="block w-full h-full cursor-pointer"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    {/* Top-Left Badge */}
                    {product.badge && (
                      <span className="absolute top-2 left-2 bg-[#231F20]/85 text-[#FAF8F5] text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-sm">
                        {product.badge}
                      </span>
                    )}

                    {/* Top-Right Wishlist Heart */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label="Save item"
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-xs hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          wishlisted ? 'fill-[#B86E59] text-[#B86E59]' : 'text-[#231F20]'
                        }`}
                      />
                    </button>

                    {/* Zepto-style Bottom-Right "+" Quick Add Button */}
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      aria-label={`Quick add ${product.title}`}
                      className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-lg bg-white hover:bg-[#231F20] text-[#B86E59] hover:text-white border-2 border-[#DFB4A5] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>

                  {/* Price Pill + Compare Price */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-block bg-[#231F20] text-[#FAF8F5] text-xs font-semibold px-2 py-0.5 rounded-md">
                      {formatPrice(product.priceInr, currency)}
                    </span>
                    {product.compareAtInr && (
                      <span className="text-[11px] text-[#9C9188] line-through">
                        {formatPrice(product.compareAtInr, currency)}
                      </span>
                    )}
                  </div>

                  {savingsInr > 0 ? (
                    <span className="text-[10.5px] font-semibold text-[#9C4E3B] mt-1">
                      Save {formatPrice(savingsInr, currency)}
                    </span>
                  ) : (
                    <span className="text-[10.5px] font-medium text-[#9A6F60] mt-1 inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Couture Handcrafted
                    </span>
                  )}

                  {/* Product Title */}
                  <h3
                    onClick={() => onQuickView(product)}
                    className="font-editorial text-lg text-[#231F20] leading-snug line-clamp-2 mt-1 hover:text-[#9A6F60] cursor-pointer"
                  >
                    {product.title}
                  </h3>

                  {/* Fabric + Dispatch Strip */}
                  <p className="text-[10.5px] text-[#7A6F67] line-clamp-1 mt-0.5">
                    {product.fabric}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] text-[#564D47] mt-1">
                    <Clock className="w-3 h-3 text-[#B88B72]" />
                    <span>{product.readyToShip ? '48-Hr Express Ship' : 'Made to Order'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Promo Strip echoing Zepto's crisp bottom perk bar */}
          <div className="mt-4 pt-3 border-t border-[#EDE3D8] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#4A423D]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#B86E59]" />
              <span>
                <strong className="font-medium text-[#231F20]">Complimentary Custom Blouse Fitting</strong>{' '}
                &amp; Insured Express Delivery above ₹45,000
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onViewAllCategory(activeTab.filterCategory || 'all', activeTab.readyOnly);
                document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#9A6F60] hover:text-[#231F20] cursor-pointer"
            >
              View Full {activeTab.label} →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
