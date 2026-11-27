import { useI18n } from '../i18n/i18n';

export default function OliveGroveSection() {
  const { t } = useI18n();

  return (
    <section
      id="story"
      aria-label={t('grove.sectionAria')}
      className="relative w-full scroll-mt-[72px] min-h-[520px] md:min-h-[600px] overflow-hidden bg-[#3c422e]"
    >
      {/* Full-Bleed Edge-to-Edge Photograph (Zero Radius) */}
      <img
        src="./images/olive-grove.jpg"
        alt="Sunlit Iberian olive grove with rows of mature Picual olive trees"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Light Warm Olive Ink Scrim preserving bright sunlit olives */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(60,66,46,0.48) 0%, rgba(60,66,46,0.14) 55%, rgba(60,66,46,0.18) 100%)',
        }}
      />

      {/* Foreground Layout */}
      <div className="relative z-10 min-h-[520px] md:min-h-[600px] px-[24px] md:px-[56px] py-[32px] md:py-[44px] flex flex-col justify-between gap-10">
        {/* Top-Right Translucent Frosted Harvest Card */}
        <div
          data-reveal=""
          style={{ fontFamily: 'var(--font-typewriter-mono)' }}
          className="self-end w-[216px] sm:w-[232px] rounded-[18px] border border-[#fff4ec]/80 bg-[#3c422e]/25 backdrop-blur-md text-[#fff4ec] p-3.5 text-center"
        >
          <p className="inline-flex items-center justify-center gap-1.5 text-[9.5px] uppercase tracking-[0.09em] text-[#fff4ec] mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#fff4ec] shrink-0" aria-hidden="true" />
            <span>{t('grove.badge')}</span>
          </p>

          <div className="overflow-hidden rounded-[14px] bg-[#f6e6d9]/30">
            <img
              src="./images/harvest-hands.jpg"
              alt="Freshly harvested green Picual olives cradled in hands"
              className="aspect-square w-full object-cover"
            />
          </div>

          <p className="mt-3 text-[13px] md:text-[14px] leading-snug text-[#fff4ec]">
            {t('grove.origin')}
          </p>

          <div className="my-2.5 border-t border-dashed border-[#fff4ec]/70" />

          <p className="text-[11.5px] leading-[1.45] text-[#fff4ec]/95">
            {t('hero.harvestSeason').replace(/:\s*$/, '')}
            <br />
            {t('hero.seasonDates')}
          </p>
        </div>

        {/* Bottom-Left Editorial Headline & Retro EVOO Pill CTA */}
        <div data-reveal="" className="max-w-[660px]">
          <h2 className="font-editorial-display text-[#fff4ec] text-[48px] sm:text-[62px] md:text-[74px] leading-[0.94] tracking-[-0.03em]">
            {t('grove.headline')}
          </h2>

          <div className="mt-6 pb-1 pr-1">
            <div className="relative inline-block w-full sm:w-[320px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-[4px] translate-y-[4px] rounded-full border border-[#3c422e]"
                style={{
                  backgroundImage:
                    'repeating-conic-gradient(#3c422e 0% 25%, #fff4ec 0% 50%)',
                  backgroundSize: '4px 4px',
                }}
              />
              <a
                href="#about"
                style={{ fontFamily: 'var(--font-typewriter-mono)' }}
                className="relative z-10 w-full inline-flex items-center justify-center rounded-full border border-[#3c422e] bg-[#d1e030] text-[#3c422e] px-8 py-2.5 text-[13px] leading-none hover:translate-x-[2px] hover:translate-y-[2px] transition-transform"
              >
                {t('grove.cta')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
