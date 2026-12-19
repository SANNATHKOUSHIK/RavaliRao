import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import type { CategorySlug } from '../types/boutique';

interface HeroSectionProps {
  onExploreCollection: (cat: CategorySlug) => void;
  onOpenAppointment: () => void;
}

export function HeroSection({ onExploreCollection, onOpenAppointment }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section id="top" className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#E8DDD1]">
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
              idx === activeSlide ? 'scale-105' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1916]/75 via-[#1E1916]/25 to-[#1E1916]/10" />
        </div>
      ))}

      {/* Editorial Copy Overlay */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 sm:px-12 pb-14 sm:pb-20 flex flex-col justify-end">
        <div className="max-w-2xl text-[#FAF8F5]">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#F3E5D8] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E5C6B0]" />
            <span>{current.eyebrow}</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[66px] font-normal leading-[1.04] tracking-tight mb-4">
            {current.title}
          </h1>

          <p className="text-sm sm:text-base text-[#F4ECE4]/90 font-light leading-relaxed max-w-xl mb-8">
            {current.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onExploreCollection(current.filterCategory);
                document.getElementById('collection-showcase')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 bg-[#FAF8F5] text-[#231F20] hover:bg-[#EFE5DA] px-7 py-3.5 text-[11.5px] uppercase tracking-[0.2em] font-medium transition-all cursor-pointer"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenAppointment}
              className="inline-flex items-center gap-2 border border-[#FAF8F5]/65 text-[#FAF8F5] hover:bg-[#FAF8F5]/15 backdrop-blur-sm px-6 py-3.5 text-[11.5px] uppercase tracking-[0.2em] transition-all cursor-pointer"
            >
              Book Private Styling
            </button>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="absolute right-6 sm:right-12 bottom-14 sm:bottom-20 flex items-center gap-3">
          <div className="flex items-center gap-2 mr-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide ? 'w-8 bg-[#FAF8F5]' : 'w-2 bg-[#FAF8F5]/45 hover:bg-[#FAF8F5]/75'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous Hero Slide"
            className="w-10 h-10 rounded-full border border-[#FAF8F5]/40 text-[#FAF8F5] hover:bg-[#FAF8F5]/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next Hero Slide"
            className="w-10 h-10 rounded-full border border-[#FAF8F5]/40 text-[#FAF8F5] hover:bg-[#FAF8F5]/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
