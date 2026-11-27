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
      className="w-full bg-[#fff4ec] text-[#3c422e] border-t border-dashed border-[#3c422e]/60"
    >
      <div
        data-reveal=""
        className="px-[24px] md:px-[48px] pt-[56px] pb-[48px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10"
      >
        {/* Left Editorial Newsletter Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          <p className="text-[16px] md:text-[18px] leading-[1.45] max-w-[340px] text-[#3c422e]">
            {t('footer.blurb')}
          </p>

          <div className="max-w-[420px]">
            {status === 'subscribed' ? (
              <div
                role="status"
                className="rounded-[10px] border border-[#3c422e] bg-[#f6e6d9] px-5 py-4 text-[15px] text-[#3c422e]"
              >
                {t('footer.subscribed')}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  {t('footer.emailLabel')}
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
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
                    className="flex-1 rounded-[10px] border border-[#3c422e] bg-[#fff4ec] px-4 py-3 text-[15px] text-[#3c422e] placeholder:text-[#3c422e]/55"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-[#3c422e] bg-[#fff4ec] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.1em] hover:bg-[#f6e6d9] transition-colors cursor-pointer"
                  >
                    <span>{t('footer.submit')}</span>
                    <span className="w-6 h-6 rounded-full border border-[#3c422e] bg-[#d1e030] inline-flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 text-[#3c422e]" />
                    </span>
                  </button>
                </div>
                {status === 'error' && (
                  <p role="alert" className="mt-2 text-[13px] text-[#3c422e]">
                    {t('footer.invalidEmail')}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Right 3 Link Columns */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          {FOOTER_LINKS.map((column) => (
            <div key={column.heading}>
              <h2 className="graza-badge text-[12px] tracking-[0.12em] mb-4">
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
                        className="text-[15px] leading-snug text-[#3c422e] hover:underline underline-offset-4"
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
      <div className="border-t border-[#3c422e] px-[24px] md:px-[48px] py-5 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#3c422e]/85">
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
