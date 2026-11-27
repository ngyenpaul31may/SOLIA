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
    </section>
  );
}
