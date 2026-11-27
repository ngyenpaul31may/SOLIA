import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/i18n';
import {
  HappyOlivesIllustration,
  HarvesterIllustration,
  OliveDropSvg,
  OliveTapIllustration,
} from './Illustrations';

export default function FreshDropStory() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const [dropProgress, setDropProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const totalTravel = rect.height + viewportH * 0.4;
      const passed = viewportH * 0.7 - rect.top;
      const ratio = Math.min(1, Math.max(0, passed / Math.max(1, totalTravel)));
      setDropProgress(ratio);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const dropOffsetPx = Math.round(dropProgress * 260);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full scroll-mt-[72px] bg-[#fff4ec] text-[#3c422e] px-[24px] md:px-[48px] py-[72px] md:py-[100px] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Top Center: Dripping Olive Tap */}
        <div data-reveal="" className="flex justify-center mb-6 md:mb-10">
          <OliveTapIllustration className="w-36 md:w-44 h-auto text-[#3c422e]" />
        </div>

        {/* Asymmetric Giant Headline + Center Scroll-Linked Drop Track */}
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_96px_1fr] items-start gap-6 md:gap-4">
          {/* Left Headline */}
          <div data-reveal="" className="md:text-right md:pr-4">
            <h2 className="font-editorial-display text-[54px] sm:text-[68px] lg:text-[90px] leading-[0.92] tracking-[-0.03em] text-[#3c422e]">
              {t('story.headlineLeft')}
            </h2>
          </div>

          {/* Center Vertical Scroll Track */}
          <div
            aria-hidden="true"
            className="hidden md:flex justify-center relative min-h-[340px] lg:min-h-[380px]"
          >
            <div className="w-px h-full border-l border-dashed border-[#3c422e]/35" />
            <div
              className="absolute top-2 left-1/2 will-change-transform transition-transform duration-75"
              style={{
                transform: `translate(-50%, ${dropOffsetPx}px)`,
              }}
            >
              <OliveDropSvg className="w-10 h-auto text-[#3c422e]" />
            </div>
          </div>

          {/* Right Offset Headline */}
          <div data-reveal="" className="md:pt-[84px] lg:pt-[110px] md:pl-4">
            <p className="font-editorial-display text-[54px] sm:text-[68px] lg:text-[90px] leading-[0.92] tracking-[-0.03em] text-[#3c422e]">
              {t('story.headlineRight')}
            </p>
          </div>
        </div>

        {/* Mobile Static Olive Drop Divider */}
        <div className="flex md:hidden justify-center my-8">
          <OliveDropSvg className="w-9 h-auto text-[#3c422e]" />
        </div>

        {/* Two Staggered Editorial Story Blocks */}
        <div className="mt-10 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 items-start">
          {/* Left Block: Fresh is Best */}
          <div
            data-reveal=""
            className="max-w-[380px] mx-auto md:mx-0 md:ml-auto md:mr-10 text-center md:text-left"
          >
            <div className="flex justify-center md:justify-start mb-5">
              <HarvesterIllustration className="w-40 md:w-44 h-auto text-[#3c422e]" />
            </div>
            <h3 className="graza-badge text-[13px] tracking-[0.12em] font-medium mb-3">
              {t('story.freshHeading')}
            </h3>
            <p className="text-[16px] md:text-[18px] leading-[1.5] text-[#3c422e]">
              {t('story.freshBody')}
            </p>
          </div>

          {/* Right Block: Offset Lower */}
          <div
            data-reveal=""
            className="max-w-[380px] mx-auto md:mx-0 md:ml-10 md:mt-24 text-center md:text-left"
          >
            <div className="flex justify-center md:justify-start mb-5">
              <HappyOlivesIllustration className="w-40 md:w-44 h-auto text-[#3c422e]" />
            </div>
            <h3 className="graza-badge text-[13px] tracking-[0.12em] font-medium mb-3">
              {t('story.happyHeading')}
            </h3>
            <p className="text-[16px] md:text-[18px] leading-[1.5] text-[#3c422e]">
              {t('story.happyBody')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
