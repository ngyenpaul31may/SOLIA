import { useEffect, useState, type FormEvent } from 'react';
import { Menu, Search, X } from 'lucide-react';
import {
  ALL_PRODUCTS,
  COOKING_VERBS,
  type CookingVerb,
  type Product,
} from '../data/grazaData';
import { GrazaWordmarkSvg } from './Illustrations';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: Product) => void;
  onSelectRecipe: (recipe: CookingVerb) => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Get Refills', href: '#promo' },
  { label: 'About', href: '#about' },
  { label: 'Glog', href: '#glog' },
];

export default function Navbar({
  cartCount,
  onOpenCart,
  onAddToCart,
  onSelectRecipe,
}: NavbarProps) {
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

  const query = searchQuery.trim().toLowerCase();
  const matchingProducts = query
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.subtitle.toLowerCase().includes(query) ||
          p.tag.toLowerCase().includes(query) ||
          p.tagline.toLowerCase().includes(query)
      )
    : ALL_PRODUCTS.slice(0, 3);

  const matchingRecipes = query
    ? COOKING_VERBS.filter(
        (r) =>
          r.verb.toLowerCase().includes(query) ||
          r.recipeTitle.toLowerCase().includes(query) ||
          r.recommendedOil.toLowerCase().includes(query)
      )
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
        <div className="h-[72px] px-[20px] md:px-[36px] flex items-center justify-between gap-6">
          {/* Left: Signature Organic GRAZA Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity"
            aria-label="GRAZA Home"
          >
            <GrazaWordmarkSvg className="h-[28px] md:h-[36px] w-auto" />
          </a>

          {/* Right Cluster: Nav Links + Search, Account, Cart [N] Pills */}
          <div className="flex items-center gap-6 md:gap-8">
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-7"
              style={{ fontFamily: 'var(--font-typewriter-mono)' }}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[14px] lg:text-[15px] leading-none tracking-[-0.01em] hover:underline underline-offset-4 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setAccountOpen(false);
                  setMobileMenuOpen(false);
                }}
                aria-label="Toggle search"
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
                aria-label="Account"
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
                aria-label={`Open cart with ${cartCount} items`}
                style={{ fontFamily: 'var(--font-typewriter-mono)' }}
                className="h-10 rounded-full border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] px-5 text-[14px] leading-none tracking-[-0.01em] flex items-center justify-center hover:bg-[#d1e030] transition-colors cursor-pointer whitespace-nowrap"
              >
                Cart [{cartCount}]
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                  setAccountOpen(false);
                }}
                aria-label="Toggle menu"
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
                <label htmlFor="graza-search" className="sr-only">
                  Search Graza oils and recipes
                </label>
                <input
                  id="graza-search"
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Drizzle, Sizzle, chips, focaccia, sear..."
                  className="w-full rounded-[10px] border border-[#3c422e] bg-[#fff4ec] px-4 py-3 text-[16px] text-[#3c422e] placeholder:text-[#3c422e]/55"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="rounded-[10px] border border-[#3c422e] px-4 py-3 text-[14px] hover:bg-[#f6e6d9] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="graza-badge mb-3">
                    Products ({matchingProducts.length})
                  </p>
                  {matchingProducts.length === 0 ? (
                    <p className="text-[14px] text-[#3c422e]/75">
                      No bottles matched &ldquo;{searchQuery}&rdquo;.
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
                              alt={product.name}
                              className="w-12 h-12 rounded-[10px] object-cover shrink-0 bg-[#f6e6d9]"
                            />
                            <div className="min-w-0">
                              <p className="text-[16px] font-medium truncate">
                                {product.name} — ${product.price}
                              </p>
                              <p className="text-[13px] text-[#3c422e]/75 truncate">
                                {product.subtitle}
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
                            + Add
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="graza-badge mb-3">
                    Glog Recipes ({matchingRecipes.length})
                  </p>
                  {matchingRecipes.length === 0 ? (
                    <p className="text-[14px] text-[#3c422e]/75">
                      No recipes matched &ldquo;{searchQuery}&rdquo;.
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
                                {recipe.verb}: {recipe.recipeTitle}
                              </p>
                              <p className="text-[13px] text-[#3c422e]/75">
                                {recipe.prepTime} · Best with {recipe.recommendedOil}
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
                            Open →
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
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[20px] leading-snug border-b border-[#3c422e]/20 pb-3"
              >
                {link.label}
              </a>
            ))}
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
          aria-label="Graza Account"
        >
          <div
            className="w-full max-w-md rounded-[20px] border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="graza-badge mb-2">✦ GRAZA CLUB ✦</p>
                <h2 className="font-editorial-display text-[46px] leading-[0.95]">
                  {accountSignedIn ? 'Welcome back.' : 'Your Pantry.'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account modal"
                className="w-9 h-9 rounded-full border border-[#3c422e] flex items-center justify-center hover:bg-[#f6e6d9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {accountSignedIn ? (
              <div className="space-y-4">
                <p className="text-[16px] leading-relaxed">
                  Signed in as <span className="font-bold">{accountSignedIn}</span>. Manage your
                  squeeze refills and fresh harvest drops anytime.
                </p>
                <button
                  type="button"
                  onClick={() => setAccountSignedIn(null)}
                  className="w-full rounded-[10px] border border-[#3c422e] bg-[#f6e6d9] py-3 text-[15px] font-medium hover:bg-[#d1e030] transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <form onSubmit={handleAccountSubmit} className="space-y-4">
                <p className="text-[15px] leading-relaxed">
                  Sign in with your email to track refills, manage subscriptions, and save recipes.
                </p>
                <div>
                  <label htmlFor="account-email" className="block text-[13px] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="account-email"
                    type="email"
                    required
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                    placeholder="you@kitchen.com"
                    className="w-full rounded-[10px] border border-[#3c422e] bg-[#fff4ec] px-4 py-3 text-[16px] text-[#3c422e] placeholder:text-[#3c422e]/50"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-[10px] border border-[#3c422e] bg-[#d1e030] py-3.5 text-[15px] font-bold uppercase tracking-[0.08em] hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
