import { useState } from 'react';
import { Calendar, Check, Heart, Ruler, ShieldCheck, Sparkles, Star, X } from 'lucide-react';
import { formatPrice } from '../services/boutiqueService';
import type { CartItem, CurrencyCode, Product } from '../types/boutique';

interface ProductQuickViewModalProps {
  product: Product | null;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (payload: {
    product: Product;
    size: string;
    color: string;
    stitchingOption: CartItem['stitchingOption'];
    customMeasurements?: string;
    extraPriceInr: number;
  }) => void;
  onOpenAppointment: () => void;
}

export function ProductQuickViewModal({
  product,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onOpenAppointment,
}: ProductQuickViewModalProps) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [stitching, setStitching] = useState<CartItem['stitchingOption']>('Standard Sizing');
  const [customNotes, setCustomNotes] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  if (!product) return null;

  const activeSize = selectedSize || product.sizes[0];
  const activeColor = selectedColor || product.colors[0].name;
  const extraPriceInr = stitching === 'Custom Tailored (+₹2,500)' ? 2500 : 0;

  const handleConfirmAdd = () => {
    onAddToBag({
      product,
      size: activeSize,
      color: activeColor,
      stitchingOption: stitching,
      customMeasurements: activeSize === 'Custom' || stitching.includes('Custom') ? customNotes : undefined,
      extraPriceInr,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1815]/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF8F5] border border-[#E6DACB] shadow-2xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF8F5]/90 hover:bg-white flex items-center justify-center text-[#231F20] shadow cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Column */}
        <div className="lg:col-span-6 bg-[#EFE8DF] flex flex-col">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <img
              src={product.images[selectedImg] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover object-top"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#FAF8F5]/95 text-[#231F20] text-[10px] uppercase tracking-[0.18em] px-3 py-1 font-medium">
                {product.badge}
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 p-3 bg-[#F3EDE6]">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setSelectedImg(i)}
                  className={`w-16 h-20 overflow-hidden border transition-all cursor-pointer ${
                    selectedImg === i ? 'border-[#231F20]' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 overflow-y-auto space-y-5">
          <div>
            <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#8A7D74] mb-1.5">
              <span>{product.category.replace('-', ' ')}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-[#231F20]">
                <Star className="w-3 h-3 fill-[#B88B72] text-[#B88B72]" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>
            <h2 className="font-editorial text-3xl text-[#231F20] leading-tight">{product.title}</h2>
            <p className="text-sm text-[#6E655F] mt-1 font-light">{product.subtitle}</p>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-xl font-medium text-[#231F20]">
                {formatPrice(product.priceInr + extraPriceInr, currency)}
              </span>
              {product.compareAtInr && (
                <span className="text-sm text-[#9C9188] line-through">
                  {formatPrice(product.compareAtInr, currency)}
                </span>
              )}
              <span className="text-[11px] text-[#7B6D63] ml-auto">Inclusive of all taxes</span>
            </div>
          </div>

          <p className="text-sm text-[#4A423D] leading-relaxed font-light border-y border-[#E8DDD1] py-4">
            {product.description}
          </p>

          {/* Color Swatches */}
          <div>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6E655F] mb-2">
              Shade: <strong className="text-[#231F20] font-medium">{activeColor}</strong>
            </span>
            <div className="flex items-center gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-2 px-3 py-1.5 border text-xs transition-all cursor-pointer ${
                    activeColor === c.name
                      ? 'border-[#231F20] bg-[#F3EDE6]'
                      : 'border-[#E2D6C8] hover:border-[#B88B72]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-[#C9B9A8]"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E655F]">
                Select Size: <strong className="text-[#231F20] font-medium">{activeSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#B88B72] hover:underline cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-3.5 py-2 text-xs border transition-all cursor-pointer ${
                    activeSize === size
                      ? 'border-[#231F20] bg-[#231F20] text-[#FAF8F5]'
                      : 'border-[#E2D6C8] text-[#231F20] hover:border-[#231F20]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {showSizeGuide && (
              <div className="mt-3 p-3 bg-[#F3EDE6] border border-[#E5D9CA] text-xs text-[#4A423D] space-y-1">
                <p className="font-medium text-[#231F20]">Standard Indian Couture Sizing (Inches)</p>
                <p>XS: Bust 32" • Waist 26" | S: Bust 34" • Waist 28" | M: Bust 36" • Waist 30"</p>
                <p>L: Bust 38" • Waist 32" | XL: Bust 40" • Waist 34" | Custom: Tailored after your bespoke measurement fitting.</p>
              </div>
            )}
          </div>

          {/* Blouse / Tailoring Option */}
          <div>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6E655F] mb-2">
              {product.blouseIncluded ? 'Blouse & Tailoring Preference' : 'Fit & Finishing Preference'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  'Standard Sizing',
                  ...(product.blouseIncluded ? ['Unstitched Blouse'] : []),
                  'Custom Tailored (+₹2,500)',
                ] as CartItem['stitchingOption'][]
              ).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStitching(opt)}
                  className={`px-3 py-2 text-[11px] border text-left transition-all cursor-pointer ${
                    stitching === opt
                      ? 'border-[#231F20] bg-[#EFE6DC] font-medium'
                      : 'border-[#E2D6C8] hover:border-[#B88B72]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {(activeSize === 'Custom' || stitching === 'Custom Tailored (+₹2,500)') && (
              <textarea
                rows={2}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Optional: share height with heels, blouse neckline preference, or sleeve length..."
                className="mt-2.5 w-full bg-white border border-[#DECFC0] px-3 py-2 text-xs focus:outline-none focus:border-[#B88B72]"
              />
            )}
          </div>

          {/* Craftsmanship Specs */}
          <div className="bg-[#F3EDE6] p-4 space-y-2 text-xs text-[#4A423D]">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-[#B88B72] shrink-0 mt-0.5" />
              <span>
                <strong className="font-medium text-[#231F20]">Craftsmanship:</strong>{' '}
                {product.craftsmanship}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B88B72] shrink-0 mt-0.5" />
              <span>
                <strong className="font-medium text-[#231F20]">Dispatch:</strong>{' '}
                {product.deliveryWindow}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#B88B72] shrink-0 mt-0.5" />
              <span>
                <strong className="font-medium text-[#231F20]">Stylist Note:</strong>{' '}
                {product.stylingNote}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleConfirmAdd}
              className="flex-1 bg-[#231F20] hover:bg-[#3B3330] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Add to Shopping Bag
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className="px-4 py-3.5 border border-[#D8C9B9] hover:border-[#231F20] flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#B88B72] text-[#B88B72]' : ''}`} />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAppointment();
            }}
            className="w-full py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#8A7D74] hover:text-[#231F20] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#B88B72]" />
            Want a personal fitting for this piece? Book an Atelier Visit
          </button>
        </div>
      </div>
    </div>
  );
}
