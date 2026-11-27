import { SOCIAL_GALLERY } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';

const CARD_ASPECTS = [
  'aspect-[3/4]',
  'aspect-[4/5]',
  'aspect-square',
  'aspect-[4/5]',
  'aspect-[5/6]',
  'aspect-[3/4]',
];

export default function SocialStrip() {
  const { t } = useI18n();

  return (
    <section
      aria-label={t('social.sectionAria')}
      className="w-full bg-[#fff4ec] text-[#3c422e] pt-[48px] md:pt-[56px] pb-[44px] md:pb-[52px]"
      style={{ fontFamily: 'var(--font-typewriter-mono)' }}
    >
      {/* Header Row */}
      <div
        data-reveal=""
        className="px-[24px] md:px-[56px] flex flex-wrap items-center justify-between gap-4"
      >
        <p className="text-[14px] md:text-[15px] leading-[1.35] text-[#3c422e]">
          {t('social.heading')}
        </p>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="text-[12px] md:text-[13px] uppercase tracking-[0.08em] text-[#3c422e] border-b border-dashed border-[#3c422e] pb-0.5 group-hover:opacity-70 transition-opacity">
            {t('social.followUs')}
          </span>
          <span className="w-7 h-7 rounded-[7px] border border-[#3c422e] bg-[#9eef80] text-[#3c422e] inline-flex items-center justify-center group-hover:bg-[#d1e030] transition-colors">
            <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
              <path
                d="M3 11L11 3M11 3H5.5M11 3V8.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>

      {/* Dashed Hairline Divider Below Header */}
      <div className="mx-[24px] md:mx-[56px] mt-3.5 mb-7 border-t border-dashed border-[#3c422e]/65" />

      {/* Staggered-Height Edge-to-Edge Photo Strip */}
      <div data-reveal="" className="px-[20px] md:px-[36px] overflow-x-auto">
        <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[38%] md:auto-cols-[26%] lg:auto-cols-[1fr] lg:grid-cols-6 gap-4 md:gap-5 items-start">
          {SOCIAL_GALLERY.map((item, idx) => (
            <figure
              key={item.id}
              className="group relative overflow-hidden rounded-[16px] bg-[#f6e6d9]"
            >
              <img
                src={item.image}
                alt={item.alt}
                className={`${CARD_ASPECTS[idx % CARD_ASPECTS.length]} w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]`}
              />
              <figcaption className="absolute inset-0 bg-[#3c422e]/70 text-[#fff4ec] p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#d1e030] text-[11px] uppercase tracking-[0.08em] mb-1.5">
                  {item.handle}
                </span>
                <p className="text-[12px] leading-[1.4]">{t(`social.caption.${idx}`)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
