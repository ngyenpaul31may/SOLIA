import type { Product, ProductId } from '../data/grazaData';

export const FREE_SHIPPING_THRESHOLD = 50;

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  remainingForFreeShipping: number;
  freeShippingProgress: number;
  qualifiesForFreeShipping: boolean;
}

export function addCartItem(items: CartItem[], product: Product, quantity = 1): CartItem[] {
  const safeQty = Math.floor(quantity);
  if (!Number.isFinite(safeQty) || safeQty <= 0) return items;
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + safeQty }
        : item
    );
  }
  return [...items, { product, quantity: safeQty }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: ProductId,
  quantity: number
): CartItem[] {
  const safeQty = Math.floor(quantity);
  if (!Number.isFinite(safeQty) || safeQty <= 0) {
    return removeCartItem(items, productId);
  }
  return items.map((item) =>
    item.product.id === productId ? { ...item, quantity: safeQty } : item
  );
}

export function removeCartItem(items: CartItem[], productId: ProductId): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function getCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, Math.floor(item.quantity)), 0);
  const rawSubtotal = items.reduce(
    (sum, item) => sum + item.product.price * Math.max(0, Math.floor(item.quantity)),
    0
  );
  const subtotal = Math.round(rawSubtotal * 100) / 100;
  const remainingForFreeShipping =
    Math.round(Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal) * 100) / 100;
  const freeShippingProgress = Math.max(
    0,
    Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  return {
    itemCount,
    subtotal,
    remainingForFreeShipping,
    freeShippingProgress,
    qualifiesForFreeShipping: subtotal >= FREE_SHIPPING_THRESHOLD,
  };
}
