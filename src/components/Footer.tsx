import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { FOOTER_LINKS } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';

const HEADING_I18N: Record<string, string> = {
  Shop: 'footer.col.shop',
  'About Us': 'footer.col.about',
  Social: 'footer.col.social',
};

const LINK_I18N: Record<string, string> = {
  'SOLIA Potato Chips': 'footer.link.chips',
  'Refill Cans': 'footer.link.refills',
  'Our Story': 'footer.link.ourStory',
  'Harvest & Origin': 'footer.link.harvestOrigin',
  'Journal (Recipes)': 'footer.link.recipes',
  'Store Locator': 'footer.link.storeLocator',
  Wholesale: 'footer.link.wholesale',
  FAQ: 'footer.link.faq',
};

export default function Footer() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer
      id="footer"
      className="w-full bg-[#fff4ec] text-[#3c422e]"
      style={{ fontFamily: 'var(--font-typewriter-mono)' }}
    >
      {/* Inset Top Dashed Hairline Divider */}
      <div className="mx-[24px] md:mx-[56px] border-t border-dashed border-[#3c422e]/65" />

      <div
        data-reveal=""
        className="px-[24px] md:px-[56px] pt-[32px] pb-[48px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0"
      >
        {/* Left Editorial Newsletter Column */}
        <div className="lg:col-span-6 lg:pr-12 flex flex-col justify-between gap-14">
          <p className="text-[14px] md:text-[15px] leading-[1.6] max-w-[330px] text-[#3c422e]">
            {t('footer.blurb')}
          </p>

          <div className="max-w-[400px]">
            {status === 'subscribed' ? (
              <div
                role="status"
                className="rounded-[10px] border border-[#3c422e] bg-[#f6e6d9] px-5 py-3.5 text-[13px] text-[#3c422e]"
              >
                {t('footer.subscribed')}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  {t('footer.emailLabel')}
                </label>
                <div className="flex items-center rounded-[10px] border border-[#3c422e] bg-[#fff4ec] pl-4 pr-2 py-1.5 gap-2">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={t('footer.emailPlaceholder')}
                    aria-invalid={status === 'error'}
                    className="flex-1 min-w-0 bg-transparent py-1.5 text-[13px] text-[#3c422e] placeholder:text-[#3c422e]/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#3c422e] hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    <span>{t('footer.submit')}</span>
                    <span className="w-7 h-7 rounded-full border border-[#3c422e] bg-[#9eef80] inline-flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 text-[#3c422e]" />
                    </span>
                  </button>
                </div>
                {status === 'error' && (
                  <p role="alert" className="mt-2 text-[12px] text-[#3c422e]">
                    {t('footer.invalidEmail')}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Right 3 Link Columns Separated by Vertical Dashed Hairline */}
        <div className="lg:col-span-6 lg:border-l lg:border-dashed lg:border-[#3c422e]/65 lg:pl-12 grid grid-cols-2 sm:grid-cols-3 gap-8">
          {FOOTER_LINKS.map((column) => (
            <div key={column.heading}>
              <h2 className="text-[13px] md:text-[14px] font-bold tracking-[0.02em] mb-4 text-[#3c422e]">
                {HEADING_I18N[column.heading] ? t(HEADING_I18N[column.heading]) : column.heading}
              </h2>
              <ul className="space-y-2.5">
                {column.links.map((link) => {
                  const isExternal = link.href.startsWith('http');
                  const label = LINK_I18N[link.label] ? t(LINK_I18N[link.label]) : link.label;
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="text-[13px] leading-snug text-[#3c422e] hover:underline underline-offset-4"
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal Hairline Bar */}
      <div className="mx-[24px] md:mx-[56px] border-t border-dashed border-[#3c422e]/50 py-5 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#3c422e]/85">
        <div className="flex flex-wrap items-center gap-4">
          <a href="#footer" className="hover:underline underline-offset-4">
            {t('footer.privacy')}
          </a>
          <span aria-hidden="true">•</span>
          <a href="#footer" className="hover:underline underline-offset-4">
            {t('footer.terms')}
          </a>
        </div>
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
