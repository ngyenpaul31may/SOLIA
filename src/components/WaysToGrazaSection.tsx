import { useState } from 'react';
import { COOKING_VERBS, type CookingVerb } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';
import { HandDrawnOvalSvg } from './Illustrations';

interface WaysToGrazaSectionProps {
  onOpenRecipe: (recipe: CookingVerb) => void;
}

// Organic staggered positions & sizes for the 7 cooking verbs
const VERB_STYLES: Record<string, { size: string; rotate: string; offset: string }> = {
  sear: { size: 'text-[48px] sm:text-[64px]', rotate: '-rotate-2', offset: 'ml-1 sm:ml-6' },
  fry: { size: 'text-[46px] sm:text-[58px]', rotate: 'rotate-2', offset: 'mt-4 sm:mt-8' },
  grill: { size: 'text-[50px] sm:text-[68px]', rotate: '-rotate-1', offset: 'ml-2 sm:ml-14' },
  roast: { size: 'text-[46px] sm:text-[60px]', rotate: 'rotate-1', offset: 'mt-2 sm:mt-6' },
  bake: { size: 'text-[48px] sm:text-[64px]', rotate: '-rotate-2', offset: 'ml-1 sm:ml-4' },
  garnish: { size: 'text-[46px] sm:text-[56px]', rotate: 'rotate-1', offset: 'mt-3 sm:mt-6' },
  knead: { size: 'text-[48px] sm:text-[62px]', rotate: '-rotate-1', offset: 'ml-2 sm:ml-14' },
};

const MARQUEE_CHUNKS = Array.from({ length: 10 }, (_, idx) => idx);

export default function WaysToGrazaSection({ onOpenRecipe }: WaysToGrazaSectionProps) {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState<string>(COOKING_VERBS[0].id);
  const activeVerb = COOKING_VERBS.find((item) => item.id === activeId) ?? COOKING_VERBS[0];

  return (
    <section
      id="glog"
      className="w-full scroll-mt-[72px] overflow-x-clip bg-[#9eef80] text-[#3c422e]"
    >
      {/* Anchor alias so footer #recipes links land here smoothly */}
      <div id="recipes" className="scroll-mt-[72px]" />

      {/* Top Running Marquee */}
      <div className="w-full border-y border-[#3c422e] py-3 overflow-hidden" aria-hidden="true">
        <div className="graza-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_CHUNKS.map((chunk) => (
                <span
                  key={`${dup}-${chunk}`}
                  className="graza-badge text-[13px] tracking-[0.16em] px-6 whitespace-nowrap"
                >
                  {t('ways.marquee')} <span className="ml-6">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 50/50 Split Content */}
      <div className="px-[24px] md:px-[48px] py-[60px] md:py-[80px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column: Scattered Cooking Verb Cluster */}
        <div data-reveal="" className="flex flex-col items-center lg:items-start">
          <div
            role="tablist"
            aria-label={t('ways.chooseMethod')}
            className="w-full max-w-[520px] grid grid-cols-2 gap-x-6 gap-y-4 items-center"
          >
            {COOKING_VERBS.map((item) => {
              const isActive = item.id === activeVerb.id;
              const style = VERB_STYLES[item.id] ?? {
                size: 'text-[52px]',
                rotate: 'rotate-0',
                offset: '',
              };
              return (
                <div key={item.id} className={`flex ${style.offset}`}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`relative inline-flex items-center justify-center px-6 py-2.5 font-editorial-display leading-[0.95] tracking-[-0.025em] text-[#3c422e] transition-transform hover:scale-105 cursor-pointer ${style.size} ${style.rotate}`}
                  >
                    <span className="relative z-10">{t(`ways.verb.${item.id}`)}</span>
                    {isActive && (
                      <HandDrawnOvalSvg className="absolute inset-0 w-full h-full text-[#3c422e] pointer-events-none" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => onOpenRecipe(activeVerb)}
              className="rounded-[10px] border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-7 py-3.5 text-[15px] font-medium hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
            >
              {t('ways.moreRecipes')}
            </button>
          </div>
        </div>

        {/* Right Column: Inline Recipe Card (Floats on Squeeze Bottle Green, No Box/Border) */}
        <div data-reveal="" className="w-full max-w-[600px] mx-auto lg:mx-0 lg:ml-auto">
          <div className="overflow-hidden rounded-[20px] bg-[#f6e6d9]">
            <img
              key={activeVerb.id}
              src={activeVerb.image}
              alt={activeVerb.imageAlt}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[15px] md:text-[16px] text-[#3c422e]">
                {t('ways.recipePrefix')}{' '}
                <span className="font-medium">{t(`ways.title.${activeVerb.id}`)}</span>
              </p>
              <p className="text-[13px] text-[#3c422e]/80 mt-0.5">
                {activeVerb.prepTime} · {t('ways.bestWith', { oil: activeVerb.recommendedOil })}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenRecipe(activeVerb)}
              className="self-start sm:self-auto shrink-0 text-[15px] font-medium underline underline-offset-4 text-[#3c422e] hover:opacity-70 transition-opacity cursor-pointer"
            >
              {t('ways.makeThisDish')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
