import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  wishlistCount: number;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

const ANNOUNCEMENTS = [
  'Ravali Rao Design • Complimentary Worldwide Express Shipping Above ₹45,000',
  'Book a 1-on-1 Private Styling Appointment at Our Flagship Atelier',
  'Ready-to-Ship Festive Sarees & Lehengas — Dispatched Within 48 Hours',
];

const SCROLL_LINKS: { label: string; href: string }[] = [
  { label: 'Trending Now', href: '#hot-categories' },
  { label: 'Shop by Category', href: '#shop-by-category' },
  { label: 'Collections', href: '#collection-showcase' },
  { label: 'Signature Sarees', href: '#signature-sarees' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Journal', href: '#journal' },
  { label: 'Atelier Visit', href: '#flagship-atelier' },
];

export function Navbar({
  wishlistCount,
  cartCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}: NavbarProps) {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement Bar */}
      <div className="bg-[#231F20] text-[#FAF8F5] text-[11px] tracking-[0.18em] uppercase py-2 px-4 text-center font-light">
        <span className="transition-opacity duration-500">{ANNOUNCEMENTS[announcementIdx]}</span>
      </div>

      {/* Main Two-Row Editorial Header (LoveSummer Inspired) */}
      <div className="bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DDD1]">
        {/* Row 1: Search Left • Centered Brand Logo • Wishlist & Bag Right */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-18 lg:h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Search */}
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-[#231F20] hover:text-[#B88B72] transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="p-1.5 text-[#231F20] hover:text-[#B88B72] transition-colors cursor-pointer"
              aria-label="Search boutique"
            >
              <Search className="w-[19px] h-[19px] stroke-[1.6]" />
            </button>
          </div>

          {/* Center: Ravali Rao Design Monogram & Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center justify-center shrink-0"
          >
            <BrandLogo size="sm" showWordmark tone="dark" />
          </a>

          {/* Right: Wishlist & Shopping Bag */}
          <div className="flex items-center justify-end gap-4 sm:gap-5 flex-1">
            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative p-1.5 text-[#231F20] hover:text-[#B88B72] transition-colors cursor-pointer"
              aria-label="Saved Trousseau Wishlist"
            >
              <Heart className="w-[19px] h-[19px] stroke-[1.6]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B88B72] text-white text-[9px] flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-1.5 text-[#231F20] hover:text-[#B88B72] transition-colors cursor-pointer flex items-center gap-1.5"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.6]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1 w-4 h-4 rounded-full bg-[#231F20] text-white text-[9px] flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Row 2: Centered Scroll-Section Hyperlinks */}
        <nav
          aria-label="Page Sections"
          className="hidden lg:flex items-center justify-center gap-7 xl:gap-9 px-8 pb-3.5 pt-0.5"
        >
          {SCROLL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10.5px] uppercase tracking-[0.2em] text-[#4A423D] hover:text-[#B88B72] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8DDD1] bg-[#FAF8F5] px-6 py-5">
            <div className="grid grid-cols-2 gap-3">
              {SCROLL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-left text-[11px] uppercase tracking-[0.16em] py-2 border-b border-[#EDE3D8] text-[#231F20] hover:text-[#B88B72]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
