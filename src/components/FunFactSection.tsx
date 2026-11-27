import { useState } from 'react';
import { FUN_FACTS } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';
import { FunFactLoungerIllustration } from './Illustrations';

export default function FunFactSection() {
  const { t } = useI18n();
  const [factIndex, setFactIndex] = useState(0);

  const handlePrev = () => {
    setFactIndex((prev) => (prev - 1 + FUN_FACTS.length) % FUN_FACTS.length);
  };

  const handleNext = () => {
    setFactIndex((prev) => (prev + 1) % FUN_FACTS.length);
  };

  return (
    <section
      aria-label={t('funFact.sectionAria')}
      className="w-full bg-[#f6e6d9] text-[#3c422e] py-[56px] md:py-[76px] overflow-x-clip"
    >
      <div
        data-reveal=""
        className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-8"
      >
        {/* Left: Full-Bleed-Left Sweeping Olive Branch & Fun Fact Lounger */}
        <div className="flex justify-start pr-4 md:pr-0">
          <FunFactLoungerIllustration className="w-[340px] sm:w-[440px] md:w-full md:max-w-[620px] h-auto text-[#3c422e]" />
        </div>

        {/* Right: Centered Typewriter Fact Copy & Wide Split Arrow Pill */}
        <div
          className="flex flex-col items-center justify-center text-center px-[24px] md:px-[48px]"
          style={{ fontFamily: 'var(--font-typewriter-mono)' }}
        >
          <p
            className="text-[14px] md:text-[15px] leading-[1.7] max-w-[360px] min-h-[76px] flex items-center justify-center text-[#3c422e]"
            aria-live="polite"
          >
            {t(`funFact.${factIndex}`)}
          </p>

          <div className="mt-6 w-full max-w-[300px] grid grid-cols-2 rounded-[10px] border border-[#3c422e] bg-[#fff4ec]/55 divide-x divide-[#3c422e] overflow-hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t('funFact.prev')}
              className="h-[36px] flex items-center justify-center text-[#3c422e] hover:bg-[#d1e030] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 12" fill="none" className="w-4 h-auto" aria-hidden="true">
                <path
                  d="M22 6H4M4 6L10 2.5L8.2 6L10 9.5L4 6Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  fill="currentColor"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t('funFact.next')}
              className="h-[36px] flex items-center justify-center text-[#3c422e] hover:bg-[#d1e030] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 12" fill="none" className="w-4 h-auto" aria-hidden="true">
                <path
                  d="M2 6H20M20 6L14 2.5L15.8 6L14 9.5L20 6Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  fill="currentColor"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
