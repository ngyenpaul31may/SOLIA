import { useState } from 'react';
import { EXTRA_PRODUCTS, PRODUCTS, type Product } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';
import { SoliaWordmarkSvg } from './Illustrations';

interface ProductShowcaseProps {
  onAddToCart: (product: Product) => void;
}

function ProductCard({
  product,
  onAddToCart,
  fitViewport = false,
}: {
  product: Product;
  onAddToCart: (product: Product) => void;
  fitViewport?: boolean;
}) {
  const { t } = useI18n();
  const displayName = product.id === 'chips' ? t('shop.chips.name') : product.name;
  const displayTag = t(`shop.${product.id}.tag`);
  const displayBadge = t(`shop.${product.id}.badge`);
  const displaySubtitle = t(`shop.${product.id}.subtitle`);
  const displayTagline = t(`shop.${product.id}.tagline`);

  return (
    <article className={`group flex flex-col ${fitViewport ? 'lg:h-full lg:min-h-0' : ''}`}>
      {/* 20px-Radius Image Frame on Canvas (Zero Drop Shadow) */}
      <div
        className={`relative rounded-[20px] overflow-hidden bg-[#f6e6d9] ${
          fitViewport ? 'lg:flex-1 lg:min-h-0' : ''
        }`}
      >
        {/* Top Overlay Micro-Label + Price */}
        <div className="absolute top-3 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
          <span className="graza-badge text-[11px] sm:text-[12px] bg-[#fff4ec]/90 px-2.5 py-1 rounded-full border border-[#3c422e]">
            {displayTag}
          </span>
          <span className="text-[14px] font-medium bg-[#fff4ec]/90 text-[#3c422e] px-2.5 py-0.5 rounded-full border border-[#3c422e]">
            ${product.price}
          </span>
        </div>

        <img
          src={product.image}
          alt={`${displayName} — ${displaySubtitle}`}
          className={`w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] ${
            fitViewport ? 'aspect-[3/4] lg:aspect-auto lg:h-full' : 'aspect-[3/4]'
          }`}
        />

        {/* Quick-Add Pill */}
        <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex justify-center">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="w-full rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-4 py-2 text-[13px] font-medium tracking-wide hover:bg-[#d1e030] transition-colors cursor-pointer"
          >
            {t('shop.addToCart', { price: product.price })}
          </button>
        </div>
      </div>

      {/* Centered Editorial Caption Below Image */}
      <div className="shrink-0 mt-3 text-center px-2">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <span
            className="text-[11px] uppercase tracking-[0.06em] text-[#3c422e] pt-1"
            style={{ fontFamily: 'var(--font-typewriter-mono)' }}
          >
            {displayBadge}
          </span>
          <h3 className="font-editorial-display text-[38px] md:text-[46px] leading-[0.92] tracking-[-0.02em] text-[#3c422e]">
            {product.id === 'drizzle' || product.id === 'sizzle' || product.id === 'frizzle'
              ? `“${displayName}”`
              : displayName}
          </h3>
          <span
            className="text-[11px] uppercase tracking-[0.06em] text-[#3c422e] pt-1"
            style={{ fontFamily: 'var(--font-typewriter-mono)' }}
          >
            {product.volume}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-0.5 font-editorial-display text-[34px] md:text-[42px] leading-[1.02] tracking-[-0.025em] underline underline-offset-[4px] decoration-[1px] text-[#3c422e] hover:opacity-75 cursor-pointer"
        >
          {displaySubtitle}
        </button>

        <p
          className="mt-2 text-[12px] md:text-[13px] leading-[1.4] text-[#3c422e]"
          style={{ fontFamily: 'var(--font-typewriter-mono)' }}
        >
          {displayTagline}
        </p>
      </div>
    </article>
  );
}

export default function ProductShowcase({ onAddToCart }: ProductShowcaseProps) {
  const { t } = useI18n();
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="w-full bg-[#fff4ec] text-[#3c422e] pt-[24px]">
      {/* Edge-to-Edge Giant SOLIA Wordmark */}
      <div data-reveal="" className="w-full px-[12px] md:px-[24px]">
        <SoliaWordmarkSvg className="w-full h-auto text-[#3c422e]" />
      </div>

      {/* Main Showcase Frame: Subtitle + 3 Bottles + Shop All fit in 1 viewport on desktop */}
      <div
        id="shop"
        className={`scroll-mt-[72px] px-[24px] md:px-[48px] py-6 lg:py-7 flex flex-col justify-between ${
          showAll ? '' : 'lg:h-[calc(100svh-72px)] lg:min-h-[620px]'
        }`}
      >
        {/* Centered Condensed Display Subtitle */}
        <div data-reveal="" className="shrink-0 mb-5 lg:mb-6 text-center">
          <h2 className="font-editorial-display text-[46px] sm:text-[50px] md:text-[56px] leading-[0.95] tracking-[-0.025em] text-[#3c422e]">
            {t('shop.subtitle')}
          </h2>
        </div>

        {/* 3-Column Core Product Lineup */}
        <div
          data-reveal=""
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 ${
            showAll ? '' : 'lg:flex-1 lg:min-h-0'
          }`}
        >
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              fitViewport={!showAll}
            />
          ))}
        </div>

        {/* Expandable Extra Catalog Items (The Trio & SOLIA Potato Chips) */}
        {showAll && (
          <div className="mt-10 pt-10 border-t border-dashed border-[#3c422e]/50 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 max-w-[900px] mx-auto w-full">
            {EXTRA_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}

        {/* Full-Width Shop All Pill Bar with Retro Checkerboard Offset Plate */}
        <div className="shrink-0 mt-6 lg:mt-5 pb-1.5 pr-1.5">
          <div className="relative w-full">
            {/* Retro micro-checkerboard offset plate (Olive Ink + Linen Cream, zero box-shadow) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-full border border-[#3c422e]"
              style={{
                backgroundImage:
                  'repeating-conic-gradient(#3c422e 0% 25%, #fff4ec 0% 50%)',
                backgroundSize: '4px 4px',
              }}
            />
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="relative z-10 w-full rounded-full border border-[#3c422e] bg-[#d1e030] text-[#3c422e] py-2.5 md:py-3 px-8 font-editorial-display text-[32px] md:text-[40px] leading-none tracking-[-0.02em] flex items-center justify-center gap-3 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform cursor-pointer"
            >
              <span>
                {(showAll ? t('shop.showFewer') : t('shop.shopAll')).replace(/\s*[→↑]\s*$/, '')}
              </span>
              <svg
                viewBox="0 0 36 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={`w-7 md:w-8 h-auto transition-transform duration-300 ${
                  showAll ? '-rotate-90' : ''
                }`}
              >
                <path
                  d="M1 8H28M28 8L20 3.2L22.6 8L20 12.8L28 8Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="currentColor"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Dashed Hairline Separator */}
      <div className="mt-4 border-b border-dashed border-[#3c422e]/60" />
    </section>
  );
}
