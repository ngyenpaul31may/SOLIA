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
  const stageRef = useRef<HTMLDivElement>(null);
  const [dropProgress, setDropProgress] = useState(0);
  const [stageProgress, setStageProgress] = useState(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStageProgress(1);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const totalTravel = rect.height + viewportH * 0.4;
        const passed = viewportH * 0.7 - rect.top;
        const ratio = Math.min(1, Math.max(0, passed / Math.max(1, totalTravel)));
        setDropProgress(ratio);
      }

      const stage = stageRef.current;
      if (stage) {
        const isDesktop = window.innerWidth >= 768;
        if (!isDesktop) {
          setStageProgress(1);
          return;
        }
        const rect = stage.getBoundingClientRect();
        const viewportH = window.innerHeight;
        // Runway starts as the stage approaches upper viewport and finishes before unsticking
        const runway = Math.max(1, rect.height - viewportH * 0.65);
        const travelled = viewportH * 0.35 - rect.top;
        const ratio = Math.min(1, Math.max(0, travelled / runway));
        setStageProgress(ratio);
      }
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

  // Phase 1 (0.00 -> 0.38): Happy Olives appears first on the right
  const olivesReveal = Math.min(1, Math.max(0, stageProgress / 0.38));
  // Phase 2 (0.44 -> 0.80): Harvester person appears second on the left, landing level with olives
  const harvesterReveal = Math.min(1, Math.max(0, (stageProgress - 0.44) / 0.36));

  const dropOffsetPx = Math.round(dropProgress * 220);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full scroll-mt-[72px] bg-[#fff4ec] text-[#3c422e] px-[24px] md:px-[48px] py-[72px] md:py-[110px] overflow-x-clip"
    >
      <div className="relative max-w-[1200px] mx-auto">
        {/* Top Center: Dripping Olive Tap */}
        <div data-reveal="" className="flex justify-center mb-10 md:mb-14">
          <OliveTapIllustration className="w-44 md:w-56 h-auto text-[#3c422e]" />
        </div>

        {/* Asymmetric Giant Headline + Center Scroll-Linked Drop */}
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_80px_1fr] items-start gap-6 md:gap-4">
          {/* Left Headline */}
          <div data-reveal="" className="md:text-right md:pr-2">
            <h2 className="font-editorial-display text-[54px] sm:text-[68px] lg:text-[90px] leading-[0.92] tracking-[-0.03em] text-[#3c422e]">
              {t('story.headlineLeft')}
            </h2>
          </div>

          <div aria-hidden="true" className="hidden md:flex justify-center relative min-h-[240px]">
            <div
              className="will-change-transform transition-transform duration-75"
              style={{
                transform: `translateY(${dropOffsetPx}px)`,
              }}
            >
              <OliveDropSvg className="w-6 h-auto text-[#3c422e]" />
            </div>
          </div>

          {/* Right Offset Headline */}
          <div data-reveal="" className="md:pt-[90px] lg:pt-[120px] md:pl-2">
            <p className="font-editorial-display text-[54px] sm:text-[68px] lg:text-[90px] leading-[0.92] tracking-[-0.03em] text-[#3c422e]">
              {t('story.headlineRight')}
            </p>
          </div>
        </div>

        {/* Mobile Static Olive Drop Divider */}
        <div className="flex md:hidden justify-center my-8">
          <OliveDropSvg className="w-6 h-auto text-[#3c422e]" />
        </div>

        {/* Staged Scroll Runway: Happy Olives enters first, Harvester second, then both stand level */}
        <div ref={stageRef} className="mt-14 md:mt-20 md:min-h-[145vh] relative">
          <div className="md:sticky md:top-[132px]">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_80px_1fr] gap-14 md:gap-6 items-start">
              {/* Left Block: Fresh is Best (appears SECOND, ends perfectly level with right block) */}
              <div
                className="order-2 md:order-1 max-w-[360px] mx-auto flex flex-col items-center will-change-transform transition-opacity duration-150"
                style={{
                  fontFamily: 'var(--font-typewriter-mono)',
                  opacity: harvesterReveal,
                  transform: `translateY(${Math.round((1 - harvesterReveal) * 56)}px)`,
                }}
              >
                <div className="h-[200px] md:h-[220px] flex items-end justify-center mb-8">
                  <HarvesterIllustration className="w-48 md:w-52 h-auto text-[#3c422e]" />
                </div>
                <h3 className="text-[13px] md:text-[14px] tracking-[0.12em] uppercase text-center font-normal mb-4 text-[#3c422e]">
                  {t('story.freshHeading')}
                </h3>
                <p className="text-[14px] md:text-[15px] leading-[1.65] text-left text-[#3c422e]">
                  {t('story.freshBody')}
                </p>
              </div>

              {/* Center Drop anchored between the two illustrations */}
              <div
                aria-hidden="true"
                className="hidden md:flex md:order-2 h-[220px] items-center justify-center"
                style={{
                  opacity: Math.min(1, olivesReveal * 1.2),
                }}
              >
                <OliveDropSvg className="w-5 h-auto text-[#3c422e]" />
              </div>

              {/* Right Block: Happy Olives, Happy Oil (appears FIRST) */}
              <div
                className="order-1 md:order-3 max-w-[360px] mx-auto flex flex-col items-center will-change-transform transition-opacity duration-150"
                style={{
                  fontFamily: 'var(--font-typewriter-mono)',
                  opacity: olivesReveal,
                  transform: `translateY(${Math.round((1 - olivesReveal) * 48)}px)`,
                }}
              >
                <div className="h-[200px] md:h-[220px] flex items-end justify-center mb-8">
                  <HappyOlivesIllustration className="w-48 md:w-52 h-auto text-[#3c422e]" />
                </div>
                <h3 className="text-[13px] md:text-[14px] tracking-[0.12em] uppercase text-center font-normal mb-4 text-[#3c422e]">
                  {t('story.happyHeading')}
                </h3>
                <p className="text-[14px] md:text-[15px] leading-[1.65] text-left text-[#3c422e]">
                  {t('story.happyBody')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
