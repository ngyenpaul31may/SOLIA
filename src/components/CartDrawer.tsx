import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { CATALOG_BY_ID, type Product, type ProductId } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';
import {
  FREE_SHIPPING_THRESHOLD,
  getCartTotals,
  type CartItem,
} from '../utils/cart';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onAddItem: (product: Product) => void;
  onUpdateQuantity: (productId: ProductId, quantity: number) => void;
  onRemoveItem: (productId: ProductId) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onAddItem,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const { t } = useI18n();
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!open) {
      setCheckedOut(false);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totals = getCartTotals(items);
  const trioProduct = CATALOG_BY_ID.trio;

  const getProductName = (product: Product) =>
    product.id === 'chips' ? t('shop.chips.name') : product.name;

  const handleCheckout = () => {
    setCheckedOut(true);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3c422e]/45 flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t('cart.dialogAria')}
    >
      <aside
        className="w-full max-w-[440px] h-full bg-[#fff4ec] text-[#3c422e] border-l border-[#3c422e] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#3c422e] flex items-center justify-between">
          <div>
            <p className="graza-badge text-[11px] mb-1">{t('cart.bagLabel')}</p>
            <h2 className="font-editorial-display text-[46px] leading-none">
              {t('cart.title', { count: totals.itemCount })}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('cart.close')}
            className="w-9 h-9 rounded-full border border-[#3c422e] flex items-center justify-center hover:bg-[#f6e6d9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Bar ($50 Threshold) */}
        <div className="px-6 py-4 bg-[#f6e6d9] border-b border-[#3c422e]">
          <p className="text-[13px] mb-2">
            {totals.qualifiesForFreeShipping
              ? t('cart.freeShippingUnlocked')
              : t('cart.freeShippingRemaining', {
                  amount: totals.remainingForFreeShipping,
                  threshold: FREE_SHIPPING_THRESHOLD,
                })}
          </p>
          <div className="w-full h-2.5 rounded-full border border-[#3c422e] bg-[#fff4ec] overflow-hidden">
            <div
              className="h-full bg-[#d1e030] transition-all duration-300"
              style={{ width: `${totals.freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkedOut ? (
            <div className="rounded-[20px] border border-[#3c422e] bg-[#f6e6d9] p-6 text-center space-y-3">
              <p className="graza-badge">{t('cart.orderConfirmedBadge')}</p>
              <h3 className="font-editorial-display text-[46px] leading-[0.95]">
                {t('cart.orderConfirmedTitle')}
              </h3>
              <p className="text-[15px] leading-relaxed">{t('cart.orderConfirmedBody')}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 rounded-[10px] border border-[#3c422e] bg-[#d1e030] px-6 py-2.5 text-[14px] font-bold uppercase tracking-[0.08em] hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
              >
                {t('cart.continueExploring')}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8">
              <p className="font-editorial-display text-[46px] leading-[0.95] mb-3">
                {t('cart.empty')}
              </p>
              <p className="text-[15px] text-[#3c422e]/80 max-w-[280px] mb-7">
                {t('cart.emptyBody')}
              </p>

              {/* Empty-Cart Quick-Add Suggestion for The Trio ($49) */}
              {trioProduct && (
                <div className="w-full rounded-[20px] border border-[#3c422e] bg-[#f6e6d9] p-4 flex items-center gap-4 text-left">
                  <img
                    src={trioProduct.image}
                    alt={trioProduct.name}
                    className="w-20 h-20 rounded-[14px] object-cover shrink-0 bg-[#fff4ec]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="graza-badge text-[10px]">{t('shop.trio.tag')}</p>
                    <p className="text-[16px] font-medium truncate mt-0.5">
                      {trioProduct.name} — ${trioProduct.price}
                    </p>
                    <button
                      type="button"
                      onClick={() => onAddItem(trioProduct)}
                      className="mt-2 rounded-full border border-[#3c422e] bg-[#d1e030] px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
                    >
                      {t('cart.quickAdd', { price: trioProduct.price })}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map(({ product, quantity }) => {
                const name = getProductName(product);
                return (
                  <li
                    key={product.id}
                    className="flex gap-4 pb-5 border-b border-[#3c422e]/25 last:border-b-0"
                  >
                    <img
                      src={product.image}
                      alt={name}
                      className="w-20 h-24 rounded-[20px] object-cover shrink-0 bg-[#f6e6d9]"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-[16px] font-medium leading-snug truncate">{name}</h3>
                          <p className="text-[13px] text-[#3c422e]/75 truncate">
                            {t(`shop.${product.id}.subtitle`)} · {product.volume}
                          </p>
                        </div>
                        <p className="text-[16px] font-medium shrink-0">
                          ${product.price * quantity}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-[10px] border border-[#3c422e] bg-[#fff4ec] divide-x divide-[#3c422e]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            aria-label={t('cart.decreaseQty', { name })}
                            className="px-2.5 py-1.5 hover:bg-[#f6e6d9] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 py-1 text-[14px]" aria-label={t('cart.quantity')}>
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            aria-label={t('cart.increaseQty', { name })}
                            className="px-2.5 py-1.5 hover:bg-[#f6e6d9] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`${t('cart.remove')} ${name}`}
                          className="inline-flex items-center gap-1 text-[12px] text-[#3c422e]/80 hover:text-[#3c422e] underline underline-offset-4 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t('cart.remove')}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && !checkedOut && (
          <div className="px-6 py-5 border-t border-[#3c422e] bg-[#fff4ec] space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[15px]">{t('cart.subtotal')}</span>
              <span className="text-[20px] font-medium">${totals.subtotal}</span>
            </div>
            <p className="text-[12px] text-[#3c422e]/75">{t('cart.shippingNote')}</p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-[10px] border border-[#3c422e] bg-[#d1e030] text-[#3c422e] py-4 text-[15px] font-bold uppercase tracking-[0.08em] hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors cursor-pointer"
            >
              {t('cart.checkout', { subtotal: totals.subtotal })}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
