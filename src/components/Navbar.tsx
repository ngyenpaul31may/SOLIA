import { useEffect, useState, type FormEvent } from 'react';
import { Menu, Search, X } from 'lucide-react';
import {
  ALL_PRODUCTS,
  COOKING_VERBS,
  type CookingVerb,
  type Product,
} from '../data/grazaData';
import { useI18n } from '../i18n/i18n';
import { SoliaWordmarkSvg } from './Illustrations';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product) => void;
  onSelectRecipe: (recipe: CookingVerb) => void;
}

const NAV_LINKS = [
  { key: 'nav.shop', href: '#shop' },
  { key: 'nav.refills', href: '#promo' },
  { key: 'nav.about', href: '#about' },
  { key: 'nav.glog', href: '#glog' },
];

export default function Navbar({
  cartCount,
  onOpenCart,
  onAddToCart,
  onSelectRecipe,
}: NavbarProps) {
  const { lang, toggleLang, t } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState('');
  const [accountSignedIn, setAccountSignedIn] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY >= 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setAccountOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getProductName = (product: Product) =>
    product.id === 'chips' ? t('shop.chips.name') : product.name;

  const getProductSubtitle = (product: Product) => t(`shop.${product.id}.subtitle`);

  const query = searchQuery.trim().toLowerCase();
  const matchingProducts = query
    ? ALL_PRODUCTS.filter((p) => {
        const name = getProductName(p).toLowerCase();
        const subtitle = getProductSubtitle(p).toLowerCase();
        const tag = t(`shop.${p.id}.tag`).toLowerCase();
        const tagline = t(`shop.${p.id}.tagline`).toLowerCase();
        return (
          name.includes(query) ||
          subtitle.includes(query) ||
          tag.includes(query) ||
          tagline.includes(query) ||
          p.name.toLowerCase().includes(query)
        );
      })
    : ALL_PRODUCTS.slice(0, 3);

  const matchingRecipes = query
    ? COOKING_VERBS.filter((r) => {
        const verb = t(`ways.verb.${r.id}`).toLowerCase();
        const title = t(`ways.title.${r.id}`).toLowerCase();
        return (
          verb.includes(query) ||
          title.includes(query) ||
          r.verb.toLowerCase().includes(query) ||
          r.recipeTitle.toLowerCase().includes(query) ||
          r.recommendedOil.toLowerCase().includes(query)
        );
      })
    : COOKING_VERBS.slice(0, 3);

  const solidHeader = isScrolled || searchOpen || mobileMenuOpen;

  const handleAccountSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = accountEmail.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    setAccountSignedIn(cleaned);
    setAccountEmail('');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          solidHeader
            ? 'bg-[#fff4ec] border-b border-[#3c422e] text-[#3c422e]'
            : 'bg-transparent text-[#fff4ec]'
        }`}
      >
        <div className="h-[72px] px-[20px] md:px-[36px] flex items-center justify-between gap-4 md:gap-6">
          {/* Left: Signature Organic SOLIA Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity"
            aria-label={t('nav.homeAria')}
          >
            <SoliaWordmarkSvg className="h-[28px] md:h-[36px] w-auto" />
          </a>

          {/* Right Cluster: Nav Links + EN|VI, Search, Account, Cart [N] Pills */}
          <div className="flex items-center gap-5 md:gap-7">
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-7"
              style={{ fontFamily: 'var(--font-typewriter-mono)' }}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-[14px] lg:text-[15px] leading-none tracking-[-0.01em] hover:underline underline-offset-4 transition-opacity whitespace-nowrap"
                >
                  {t(link.key)}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t('nav.langSwitchAria')}
                style={{ fontFamily: 'var(--font-typewriter-mono)' }}
                className="hidden sm:inline-flex items-center gap-1 h-10 px-3 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] text-[12px] uppercase tracking-[0.06em] hover:bg-[#d1e030] transition-colors cursor-pointer"
              >
                <span className={lang === 'en' ? 'font-bold underline underline-offset-2' : 'opacity-60'}>
                  EN
                </span>
                <span aria-hidden="true" className="opacity-45">
                  |
                </span>
                <span className={lang === 'vi' ? 'font-bold underline underline-offset-2' : 'opacity-60'}>
                  VI
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setAccountOpen(false);
                  setMobileMenuOpen(false);
                }}
                aria-label={t('nav.searchAria')}
                aria-expanded={searchOpen}
                className="w-10 h-10 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] flex items-center justify-center hover:bg-[#d1e030] transition-colors cursor-pointer"
              >
                {searchOpen ? (
                  <X className="w-[17px] h-[17px]" strokeWidth={1.6} />
                ) : (
                  <Search className="w-[17px] h-[17px]" strokeWidth={1.6} />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccountOpen((prev) => !prev);
                  setSearchOpen(false);
                  setMobileMenuOpen(false);
                }}
                aria-label={t('nav.accountAria')}
                aria-expanded={accountOpen}
                className="w-10 h-10 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] flex items-center justify-center overflow-hidden hover:bg-[#d1e030] transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="w-full h-full"
                >
                  <circle cx="20" cy="15.5" r="5.6" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M8.5 34.5C10.5 27.2 14.8 24 20 24C25.2 24 29.5 27.2 31.5 34.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={t('nav.openCartAria', { count: cartCount })}
                style={{ fontFamily: 'var(--font-typewriter-mono)' }}
                className="h-10 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-5 text-[14px] leading-none tracking-[-0.01em] flex items-center justify-center hover:bg-[#d1e030] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('nav.cart', { count: cartCount })}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                  setAccountOpen(false);
                }}
                aria-label={t('nav.menuAria')}
                aria-expanded={mobileMenuOpen}
                className="md:hidden w-10 h-10 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] flex items-center justify-center cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Inline Slide-Down Search Panel */}
        {searchOpen && (
          <div className="bg-[#fff4ec] text-[#3c422e] border-t border-[#3c422e] px-[20px] md:px-[36px] py-6">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-3">
                <label htmlFor="solia-search" className="sr-only">
                  {t('nav.searchLabel')}
                </label>
                <input
                  id="solia-search"
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('nav.searchPlaceholder')}
                  className="w-full rounded-[10px] border border-[#3c422e] bg-[#fff4ec] px-4 py-3 text-[16px] text-[#3c422e] placeholder:text-[#3c422e]/55"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="rounded-[10px] border border-[#3c422e] px-4 py-3 text-[14px] hover:bg-[#f6e6d9] cursor-pointer"
                  >
                    {t('nav.clear')}
                  </button>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="graza-badge mb-3">
                    {t('nav.products', { count: matchingProducts.length })}
                  </p>
                  {matchingProducts.length === 0 ? (
                    <p className="text-[14px] text-[#3c422e]/75">
                      {t('nav.noProducts', { query: searchQuery })}
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {matchingProducts.map((product) => (
                        <li
                          key={product.id}
                          className="flex items-center justify-between gap-3 border-b border-[#3c422e]/25 pb-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={product.image}
                              alt={getProductName(product)}
                              className="w-12 h-12 rounded-[10px] object-cover shrink-0 bg-[#f6e6d9]"
                            />
                            <div className="min-w-0">
                              <p className="text-[16px] font-medium truncate">
                                {getProductName(product)} — ${product.price}
                              </p>
                              <p className="text-[13px] text-[#3c422e]/75 truncate">
                                {getProductSubtitle(product)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onAddToCart(product);
                              setSearchOpen(false);
                            }}
                            className="shrink-0 rounded-full border border-[#3c422e] bg-[#d1e030] px-3.5 py-1.5 text-[12px] uppercase tracking-wider font-medium hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
                          >
                            {t('nav.add')}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="graza-badge mb-3">
                    {t('nav.recipes', { count: matchingRecipes.length })}
                  </p>
                  {matchingRecipes.length === 0 ? (
                    <p className="text-[14px] text-[#3c422e]/75">
                      {t('nav.noRecipes', { query: searchQuery })}
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {matchingRecipes.map((recipe) => (
                        <li
                          key={recipe.id}
                          className="flex items-center justify-between gap-3 border-b border-[#3c422e]/25 pb-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={recipe.image}
                              alt={recipe.imageAlt}
                              className="w-12 h-12 rounded-[10px] object-cover shrink-0 bg-[#f6e6d9]"
                            />
                            <div className="min-w-0">
                              <p className="text-[15px] font-medium truncate">
                                {t(`ways.verb.${recipe.id}`)}: {t(`ways.title.${recipe.id}`)}
                              </p>
                              <p className="text-[13px] text-[#3c422e]/75">
                                {recipe.prepTime} ·{' '}
                                {t('nav.bestWithShort', { oil: recipe.recommendedOil })}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectRecipe(recipe);
                              setSearchOpen(false);
                            }}
                            className="shrink-0 text-[13px] underline underline-offset-4 hover:opacity-75 cursor-pointer"
                          >
                            {t('nav.open')}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#fff4ec] text-[#3c422e] border-t border-[#3c422e] px-[20px] py-5 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[20px] leading-snug border-b border-[#3c422e]/20 pb-3"
              >
                {t(link.key)}
              </a>
            ))}
            <div className="pt-1 flex items-center justify-between">
              <span className="graza-badge text-[12px]">{t('nav.langSwitchAria')}</span>
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t('nav.langSwitchAria')}
                style={{ fontFamily: 'var(--font-typewriter-mono)' }}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] text-[12px] uppercase tracking-[0.06em] hover:bg-[#d1e030] transition-colors cursor-pointer"
              >
                <span className={lang === 'en' ? 'font-bold underline underline-offset-2' : 'opacity-60'}>
                  EN
                </span>
                <span aria-hidden="true" className="opacity-45">
                  |
                </span>
                <span className={lang === 'vi' ? 'font-bold underline underline-offset-2' : 'opacity-60'}>
                  VI
                </span>
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Account Sign-In Modal */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3c422e]/45 flex items-center justify-center p-5"
          onClick={() => setAccountOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('account.dialogAria')}
        >
          <div
            className="w-full max-w-md rounded-[20px] border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="graza-badge mb-2">{t('account.badge')}</p>
                <h2 className="font-editorial-display text-[46px] leading-[0.95]">
                  {accountSignedIn ? t('account.welcomeBack') : t('account.yourPantry')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label={t('account.close')}
                className="w-9 h-9 rounded-full border border-[#3c422e] flex items-center justify-center hover:bg-[#f6e6d9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {accountSignedIn ? (
              <div className="space-y-4">
                <p className="text-[16px] leading-relaxed">
                  {t('account.signedInAs', { email: accountSignedIn })}
                </p>
                <button
                  type="button"
                  onClick={() => setAccountSignedIn(null)}
                  className="w-full rounded-[10px] border border-[#3c422e] bg-[#f6e6d9] py-3 text-[15px] font-medium hover:bg-[#d1e030] transition-colors cursor-pointer"
                >
                  {t('account.signOut')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleAccountSubmit} className="space-y-4">
                <p className="text-[15px] leading-relaxed">{t('account.signInPrompt')}</p>
                <div>
                  <label htmlFor="account-email" className="block text-[13px] mb-1.5">
                    {t('account.emailLabel')}
                  </label>
                  <input
                    id="account-email"
                    type="email"
                    required
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                    placeholder={t('account.emailPlaceholder')}
                    className="w-full rounded-[10px] border border-[#3c422e] bg-[#fff4ec] px-4 py-3 text-[16px] text-[#3c422e] placeholder:text-[#3c422e]/50"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-[10px] border border-[#3c422e] bg-[#d1e030] py-3.5 text-[15px] font-bold uppercase tracking-[0.08em] hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
                >
                  {t('account.continue')}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
