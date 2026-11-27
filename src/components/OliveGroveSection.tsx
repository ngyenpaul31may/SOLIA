import { useI18n } from '../i18n/i18n';

export default function OliveGroveSection() {
  const { t } = useI18n();

  return (
    <section
      id="story"
      aria-label={t('grove.sectionAria')}
      className="relative w-full scroll-mt-[72px] min-h-[540px] md:min-h-[640px] overflow-hidden bg-[#3c422e] border-t border-[#3c422e]"
    >
      {/* Full-Bleed Edge-to-Edge Photograph (Zero Radius) */}
      <img
        src="./images/olive-grove.jpg"
        alt="Sunlit Iberian olive grove with rows of mature Picual olive trees"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle Olive Ink Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(60,66,46,0.68) 0%, rgba(60,66,46,0.28) 55%, rgba(60,66,46,0.12) 100%)',
        }}
      />

      {/* Foreground Layout */}
      <div className="relative z-10 min-h-[540px] md:min-h-[640px] px-[24px] md:px-[48px] py-[40px] md:py-[56px] flex flex-col justify-between gap-10">
        {/* Top-Right Floating Harvest Card */}
        <div
          data-reveal=""
          className="self-end w-[220px] sm:w-[236px] rounded-[20px] border border-[#3c422e] bg-[#fff4ec]/95 text-[#3c422e] p-3.5"
        >
          <p className="graza-badge text-[10px] tracking-[0.12em] mb-2.5">{t('grove.badge')}</p>
          <div className="overflow-hidden rounded-[12px] bg-[#f6e6d9]">
            <img
              src="./images/harvest-hands.jpg"
              alt="Freshly harvested green Picual olives cradled in hands"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-[14px] font-medium leading-snug text-[#3c422e]">
            {t('grove.origin')}
          </p>
          <p className="mt-0.5 text-[12px] leading-snug text-[#3c422e]/80">{t('grove.season')}</p>
        </div>

        {/* Bottom-Left Editorial Headline & CTA */}
        <div data-reveal="" className="max-w-[640px]">
          <h2 className="font-editorial-display text-[#fff4ec] text-[50px] sm:text-[64px] md:text-[78px] leading-[0.95] tracking-[-0.03em]">
            {t('grove.headline')}
          </h2>
          <div className="mt-7">
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-[10px] border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-8 py-3.5 text-[15px] font-medium hover:bg-[#d1e030] transition-colors"
            >
              {t('grove.cta')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
