interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Faithfully renders the Ravali Rao Design interlocking "R R" monogram
 * with its signature dusty-blush (#DFB4A5) heritage badge.
 */
export function BrandLogo({
  size = 'md',
  showWordmark = true,
  tone = 'dark',
}: BrandLogoProps) {
  const imgSize =
    size === 'sm' ? 'h-9 w-11' : size === 'lg' ? 'h-14 w-16' : 'h-11 w-13';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${imgSize} rounded-sm overflow-hidden border border-[#D4A393]/60 shadow-xs bg-[#DFB4A5] shrink-0 flex items-center justify-center`}
      >
        <img
          src="./images/ravali-logo.png"
          alt="Ravali Rao Design Monogram"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {showWordmark && (
        <div className="flex flex-col text-left">
          <span
            className={`font-editorial text-lg sm:text-xl tracking-[0.22em] uppercase leading-none font-medium ${
              tone === 'light' ? 'text-[#FAF8F5]' : 'text-[#231F20]'
            }`}
          >
            RAVALI RAO DESIGN
          </span>
          <span
            className={`text-[9px] tracking-[0.3em] uppercase mt-1 ${
              tone === 'light' ? 'text-[#E8C5B8]' : 'text-[#9A6F60]'
            }`}
          >
            Couture Atelier
          </span>
        </div>
      )}
    </div>
  );
}
