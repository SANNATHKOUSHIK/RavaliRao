import { useEffect, useMemo, useState } from 'react';
import { Check, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import {
  AppointmentModal,
  CartDrawer,
  SearchDrawer,
  WishlistDrawer,
} from './components/DrawersAndModals';
import {
  CategoryStrip,
  HeritageSareeFeature,
  JournalAndFlagship,
  OccasionGrid,
  PressAndTestimonials,
} from './components/EditorialSections';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HotCategoriesShelf } from './components/HotCategoriesShelf';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { PRODUCTS } from './data/catalog';
import { boutiqueService } from './services/boutiqueService';
import type {
  CartItem,
  CategorySlug,
  CurrencyCode,
  OccasionSlug,
  Product,
} from './types/boutique';

const CATEGORY_TABS: { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All Couture' },
  { slug: 'sarees', label: 'Sarees' },
  { slug: 'lehengas', label: 'Lehengas' },
  { slug: 'kurta-sets', label: 'Kurta Sets' },
  { slug: 'summer-pret', label: 'Summer Pret' },
  { slug: 'bridesmaid', label: 'Bridesmaid' },
];

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [activeOccasion, setActiveOccasion] = useState<OccasionSlug | null>(null);
  const [readyToShipOnly, setReadyToShipOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const currency: CurrencyCode = 'INR';

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => boutiqueService.getWishlistIds());
  const [cart, setCart] = useState<CartItem[]>([]);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    boutiqueService
      .listProducts({
        category: activeCategory,
        occasion: activeOccasion,
        readyToShipOnly,
      })
      .then((list) => {
        if (!cancelled) setProducts(list);
      });
    return () => {
      cancelled = true;
    };
  }, [activeCategory, activeOccasion, readyToShipOnly]);

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    if (sortBy === 'price-asc') {
      copy.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b.priceInr - a.priceInr);
    }
    return copy;
  }, [products, sortBy]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      boutiqueService.saveWishlistIds(next);
      showToast(exists ? 'Removed from Saved Trousseau' : 'Saved to your Trousseau');
      return next;
    });
  };

  const handleAddToBag = (payload: {
    product: Product;
    size: string;
    color: string;
    stitchingOption: CartItem['stitchingOption'];
    customMeasurements?: string;
    extraPriceInr: number;
  }) => {
    const key = `${payload.product.id}__${payload.size}__${payload.color}__${payload.stitchingOption}`;
    const unitPriceInr = payload.product.priceInr + payload.extraPriceInr;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === key);
      if (existing) {
        return prev.map((item) =>
          item.id === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: key,
          product: payload.product,
          size: payload.size,
          color: payload.color,
          stitchingOption: payload.stitchingOption,
          customMeasurements: payload.customMeasurements,
          quantity: 1,
          unitPriceInr,
        },
      ];
    });
    setCartOpen(true);
    showToast(`Added ${payload.product.title} to your bag`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToBag({
      product,
      size: product.sizes[0],
      color: product.colors[0].name,
      stitchingOption: 'Standard Sizing',
      extraPriceInr: 0,
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleSelectCategoryFromNav = (cat: CategorySlug, readyOnly = false) => {
    setActiveCategory(cat);
    setActiveOccasion(null);
    setReadyToShipOnly(readyOnly);
  };

  const handleSelectOccasion = (occ: OccasionSlug) => {
    setActiveCategory('all');
    setReadyToShipOnly(false);
    setActiveOccasion(occ);
  };

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#231F20]">
      <Navbar
        wishlistCount={wishlistIds.length}
        cartCount={totalBagCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExploreCollection={(c) => handleSelectCategoryFromNav(c, false)}
          onOpenAppointment={() => setAppointmentOpen(true)}
        />

        <HotCategoriesShelf
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onQuickAdd={handleQuickAdd}
          onViewAllCategory={handleSelectCategoryFromNav}
        />

        <CategoryStrip onSelectCategory={handleSelectCategoryFromNav} />

        {/* Signature Collection & Interactive Filter Grid */}
        <section
          id="collection-showcase"
          className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 scroll-mt-36"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#E6DACB]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.26em] text-[#B88B72]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quick Picks &amp; Seasonal Edit</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#231F20] mt-1">
                {activeOccasion
                  ? `${activeOccasion.replace('-', ' ')} Collection`
                  : readyToShipOnly
                  ? 'Express 48-Hour Dispatch'
                  : 'Curated For Your Celebrations'}
              </h2>
            </div>

            {/* Filters & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setReadyToShipOnly(!readyToShipOnly)}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  readyToShipOnly
                    ? 'bg-[#231F20] text-[#FAF8F5] border-[#231F20]'
                    : 'border-[#DECFC0] text-[#4A423D] hover:border-[#231F20]'
                }`}
              >
                Ready to Ship Only
              </button>

              {activeOccasion && (
                <button
                  type="button"
                  onClick={() => setActiveOccasion(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.14em] bg-[#EFE6DC] text-[#231F20] cursor-pointer"
                >
                  Occasion: {activeOccasion}
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              <div className="inline-flex items-center gap-2 border border-[#DECFC0] px-3 py-2 bg-white">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#8A7D74]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort products"
                  className="text-[11px] uppercase tracking-[0.14em] bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured Edit</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.slug && !activeOccasion;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.slug);
                    setActiveOccasion(null);
                  }}
                  className={`whitespace-nowrap px-5 py-2 text-[11.5px] uppercase tracking-[0.18em] transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#231F20] text-[#FAF8F5] border-[#231F20]'
                      : 'bg-transparent text-[#6E655F] border-[#E5D9CA] hover:border-[#231F20] hover:text-[#231F20]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {sortedProducts.length === 0 ? (
            <div className="py-16 text-center bg-[#F3EDE6] border border-[#E6DACB] space-y-3">
              <p className="font-editorial text-3xl text-[#231F20]">
                No couture pieces match this exact filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setActiveOccasion(null);
                  setReadyToShipOnly(false);
                }}
                className="bg-[#231F20] text-[#FAF8F5] px-6 py-2.5 text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currency={currency}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          )}
        </section>

        <HeritageSareeFeature
          onShopSarees={() => handleSelectCategoryFromNav('sarees', false)}
          onOpenAppointment={() => setAppointmentOpen(true)}
        />

        <OccasionGrid onSelectOccasion={handleSelectOccasion} />

        <PressAndTestimonials />

        <JournalAndFlagship onOpenAppointment={() => setAppointmentOpen(true)} />
      </main>

      <Footer
        onSelectCategory={(c) => handleSelectCategoryFromNav(c, false)}
        onOpenAppointment={() => setAppointmentOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ProductQuickViewModal
        product={quickViewProduct}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onOpenAppointment={() => setAppointmentOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        currency={currency}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={wishlistedProducts}
        currency={currency}
        onRemove={handleToggleWishlist}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      <SearchDrawer
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        allProducts={PRODUCTS}
        currency={currency}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      <AppointmentModal open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />

      {/* Subtle Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#231F20] text-[#FAF8F5] px-5 py-3 shadow-xl flex items-center gap-2.5 text-xs tracking-wide border border-[#49403C]">
          <Check className="w-4 h-4 text-[#D9B8AA]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
