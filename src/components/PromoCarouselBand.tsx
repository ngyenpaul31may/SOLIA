import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CATALOG_BY_ID, PROMO_SLIDES, type Product } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';

interface PromoCarouselBandProps {
  onAddToCart: (product: Product) => void;
}

const SLIDE_I18N_KEY: Record<string, string> = {
  'promo-trio': 'trio',
  'promo-chips': 'chips',
  'promo-duo': 'duo',
};

export default function PromoCarouselBand({ onAddToCart }: PromoCarouselBandProps) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const activeSlide = PROMO_SLIDES[index];
  const slideKey = SLIDE_I18N_KEY[activeSlide.id] ?? 'trio';

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
  };

  const handleShopSlide = () => {
    const product = CATALOG_BY_ID[activeSlide.productId];
    if (product) {
      onAddToCart(product);
    }
  };

  return (
    <section
      id="promo"
      aria-label={t('promo.sectionAria')}
      className="w-full scroll-mt-[72px] lg:h-[calc(100svh-72px)] lg:min-h-[600px] flex flex-col border-b border-[#3c422e]"
    >
      {/* Harvest Ticker Strip — anchored at the top of the Get Refills / Promo viewport frame */}
      <div className="shrink-0 w-full bg-[#fff4ec] border-y border-[#3c422e] px-[24px] md:px-[48px] py-3">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[13px] md:text-[14px] text-[#3c422e]">
          <span className="inline-flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4 text-[#3c422e] shrink-0"
              aria-hidden="true"
            >
              <path
                d="M4 19C6.5 11 12.5 6 20 5C19 12.5 14 18.5 6 20L4 19Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M4 19L15 9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span>
              {t('hero.nowServing')} <strong>{t('hero.origin')}</strong>
            </span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#3c422e]/60">
            /
          </span>
          <span>
            {t('hero.harvestSeason')} <strong>{t('hero.seasonDates')}</strong>
          </span>
        </div>
      </div>

      {/* Full-Bleed Split Promo Band filling the remaining viewport height */}
      <div
        className="flex-1 min-h-0 transition-colors duration-500"
        style={{ backgroundColor: activeSlide.bgColor }}
      >
        <div className="h-full grid grid-cols-1 lg:grid-cols-2">
          {/* Left: Centered Editorial Promo Copy */}
          <div
            data-reveal=""
            className="flex flex-col items-center justify-center text-center px-[30px] py-[44px] lg:py-[28px]"
          >
            <p className="graza-badge flex items-center gap-2.5 mb-4">
              <span aria-hidden="true">✦</span>
              <span>{t(`promo.${slideKey}.badge`)}</span>
              <span aria-hidden="true">✦</span>
            </p>

            <h2 className="font-editorial-display text-[#3c422e] text-[60px] sm:text-[78px] xl:text-[96px] leading-[0.9] tracking-[-0.03em]">
              {t(`promo.${slideKey}.title`)}
            </h2>

            <p className="mt-4 text-[16px] md:text-[18px] leading-[1.45] max-w-[380px] text-[#3c422e]">
              {t(`promo.${slideKey}.description`)}
            </p>

            <button
              type="button"
              onClick={handleShopSlide}
              className="mt-7 rounded-[10px] border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-9 py-3.5 text-[15px] font-medium uppercase tracking-[0.08em] hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
            >
              {t(`promo.${slideKey}.cta`)}
            </button>

            {/* Signature Split Carousel Arrow Control */}
            <div className="mt-6 inline-flex items-center rounded-[10px] border border-[#3c422e] bg-[#fff4ec]/75 divide-x divide-[#3c422e] overflow-hidden">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t('promo.prev')}
                className="px-4 py-2.5 text-[#3c422e] hover:bg-[#fff4ec] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t('promo.next')}
                className="px-4 py-2.5 text-[#3c422e] hover:bg-[#fff4ec] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-2.5 text-[12px] text-[#3c422e]/75" aria-live="polite">
              {index + 1} / {PROMO_SLIDES.length}
            </p>
          </div>

          {/* Right: 20px-Radius Full-Height Product Showcase */}
          <div
            data-reveal=""
            className="p-[20px] md:p-[28px] lg:p-[36px] flex items-stretch min-h-0"
          >
            <div className="w-full h-full overflow-hidden rounded-[20px] bg-[#fff4ec]/30">
              <img
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                className="w-full h-full min-h-[320px] lg:min-h-0 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
