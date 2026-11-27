import { useState } from 'react';
import { COOKING_VERBS, type CookingVerb } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';
import { HandDrawnOvalSvg } from './Illustrations';

interface WaysToGrazaSectionProps {
  onOpenRecipe: (recipe: CookingVerb) => void;
}

const LEFT_COLUMN_VERBS = [
  { id: 'sear', rotate: '-rotate-[5deg]', offset: 'ml-6 sm:ml-10' },
  { id: 'grill', rotate: 'rotate-[7deg]', offset: 'ml-0 sm:ml-2' },
  { id: 'bake', rotate: '-rotate-[6deg]', offset: 'ml-8 sm:ml-14' },
];

const RIGHT_COLUMN_VERBS = [
  { id: 'fry', rotate: 'rotate-[4deg]', offset: 'ml-10 sm:ml-16' },
  { id: 'roast', rotate: 'rotate-[8deg]', offset: 'ml-0 sm:ml-2' },
  { id: 'garnish', rotate: '-rotate-[5deg]', offset: 'ml-8 sm:ml-14' },
  { id: 'knead', rotate: 'rotate-[7deg]', offset: 'ml-2 sm:ml-6' },
];

const MARQUEE_CHUNKS = Array.from({ length: 10 }, (_, idx) => idx);

export default function WaysToGrazaSection({ onOpenRecipe }: WaysToGrazaSectionProps) {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState<string>(COOKING_VERBS[0].id);
  const activeVerb = COOKING_VERBS.find((item) => item.id === activeId) ?? COOKING_VERBS[0];

  const renderVerbButton = (cfg: { id: string; rotate: string; offset: string }) => {
    const isActive = cfg.id === activeVerb.id;
    return (
      <div key={cfg.id} className={`flex ${cfg.offset}`}>
        <button
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => setActiveId(cfg.id)}
          className={`relative inline-flex items-center justify-center px-9 py-3.5 font-editorial-display text-[48px] sm:text-[60px] lg:text-[66px] leading-[0.9] tracking-[-0.025em] text-[#3c422e] transition-transform hover:scale-105 cursor-pointer ${cfg.rotate}`}
        >
          <span className="relative z-10">{t(`ways.verb.${cfg.id}`)}</span>
          {isActive && (
            <HandDrawnOvalSvg className="absolute -inset-x-3 -inset-y-1 w-[calc(100%+24px)] h-[calc(100%+8px)] text-[#3c422e] pointer-events-none" />
          )}
        </button>
      </div>
    );
  };

  return (
    <section
      id="glog"
      className="w-full scroll-mt-[72px] overflow-x-clip bg-[#d1e030] text-[#3c422e] lg:min-h-[calc(100svh-72px)] flex flex-col justify-between"
    >
      {/* Anchor alias so footer #recipes links land here smoothly */}
      <div id="recipes" className="scroll-mt-[72px]" />

      {/* Top Running Typewriter Marquee (clean floating row, no borders or stars) */}
      <div
        className="w-full pt-6 pb-3 overflow-hidden"
        style={{ fontFamily: 'var(--font-typewriter-mono)' }}
        aria-hidden="true"
      >
        <div className="graza-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_CHUNKS.map((chunk) => (
                <span
                  key={`${dup}-${chunk}`}
                  className="text-[13px] md:text-[14px] uppercase tracking-[0.1em] px-8 md:px-14 whitespace-nowrap text-[#3c422e]"
                >
                  {t('ways.marquee')}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 50/50 Split Content */}
      <div className="flex-1 flex items-center px-[24px] md:px-[48px] pt-[24px] pb-[56px] md:pb-[72px]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          {/* Left Column: Scattered 2-Column Cooking Verb Cluster + Retro Pill Button */}
          <div data-reveal="" className="flex flex-col items-center">
            <div
              role="tablist"
              aria-label={t('ways.chooseMethod')}
              className="w-full max-w-[540px] grid grid-cols-2 gap-x-4 sm:gap-x-8 items-start"
            >
              {/* Left 3-verb stack: Sear, Grill, Bake */}
              <div className="flex flex-col gap-5 sm:gap-7 pt-2">
                {LEFT_COLUMN_VERBS.map(renderVerbButton)}
              </div>

              {/* Right 4-verb stack: Fry, Roast, Garnish, Knead */}
              <div className="flex flex-col gap-4 sm:gap-6">
                {RIGHT_COLUMN_VERBS.map(renderVerbButton)}
              </div>
            </div>

            {/* Retro Pill CTA with micro-checkerboard offset plate */}
            <div className="mt-10 md:mt-12 pb-1 pr-1">
              <div className="relative inline-block">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-[4px] translate-y-[4px] rounded-full border border-[#3c422e]"
                  style={{
                    backgroundImage:
                      'repeating-conic-gradient(#3c422e 0% 25%, #fff4ec 0% 50%)',
                    backgroundSize: '4px 4px',
                  }}
                />
                <button
                  type="button"
                  onClick={() => onOpenRecipe(activeVerb)}
                  style={{ fontFamily: 'var(--font-typewriter-mono)' }}
                  className="relative z-10 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-8 py-2.5 text-[13px] md:text-[14px] leading-none hover:translate-x-[2px] hover:translate-y-[2px] transition-transform cursor-pointer"
                >
                  {t('ways.moreRecipes')}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Inline Recipe Photo + Left-Aligned Typewriter Caption */}
          <div data-reveal="" className="w-full max-w-[620px] mx-auto lg:mx-0 lg:ml-auto">
            <div className="overflow-hidden rounded-[20px] bg-[#f6e6d9]">
              <img
                key={activeVerb.id}
                src={activeVerb.image}
                alt={activeVerb.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div
              className="mt-4 flex flex-col items-start gap-2"
              style={{ fontFamily: 'var(--font-typewriter-mono)' }}
            >
              <p className="text-[13px] md:text-[14px] text-[#3c422e]">
                {t('ways.recipePrefix')} {t(`ways.title.${activeVerb.id}`)}
              </p>

              <button
                type="button"
                onClick={() => onOpenRecipe(activeVerb)}
                className="inline-flex items-center gap-2 text-[12px] md:text-[13px] uppercase tracking-[0.06em] text-[#3c422e] border-b border-dashed border-[#3c422e] pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
              >
                <span>{t('ways.makeThisDish').replace(/\s*→\s*$/, '')}</span>
                <svg viewBox="0 0 18 10" fill="none" className="w-3.5 h-auto" aria-hidden="true">
                  <path
                    d="M1 5H15M15 5L10.5 2L11.8 5L10.5 8L15 5Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    fill="currentColor"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
