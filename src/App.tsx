import { useEffect, useState } from 'react';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import FreshDropStory from './components/FreshDropStory';
import FunFactSection from './components/FunFactSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import OliveGroveSection from './components/OliveGroveSection';
import ProductShowcase from './components/ProductShowcase';
import PromoCarouselBand from './components/PromoCarouselBand';
import RecipeModal from './components/RecipeModal';
import SocialStrip from './components/SocialStrip';
import WaysToGrazaSection from './components/WaysToGrazaSection';
import type { CookingVerb, Product, ProductId } from './data/grazaData';
import {
  addCartItem,
  getCartTotals,
  removeCartItem,
  updateCartQuantity,
  type CartItem,
} from './utils/cart';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeRecipe, setActiveRecipe] = useState<CookingVerb | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    // Reveal elements already inside or above the viewport before enabling transitions
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.dataset.reveal = 'visible';
      }
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = 'visible';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    for (const el of targets) {
      if (el.dataset.reveal !== 'visible') {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  const { itemCount } = getCartTotals(cartItems);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => addCartItem(prev, product, 1));
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: ProductId, quantity: number) => {
    setCartItems((prev) => updateCartQuantity(prev, productId, quantity));
  };

  const handleRemoveItem = (productId: ProductId) => {
    setCartItems((prev) => removeCartItem(prev, productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#fff4ec] text-[#3c422e]">
      <Navbar
        cartCount={itemCount}
        onOpenCart={() => setCartOpen(true)}
        onAddToCart={handleAddToCart}
        onSelectRecipe={(recipe) => setActiveRecipe(recipe)}
      />

      <main>
        <HeroSection />
        <PromoCarouselBand onAddToCart={handleAddToCart} />
        <FreshDropStory />
        <ProductShowcase onAddToCart={handleAddToCart} />
        <FunFactSection />
        <WaysToGrazaSection onOpenRecipe={(recipe) => setActiveRecipe(recipe)} />
        <OliveGroveSection />
        <SocialStrip />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onAddItem={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <RecipeModal
        recipe={activeRecipe}
        onClose={() => setActiveRecipe(null)}
        onShopOil={handleAddToCart}
      />
    </div>
  );
}
