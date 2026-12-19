import { useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { boutiqueService } from '../services/boutiqueService';
import type { CategorySlug } from '../types/boutique';

interface FooterProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onOpenAppointment: () => void;
}

export function Footer({ onSelectCategory, onOpenAppointment }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    await boutiqueService.subscribeNewsletter(email.trim());
    setSubscribed(true);
    setEmail('');
  };

  const jumpToCategory = (cat: CategorySlug) => {
    onSelectCategory(cat);
    document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#EFE7DD] border-t border-[#E2D4C5] text-[#231F20]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand & Newsletter */}
        <div className="lg:col-span-5 space-y-5 pr-0 lg:pr-8">
          <BrandLogo size="md" showWordmark tone="dark" />
          <p className="text-xs text-[#5B524C] leading-relaxed font-light max-w-md">
            Ravali Rao Design crafts pure chiffon sarees, botanical raw-silk lehengas, and sunlit
            resort pret designed for timeless Indian celebrations worldwide.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2.5 max-w-sm">
            <label className="block text-[10.5px] uppercase tracking-[0.2em] text-[#6E655F]">
              Join The Atelier Inner Circle
            </label>
            <div className="flex border border-[#CBBBA9] bg-[#FAF8F5]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for trunk show invites"
                className="flex-1 px-3.5 py-2.5 text-xs bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#231F20] text-[#FAF8F5] px-4 py-2.5 text-[10.5px] uppercase tracking-[0.18em] flex items-center gap-1 hover:bg-[#3A322F] cursor-pointer"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
            {subscribed && (
              <p className="text-[11px] text-[#7D5A47]">
                Welcome to Ravali Rao Design. Early access invitations are on their way.
              </p>
            )}
          </form>
        </div>

        {/* Categories */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#8A7D74] font-medium">
            Top Categories
          </h4>
          <ul className="space-y-2 text-xs text-[#4A423D]">
            <li>
              <button type="button" onClick={() => jumpToCategory('sarees')} className="hover:text-[#B88B72] cursor-pointer">
                Pure Chiffon Sarees
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpToCategory('lehengas')} className="hover:text-[#B88B72] cursor-pointer">
                Pastel Lehengas
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpToCategory('kurta-sets')} className="hover:text-[#B88B72] cursor-pointer">
                Anarkali &amp; Kurta Sets
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpToCategory('summer-pret')} className="hover:text-[#B88B72] cursor-pointer">
                Summer Pret Co-ords
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpToCategory('bridesmaid')} className="hover:text-[#B88B72] cursor-pointer">
                Bridesmaid Edit
              </button>
            </li>
          </ul>
        </div>

        {/* Client Care */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#8A7D74] font-medium">
            Client Concierge
          </h4>
          <ul className="space-y-2 text-xs text-[#4A423D]">
            <li>
              <button type="button" onClick={onOpenAppointment} className="hover:text-[#B88B72] cursor-pointer">
                Book Atelier Appointment
              </button>
            </li>
            <li>Custom Sizing &amp; Blouse Guide</li>
            <li>Worldwide Express Shipping</li>
            <li>Ready-to-Ship 48-Hr Edit</li>
            <li>Garment Care &amp; Preservation</li>
          </ul>
        </div>

        {/* Flagship Contact */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#8A7D74] font-medium">
            Flagship &amp; Workshop
          </h4>
          <div className="space-y-2.5 text-xs text-[#4A423D] font-light">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#B88B72] shrink-0 mt-0.5" />
              <span>Ravali Rao Design Flagship Atelier</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#B88B72] shrink-0" />
              <span>+91 98110 42100 (Concierge &amp; WhatsApp)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#B88B72] shrink-0" />
              <span>concierge@ravaliraodesign.in</span>
            </p>
            <p className="flex items-center gap-2 pt-1">
              <Instagram className="w-4 h-4 text-[#B88B72] shrink-0" />
              <span>@ravaliraodesign</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal & CloudDB Ready Badge */}
      <div className="border-t border-[#E2D4C5] py-5 px-4 sm:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7A6F67]">
          <p>© {new Date().getFullYear()} Ravali Rao Design. All Rights Reserved.</p>
          <p className="tracking-wide">
            Static Showcase Edition • Modular Data Service Layer Ready for CloudDB Integration
          </p>
        </div>
      </div>
    </footer>
  );
}
