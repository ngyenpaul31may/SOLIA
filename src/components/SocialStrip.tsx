import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_GALLERY } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';

export default function SocialStrip() {
  const { t } = useI18n();

  return (
    <section
      aria-label={t('social.sectionAria')}
      className="w-full bg-[#fff4ec] text-[#3c422e] py-[60px] md:py-[72px]"
    >
      {/* Header Row */}
      <div
        data-reveal=""
        className="px-[24px] md:px-[48px] mb-7 flex flex-wrap items-center justify-between gap-4"
      >
        <p className="text-[18px] md:text-[20px] leading-[1.25] text-[#3c422e]">
          {t('social.heading')}
        </p>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="graza-badge text-[13px] tracking-[0.1em] group-hover:underline underline-offset-4">
            {t('social.followUs')}
          </span>
          <span className="w-7 h-7 rounded-[10px] border border-[#3c422e] bg-[#d1e030] text-[#3c422e] inline-flex items-center justify-center group-hover:bg-[#3c422e] group-hover:text-[#fff4ec] transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </a>
      </div>

      {/* Horizontal Edge-to-Edge Scrollable Gallery Strip */}
      <div data-reveal="" className="px-[24px] md:px-[36px] overflow-x-auto">
        <div className="grid grid-flow-col auto-cols-[72%] sm:auto-cols-[40%] md:auto-cols-[28%] lg:auto-cols-[1fr] lg:grid-cols-6 gap-4">
          {SOCIAL_GALLERY.map((item, idx) => (
            <figure
              key={item.id}
              className="group relative overflow-hidden rounded-[20px] bg-[#f6e6d9]"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-0 bg-[#3c422e]/70 text-[#fff4ec] p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="graza-badge text-[#d1e030] text-[11px] mb-1.5">
                  {item.handle}
                </span>
                <p className="text-[13px] leading-[1.35]">{t(`social.caption.${idx}`)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
