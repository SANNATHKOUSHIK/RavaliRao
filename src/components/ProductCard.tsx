import { useState } from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../services/boutiqueService';
import type { CurrencyCode, Product } from '../types/boutique';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const secondaryImage = product.images[1] || product.images[0];

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Portrait Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE8DF] mb-4">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="block w-full h-full text-left cursor-pointer"
          aria-label={`View ${product.title}`}
        >
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ${
              hovered && secondaryImage !== product.images[0]
                ? 'opacity-0 scale-105'
                : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {secondaryImage !== product.images[0] && (
            <img
              src={secondaryImage}
              alt={`${product.title} alternate detail`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </button>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.badge && (
            <span className="bg-[#FAF8F5]/95 backdrop-blur-sm text-[#231F20] text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 font-medium">
              {product.badge}
            </span>
          )}
          {product.readyToShip && (
            <span className="bg-[#231F20]/85 text-[#FAF8F5] text-[9.5px] uppercase tracking-[0.14em] px-2.5 py-0.5">
              48-Hr Dispatch
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FAF8F5]/90 backdrop-blur-sm flex items-center justify-center text-[#231F20] hover:bg-white transition-all shadow-sm cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#B88B72] text-[#B88B72]' : 'stroke-[1.6]'
            }`}
          />
        </button>

        {/* Hover Quick Action Bar */}
        <div
          className={`absolute inset-x-3 bottom-3 z-10 flex items-center gap-2 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex-1 bg-[#FAF8F5]/95 hover:bg-white text-[#231F20] py-2.5 text-[10.5px] uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-1.5 backdrop-blur-sm transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="flex-1 bg-[#231F20] hover:bg-[#3A322F] text-[#FAF8F5] py-2.5 text-[10.5px] uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 justify-between space-y-2">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#8A7D74]">
              {product.fabric}
            </span>
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-[#D4C5B6]"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="font-editorial text-xl text-[#231F20] leading-snug hover:text-[#B88B72] transition-colors cursor-pointer"
          >
            {product.title}
          </h3>
          <p className="text-xs text-[#6E655F] font-light line-clamp-1 mt-0.5">{product.subtitle}</p>
        </div>

        <div className="flex items-baseline gap-2.5 pt-1">
          <span className="text-sm font-medium tracking-wide text-[#231F20]">
            {formatPrice(product.priceInr, currency)}
          </span>
          {product.compareAtInr && (
            <span className="text-xs text-[#9C9188] line-through">
              {formatPrice(product.compareAtInr, currency)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
