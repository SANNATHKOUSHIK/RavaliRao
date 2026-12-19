import { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, MapPin, Quote, Sparkles, Star, X } from 'lucide-react';
import {
  CATEGORY_STRIP,
  EDITORIAL_STORIES,
  OCCASION_CARDS,
  PRESS_LOGOS,
  TESTIMONIALS,
} from '../data/catalog';
import type { CategorySlug, EditorialStory, OccasionSlug } from '../types/boutique';

interface CategoryStripProps {
  onSelectCategory: (cat: CategorySlug, readyOnly?: boolean) => void;
}

export function CategoryStrip({ onSelectCategory }: CategoryStripProps) {
  return (
    <section
      id="shop-by-category"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 scroll-mt-32"
    >
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#8A7D74]">
            Curated Edits
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#231F20] mt-1">
            Shop by Category
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            onSelectCategory('all', false);
            document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-[11px] uppercase tracking-[0.2em] text-[#231F20] hover:text-[#B88B72] inline-flex items-center gap-1.5 cursor-pointer"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {CATEGORY_STRIP.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              onSelectCategory(item.filter, item.readyOnly);
              document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group text-center cursor-pointer"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full bg-[#EFE8DF] mb-3 border border-[#E6DACB]">
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {item.readyOnly && (
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#231F20]/85 text-[#FAF8F5] text-[9px] uppercase tracking-[0.16em] px-2.5 py-1">
                  48-Hr Ship
                </span>
              )}
            </div>
            <h3 className="font-editorial text-lg text-[#231F20] group-hover:text-[#B88B72] transition-colors">
              {item.label}
            </h3>
            <p className="text-[11px] text-[#8A7D74] tracking-wide">{item.sublabel}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

interface HeritageBannerProps {
  onShopSarees: () => void;
  onOpenAppointment: () => void;
}

export function HeritageSareeFeature({ onShopSarees, onOpenAppointment }: HeritageBannerProps) {
  return (
    <section
      id="signature-sarees"
      className="bg-[#F3EDE6] border-y border-[#E6DACB] py-16 sm:py-24 scroll-mt-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 relative">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[3/4] overflow-hidden bg-[#E8DDD1]">
              <img
                src="./images/prod-champagne-organza.jpg"
                alt="Hand-embroidered Champagne Organza Saree"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="col-span-5 aspect-[3/4] overflow-hidden bg-[#E8DDD1] mb-6 shadow-lg border-4 border-[#FAF8F5]">
              <img
                src="./images/editorial-craft.jpg"
                alt="Karigar hand embroidery detail"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="hidden sm:block absolute -bottom-4 left-6 bg-[#FAF8F5] border border-[#E5D9CA] px-5 py-3 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8A7D74]">Atelier Metric</p>
            <p className="font-editorial text-2xl text-[#231F20]">140+ Karigar Hours Per Drape</p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6 lg:pl-6">
          <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.26em] text-[#B88B72]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Signature Heritage</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#231F20] leading-[1.1]">
            Signature Sarees —<br />
            <span className="italic font-normal text-[#6E5A4F]">To Wear, To Keep.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#564D47] font-light leading-relaxed max-w-xl">
            Every Ravali Rao Design saree begins with weightless pure viscose chiffon or silk tissue organza,
            custom-dyed in sunlit mineral pastels. Master karigars spend weeks hand-setting
            freshwater pearls, tonal resham florals, and scalloped zari edges that drape like mist
            and last like heirlooms.
          </p>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#E2D6C8]">
            <div>
              <p className="font-editorial text-2xl text-[#231F20]">100%</p>
              <p className="text-[11px] text-[#7A6F67] uppercase tracking-wider mt-0.5">Pure Fabrics</p>
            </div>
            <div>
              <p className="font-editorial text-2xl text-[#231F20]">48 Hrs</p>
              <p className="text-[11px] text-[#7A6F67] uppercase tracking-wider mt-0.5">Express Edit</p>
            </div>
            <div>
              <p className="font-editorial text-2xl text-[#231F20]">Global</p>
              <p className="text-[11px] text-[#7A6F67] uppercase tracking-wider mt-0.5">DHL Insured</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                onShopSarees();
                document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#231F20] hover:bg-[#3A322F] text-[#FAF8F5] px-7 py-3.5 text-[11.5px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Discover Sarees
            </button>
            <button
              type="button"
              onClick={onOpenAppointment}
              className="border border-[#231F20] text-[#231F20] hover:bg-[#231F20] hover:text-[#FAF8F5] px-6 py-3.5 text-[11.5px] uppercase tracking-[0.2em] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Atelier Styling
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface OccasionGridProps {
  onSelectOccasion: (occ: OccasionSlug) => void;
}

export function OccasionGrid({ onSelectOccasion }: OccasionGridProps) {
  return (
    <section
      id="occasions"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24 scroll-mt-32"
    >
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-[10.5px] uppercase tracking-[0.28em] text-[#8A7D74]">
          Celebrations &amp; Milestones
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#231F20] mt-2">
          Dressed for Every Ceremony
        </h2>
        <p className="text-sm text-[#6E655F] font-light mt-2.5">
          Curated palettes tailored for sunlit haldi courtyards, breezy garden mehendis, and starlit sangeet soirées.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {OCCASION_CARDS.map((card) => (
          <button
            key={card.occasion}
            type="button"
            onClick={() => {
              onSelectOccasion(card.occasion);
              document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative aspect-[3/4] overflow-hidden bg-[#EFE8DF] text-left cursor-pointer"
          >
            <img
              src={card.image}
              alt={card.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1916]/80 via-[#1E1916]/15 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-[#FAF8F5]">
              <h3 className="font-editorial text-2xl sm:text-3xl">{card.title}</h3>
              <p className="text-xs text-[#F3E9DF]/85 font-light mt-1">{card.subtitle}</p>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.2em] mt-3 text-[#E7C8B3] group-hover:translate-x-1 transition-transform">
                Explore Edit <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export function PressAndTestimonials() {
  return (
    <section id="testimonials" className="bg-[#F3EDE6] border-y border-[#E6DACB] scroll-mt-32">
      {/* Featured In Strip */}
      <div className="border-b border-[#E6DACB] py-10 overflow-hidden">
        <p className="text-center text-[10.5px] uppercase tracking-[0.3em] text-[#8A7D74] mb-6">
          Featured In
        </p>
        <div className="animate-marquee">
          {[...PRESS_LOGOS, ...PRESS_LOGOS].map((logo, idx) => (
            <span
              key={logo + idx}
              className="font-editorial text-2xl sm:text-3xl tracking-[0.22em] text-[#3A322F]/75 mx-10 sm:mx-16 whitespace-nowrap"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#8A7D74]">
            The Muses of Ravali Rao Design
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#231F20] mt-1.5">
            Don&apos;t Take Our Word For It
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#FAF8F5] border border-[#E6DACB] p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-5 h-5 text-[#B88B72]" />
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#B88B72] text-[#B88B72]" />
                    ))}
                  </div>
                </div>
                <p className="font-editorial text-xl text-[#231F20] leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-[#EDE3D8]">
                <img
                  src={t.avatarImage}
                  alt={t.clientName}
                  className="w-12 h-12 rounded-full object-cover object-top border border-[#DECFC0]"
                />
                <div>
                  <p className="text-sm font-medium text-[#231F20]">{t.clientName}</p>
                  <p className="text-[11px] text-[#8A7D74]">
                    {t.city} • {t.occasion}
                  </p>
                  <p className="text-[10.5px] text-[#B88B72] mt-0.5">{t.outfitTitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JournalAndFlagship({ onOpenAppointment }: { onOpenAppointment: () => void }) {
  const [activeStory, setActiveStory] = useState<EditorialStory | null>(null);

  return (
    <>
      {/* Editorial Journal */}
      <section
        id="journal"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24 scroll-mt-32"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#8A7D74]">
              Notes from the Studio
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#231F20] mt-1">
              The Atelier Journal
            </h2>
          </div>
          <p className="text-xs text-[#6E655F] max-w-sm font-light">
            Stories of craft, heirloom textiles, and sunlit destination styling from the Ravali Rao Design studio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {EDITORIAL_STORIES.map((story) => (
            <article
              key={story.id}
              onClick={() => setActiveStory(story)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE8DF] mb-4">
                <img
                  src={story.image}
                  alt={story.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#B88B72] mb-1.5">
                <span>{story.tag}</span>
                <span>•</span>
                <span className="text-[#8A7D74]">{story.readTime}</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#231F20] group-hover:text-[#B88B72] transition-colors leading-snug">
                {story.title}
              </h3>
              <p className="text-xs text-[#6E655F] font-light leading-relaxed mt-2 flex-1">
                {story.excerpt}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#231F20] mt-4">
                <BookOpen className="w-3.5 h-3.5 text-[#B88B72]" /> Read Essay
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Flagship Boutique Section */}
      <section
        id="flagship-atelier"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-20 scroll-mt-32"
      >
        <div className="bg-[#231F20] text-[#FAF8F5] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[460px]">
            <img
              src="./images/atelier-store.jpg"
              alt="Ravali Rao Design Flagship Couture Atelier"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
            <span className="text-[10.5px] uppercase tracking-[0.28em] text-[#D9B8AA]">
              Visit Ravali Rao Design Salon
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Experience Couture at Our Flagship Atelier
            </h2>
            <p className="text-sm text-[#DDD3C9] font-light leading-relaxed">
              Step into our sunlit atelier for private trousseau trials, fabric swatch
              selection, and custom colour &amp; silhouette consultations with Ravali Rao Design&apos;s
              senior stylists.
            </p>
            <div className="space-y-3 text-xs text-[#E8DDD1] pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9B8AA] shrink-0 mt-0.5" />
                <span>Ravali Rao Design Flagship Studio • Private Appointments Daily</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#D9B8AA] shrink-0 mt-0.5" />
                <span>Monday – Sunday • 11:00 AM to 7:30 PM IST (By Appointment &amp; Walk-ins)</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="bg-[#FAF8F5] text-[#231F20] hover:bg-[#EFE5DA] px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                Book Atelier Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Story Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1815]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="bg-[#FAF8F5] max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-[#E6DACB] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF8F5]/90 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-7 sm:p-10 space-y-4">
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-[#B88B72]">
                {activeStory.tag} • {activeStory.readTime}
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#231F20]">
                {activeStory.title}
              </h3>
              <div className="space-y-4 pt-2 text-sm text-[#4A423D] leading-relaxed font-light">
                {activeStory.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
