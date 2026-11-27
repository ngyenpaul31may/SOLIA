import { useState } from 'react';
import { EXTRA_PRODUCTS, PRODUCTS, type Product } from '../data/grazaData';
import { GrazaWordmarkSvg } from './Illustrations';

interface ProductShowcaseProps {
  onAddToCart: (product: Product) => void;
}

function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: (product: Product) => void;
}) {
  return (
    <article className="group flex flex-col">
      {/* 20px-Radius Image Frame on Canvas (Zero Drop Shadow) */}
      <div className="relative rounded-[20px] overflow-hidden bg-[#f6e6d9]">
        {/* Top Overlay Micro-Label + Price */}
        <div className="absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
          <span className="graza-badge text-[11px] sm:text-[12px] bg-[#fff4ec]/90 px-2.5 py-1 rounded-full border border-[#3c422e]">
            {product.tag}
          </span>
          <span className="text-[15px] font-medium bg-[#fff4ec]/90 text-[#3c422e] px-2.5 py-0.5 rounded-full border border-[#3c422e]">
            ${product.price}
          </span>
        </div>

        <img
          src={product.image}
          alt={`${product.name} — ${product.subtitle}`}
          className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Quick-Add Pill */}
        <div className="absolute inset-x-4 bottom-4 z-10 flex justify-center">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="w-full rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-4 py-2.5 text-[13px] font-medium tracking-wide hover:bg-[#d1e030] transition-colors cursor-pointer"
          >
            + Add to Cart — ${product.price}
          </button>
        </div>
      </div>

      {/* Centered Editorial Caption Below Image */}
      <div className="mt-5 text-center px-2">
        <div className="flex items-baseline justify-center gap-3 flex-wrap">
          <span className="graza-badge text-[11px]">{product.badge}</span>
          <h3 className="font-editorial-display text-[46px] leading-[0.95] text-[#3c422e]">
            {product.name}
          </h3>
          <span className="graza-badge text-[11px]">{product.volume}</span>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-1.5 text-[16px] underline underline-offset-4 decoration-1 text-[#3c422e] hover:opacity-75 cursor-pointer"
        >
          {product.subtitle}
        </button>

        <p className="mt-2 text-[14px] leading-[1.4] text-[#3c422e]/85">{product.tagline}</p>
      </div>
    </article>
  );
}

export default function ProductShowcase({ onAddToCart }: ProductShowcaseProps) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section
      id="shop"
      className="w-full scroll-mt-[72px] bg-[#fff4ec] text-[#3c422e] pt-[24px] pb-[64px]"
    >
      {/* Edge-to-Edge Giant GRAZA Wordmark */}
      <div className="w-full px-[12px] md:px-[24px]">
        <GrazaWordmarkSvg className="w-full h-auto text-[#3c422e]" />
      </div>

      {/* Centered Condensed Display Subtitle */}
      <div className="px-[24px] md:px-[48px] mt-4 md:mt-6 mb-10 md:mb-14 text-center">
        <h2 className="font-editorial-display text-[46px] sm:text-[52px] md:text-[60px] leading-[0.95] tracking-[-0.025em] text-[#3c422e]">
          Olive oil the way it should be.
        </h2>
      </div>

      {/* 3-Column Core Product Lineup */}
      <div className="px-[24px] md:px-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>

        {/* Expandable Extra Catalog Items (The Trio & Graza Potato Chips) */}
        {showAll && (
          <div className="mt-10 pt-10 border-t border-dashed border-[#3c422e]/50 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 max-w-[900px] mx-auto">
            {EXTRA_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}

        {/* Full-Width Shop All CTA Bar */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="w-full rounded-[10px] border border-[#3c422e] bg-[#d1e030] text-[#3c422e] py-5 px-8 text-[16px] md:text-[18px] font-bold uppercase tracking-[0.1em] leading-none hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
          >
            {showAll ? 'Show Fewer ↑' : 'Shop All →'}
          </button>
        </div>
      </div>

      {/* Bottom Dashed Hairline Separator */}
      <div className="mt-[64px] border-b border-dashed border-[#3c422e]/60" />
    </section>
  );
}
