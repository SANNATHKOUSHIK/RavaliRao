import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { boutiqueService, formatPrice } from '../services/boutiqueService';
import type { CartItem, CurrencyCode, Product } from '../types/boutique';

/* -------------------------------------------------------------------------- */
/*                                 CART DRAWER                                */
/* -------------------------------------------------------------------------- */

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  currency,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('India');
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const subtotalInr = items.reduce((sum, item) => sum + item.unitPriceInr * item.quantity, 0);
  const freeShippingThreshold = 45000;
  const remainingForFreeShip = Math.max(0, freeShippingThreshold - subtotalInr);
  const progressPct = Math.min(100, (subtotalInr / freeShippingThreshold) * 100);

  const handlePlaceInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await boutiqueService.submitOrderInquiry({
      customerName,
      email,
      phone,
      shippingCity: city,
      shippingCountry: country,
      currency,
      items,
      totalInr: subtotalInr,
    });
    setSubmitting(false);
    setSubmittedOrderId(res.id);
    onClearCart();
  };

  const resetAndClose = () => {
    setSubmittedOrderId(null);
    setCheckoutOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1C1815]/55 backdrop-blur-xs flex justify-end" onClick={resetAndClose}>
      <aside
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E6DACB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E6DACB] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#B88B72]" />
            <h2 className="font-editorial text-2xl text-[#231F20]">Your Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 text-[#6E655F] hover:text-[#231F20] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {!submittedOrderId && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F3EDE6] border-b border-[#E6DACB] text-xs text-[#4A423D]">
            <p className="mb-1.5">
              {remainingForFreeShip === 0
                ? 'You have unlocked Complimentary Insured Worldwide Express Shipping.'
                : `Add ${formatPrice(remainingForFreeShip, currency)} more for complimentary worldwide express shipping.`}
            </p>
            <div className="h-1 bg-[#E2D6C8] overflow-hidden">
              <div
                className="h-full bg-[#B88B72] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedOrderId ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#B88B72] mx-auto stroke-[1.5]" />
              <span className="block text-[10.5px] uppercase tracking-[0.24em] text-[#8A7D74]">
                Boutique Order Reserved
              </span>
              <h3 className="font-editorial text-3xl text-[#231F20]">Thank You, {customerName}</h3>
              <p className="text-sm text-[#6E655F] font-light leading-relaxed">
                Your order reference <strong className="text-[#231F20]">{submittedOrderId}</strong> has
                been logged. The Ravali Rao Design concierge will reach out on{' '}
                <strong className="text-[#231F20]">{phone}</strong> to confirm measurements and
                dispatch timelines.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-4 bg-[#231F20] text-[#FAF8F5] px-7 py-3 text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#C8B8A8] mx-auto stroke-[1.3]" />
              <p className="font-editorial text-2xl text-[#231F20]">Your bag is currently empty</p>
              <p className="text-xs text-[#6E655F] font-light max-w-xs mx-auto">
                Explore pure chiffon sarees, pastel lehengas, and festive kurta sets handcrafted at our atelier.
              </p>
            </div>
          ) : checkoutOpen ? (
            <form id="checkout-form" onSubmit={handlePlaceInquiry} className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E8DDD1]">
                <h3 className="font-editorial text-2xl text-[#231F20]">Concierge Checkout</h3>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="text-xs text-[#B88B72] underline cursor-pointer"
                >
                  Back to Bag
                </button>
              </div>
              <p className="text-xs text-[#6E655F] font-light">
                Static demo checkout — stores order draft cleanly via{' '}
                <code className="bg-[#EFE8DF] px-1">boutiqueService</code>, ready for CloudDB + Razorpay/Stripe.
              </p>
              <div>
                <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#6E655F] mb-1">
                  Full Name *
                </label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="w-full bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#6E655F] mb-1">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#6E655F] mb-1">
                    WhatsApp / Phone *
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98100 00000"
                    className="w-full bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#6E655F] mb-1">
                    City *
                  </label>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New Delhi"
                    className="w-full bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#6E655F] mb-1">
                    Country *
                  </label>
                  <input
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
                  />
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-5 border-b border-[#EDE3D8]">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-20 h-28 object-cover object-top bg-[#EFE8DF] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-editorial text-lg text-[#231F20] leading-snug">
                        {item.product.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                        className="text-[#9C9188] hover:text-[#231F20] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#8A7D74] mt-0.5">
                      {item.color} • Size: {item.size}
                    </p>
                    <p className="text-[11px] text-[#B88B72]">{item.stitchingOption}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#DECFC0]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="px-2 py-1 text-[#231F20] hover:bg-[#EFE8DF] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="px-2 py-1 text-[#231F20] hover:bg-[#EFE8DF] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-[#231F20]">
                        {formatPrice(item.unitPriceInr * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!submittedOrderId && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E6DACB] bg-[#F3EDE6] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-[0.16em] text-xs text-[#6E655F]">Estimated Subtotal</span>
              <span className="font-editorial text-2xl text-[#231F20]">
                {formatPrice(subtotalInr, currency)}
              </span>
            </div>
            {checkoutOpen ? (
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="w-full bg-[#231F20] hover:bg-[#3A322F] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Confirming Reservation...' : 'Confirm Boutique Order'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full bg-[#231F20] hover:bg-[#3A322F] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                Proceed to Concierge Checkout
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               WISHLIST DRAWER                              */
/* -------------------------------------------------------------------------- */

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  currency: CurrencyCode;
  onRemove: (id: string) => void;
  onSelectProduct: (p: Product) => void;
}

export function WishlistDrawer({
  open,
  onClose,
  products,
  currency,
  onRemove,
  onSelectProduct,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1C1815]/55 backdrop-blur-xs flex justify-end" onClick={onClose}>
      <aside
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E6DACB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E6DACB] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-[#B88B72] fill-[#B88B72]" />
            <h2 className="font-editorial text-2xl text-[#231F20]">Saved Trousseau</h2>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {products.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <Heart className="w-10 h-10 text-[#C8B8A8] mx-auto stroke-[1.3]" />
              <p className="font-editorial text-2xl text-[#231F20]">No saved pieces yet</p>
              <p className="text-xs text-[#6E655F] font-light">
                Tap the heart icon on any saree or lehenga to curate your personal trousseau list.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div key={product.id} className="flex gap-4 pb-4 border-b border-[#EDE3D8]">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-20 h-28 object-cover object-top bg-[#EFE8DF]"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-editorial text-lg text-[#231F20]">{product.title}</h4>
                    <p className="text-xs text-[#8A7D74] mt-0.5">{product.fabric}</p>
                    <p className="text-sm font-medium text-[#231F20] mt-1">
                      {formatPrice(product.priceInr, currency)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="text-[10.5px] uppercase tracking-[0.16em] bg-[#231F20] text-[#FAF8F5] px-3.5 py-2 cursor-pointer"
                    >
                      Select Size
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="text-[11px] text-[#8A7D74] hover:text-[#231F20] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                SEARCH DRAWER                               */
/* -------------------------------------------------------------------------- */

interface SearchDrawerProps {
  open: boolean;
  onClose: () => void;
  allProducts: Product[];
  currency: CurrencyCode;
  onSelectProduct: (p: Product) => void;
}

export function SearchDrawer({
  open,
  onClose,
  allProducts,
  currency,
  onSelectProduct,
}: SearchDrawerProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.toLowerCase().trim();
  const matches = q
    ? allProducts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.occasions.some((o) => o.includes(q))
      )
    : allProducts.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 bg-[#1C1815]/55 backdrop-blur-xs flex items-start justify-center pt-16 px-4" onClick={onClose}>
      <div
        className="w-full max-w-3xl bg-[#FAF8F5] border border-[#E6DACB] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#D8C9B9] pb-3">
          <Search className="w-5 h-5 text-[#B88B72]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pure chiffon sarees, haldi anarkalis, pastel lehengas..."
            className="flex-1 bg-transparent text-base text-[#231F20] placeholder:text-[#9C9188] focus:outline-none"
          />
          <button type="button" onClick={onClose} className="p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#8A7D74] mb-4">
            {q ? `${matches.length} Pieces Found` : 'Trending at the Atelier'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[55vh] overflow-y-auto">
            {matches.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(p);
                }}
                className="flex items-center gap-3.5 text-left p-2 hover:bg-[#F3EDE6] transition-colors cursor-pointer"
              >
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-16 h-20 object-cover object-top bg-[#EFE8DF]"
                />
                <div>
                  <h4 className="font-editorial text-lg text-[#231F20]">{p.title}</h4>
                  <p className="text-[11px] text-[#8A7D74]">{p.fabric}</p>
                  <p className="text-xs font-medium text-[#231F20] mt-1">
                    {formatPrice(p.priceInr, currency)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             APPOINTMENT MODAL                              */
/* -------------------------------------------------------------------------- */

interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

export function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consultationType, setConsultationType] = useState<
    'Flagship Atelier Visit' | 'Bridal Trousseau Consultation'
  >('Flagship Atelier Visit');
  const [preferredDate, setPreferredDate] = useState('');
  const [occasion, setOccasion] = useState('Wedding / Bridal Trousseau');
  const [notes, setNotes] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await boutiqueService.submitAppointment({
      fullName,
      email,
      phone,
      consultationType,
      preferredDate,
      occasion,
      notes,
    });
    setConfirmedId(res.id);
  };

  const handleClose = () => {
    setConfirmedId(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1815]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAF8F5] border border-[#E6DACB] shadow-2xl p-6 sm:p-9 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 text-[#6E655F] hover:text-[#231F20] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmedId ? (
          <div className="py-8 text-center space-y-4">
            <Sparkles className="w-10 h-10 text-[#B88B72] mx-auto" />
            <span className="block text-[10.5px] uppercase tracking-[0.24em] text-[#8A7D74]">
              Appointment Confirmed • {confirmedId}
            </span>
            <h3 className="font-editorial text-3xl text-[#231F20]">We Look Forward to Styling You</h3>
            <p className="text-sm text-[#6E655F] font-light leading-relaxed">
              Our senior couture stylist has reserved your <strong>{consultationType}</strong> request
              for <strong>{preferredDate || 'upcoming availability'}</strong>. A calendar &amp;
              WhatsApp invite has been sent to <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="bg-[#231F20] text-[#FAF8F5] px-8 py-3 text-xs uppercase tracking-[0.2em] cursor-pointer"
            >
              Return to Boutique
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.24em] text-[#B88B72]">
              <Calendar className="w-4 h-4" />
              <span>Private Couture Concierge</span>
            </div>
            <h3 className="font-editorial text-3xl text-[#231F20]">
              Book an Atelier Appointment
            </h3>
            <p className="text-xs text-[#6E655F] font-light">
              Experience our fabrics and intricate hand-embroidery up close at the Ravali Rao Design salon.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {(
                ['Flagship Atelier Visit', 'Bridal Trousseau Consultation'] as const
              ).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setConsultationType(type)}
                  className={`py-2.5 px-3 text-xs border text-left transition-all cursor-pointer ${
                    consultationType === type
                      ? 'border-[#231F20] bg-[#EFE6DC] font-medium'
                      : 'border-[#E2D6C8] text-[#6E655F]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your Full Name *"
                className="bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Phone Number *"
                className="bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
              />
              <input
                required
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
              />
            </div>

            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full bg-white border border-[#DECFC0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#231F20]"
            >
              <option>Wedding / Bridal Trousseau</option>
              <option>Bridesmaid / Sister of the Bride</option>
              <option>Haldi / Mehendi Celebration</option>
              <option>Cocktail &amp; Reception Sarees</option>
              <option>Custom Colour / Measurement Enquiry</option>
            </select>

            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us about your event date, preferred pastel shades, or outfit pieces..."
              className="w-full bg-white border border-[#DECFC0] px-3.5 py-2 text-sm focus:outline-none focus:border-[#231F20]"
            />

            <button
              type="submit"
              className="w-full bg-[#231F20] hover:bg-[#3B3330] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Request Private Session
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
