import { useI18n } from '../i18n/i18n';

export default function HeroSection() {
  const { t } = useI18n();

  return (
    <section id="top" className="w-full">
      {/* Full-Bleed Cooking Video Hero Plate — occupies exactly 1 full viewport (100svh) */}
      <div className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#3c422e]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="./videos/hero-cooking.mp4"
          poster="./images/hero-wok.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label={t('hero.videoAria')}
        />

        {/* Subtle Olive Ink Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(60,66,46,0.66) 0%, rgba(60,66,46,0.16) 54%, rgba(60,66,46,0.48) 100%)',
          }}
        />

        {/* Bottom-Left Editorial Copy & CTA */}
        <div className="relative z-10 h-full flex flex-col justify-end px-[24px] md:px-[48px] pb-[40px] md:pb-[56px] pt-[96px]">
          <div className="max-w-[660px]">
            <h1 className="font-editorial-display text-[#fff4ec] text-[52px] sm:text-[66px] md:text-[78px] leading-[0.95] tracking-[-0.03em]">
              {t('hero.headline')}
            </h1>

            <div className="mt-7">
              <a
                href="#shop"
                className="inline-flex items-center justify-center w-full sm:w-[340px] rounded-full border border-[#3c422e] bg-[#d1e030] text-[#3c422e] px-10 py-3 text-[13px] font-bold uppercase tracking-[0.12em] hover:bg-[#fff4ec] transition-colors"
                style={{ fontFamily: 'var(--font-typewriter-mono)' }}
              >
                {t('hero.cta')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Harvest Ticker Strip */}
      <div className="shrink-0 w-full bg-[#fff4ec] border-y border-[#3c422e] px-[24px] md:px-[48px] py-3.5">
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
    </section>
  );
}
