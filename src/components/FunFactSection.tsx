import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
      className="w-full bg-[#f6e6d9] text-[#3c422e] px-[24px] md:px-[48px] py-[64px] md:py-[88px]"
    >
      <div
        data-reveal=""
        className="max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-16"
      >
        {/* Left: Fun Fact Lounger Illustration */}
        <div className="flex justify-center md:justify-end">
          <FunFactLoungerIllustration className="w-64 sm:w-72 md:w-80 h-auto text-[#3c422e]" />
        </div>

        {/* Right: Typewriter Fact Copy & Split Arrow Pill */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <p
            className="text-[18px] md:text-[21px] leading-[1.5] max-w-[440px] min-h-[88px] text-[#3c422e]"
            aria-live="polite"
          >
            &ldquo;{t(`funFact.${factIndex}`)}&rdquo;
          </p>

          <div className="mt-6 flex items-center gap-4">
            <div className="inline-flex items-center rounded-[10px] border border-[#3c422e] bg-[#fff4ec] divide-x divide-[#3c422e] overflow-hidden">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t('funFact.prev')}
                className="px-4 py-2.5 text-[#3c422e] hover:bg-[#d1e030] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t('funFact.next')}
                className="px-4 py-2.5 text-[#3c422e] hover:bg-[#d1e030] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <span className="text-[13px] text-[#3c422e]/75">
              {factIndex + 1} / {FUN_FACTS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
