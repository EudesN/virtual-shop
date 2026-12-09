import { createContext, useContext, useMemo, useState } from 'react';
import usePersistentState from '../lib/usePersistentState';
import { useCatalog } from './CatalogContext';
import { coupons } from '../data/catalog';
import { quoteShipping } from '../lib/shipping';
import { FREE_SHIPPING_THRESHOLD, PIX_DISCOUNT } from '../lib/format';

const CartContext = createContext(null);

const lineKey = (productId, color, size) => `${productId}|${color || ''}|${size || ''}`;

export function CartProvider({ children }) {
  const { getProduct } = useCatalog();
  const [lines, setLines] = usePersistentState('cart:v1', []);
  const [couponCode, setCouponCode] = usePersistentState('cart:coupon', null);
  const [cep, setCep] = usePersistentState('cart:cep', '');
  const [shippingId, setShippingId] = usePersistentState('cart:shipping', 'economica');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Junta cada linha com os dados atuais do produto (preço/estoque sempre atualizados).
  const items = useMemo(
    () =>
      lines
        .map((l) => {
          const product = getProduct(l.productId);
          if (!product) return null;
          const stock = product.sizes.find((s) => s.size === l.size)?.stock ?? 0;
          return { ...l, product, stock, unitPrice: product.price, total: product.price * l.qty };
        })
        .filter(Boolean),
    [lines, getProduct],
  );

  const stockOf = (productId, size) => getProduct(productId)?.sizes.find((s) => s.size === size)?.stock ?? 0;

  /** Retorna a quantidade efetivamente adicionada (limitada ao estoque). */
  const addItem = ({ productId, color, size, qty = 1 }) => {
    const key = lineKey(productId, color, size);
    const stock = stockOf(productId, size);
    const current = lines.find((l) => l.key === key)?.qty || 0;
    const allowed = Math.max(0, Math.min(qty, stock - current));
    if (!allowed) return 0;
    setLines((ls) =>
      ls.some((l) => l.key === key)
        ? ls.map((l) => (l.key === key ? { ...l, qty: l.qty + allowed } : l))
        : [...ls, { key, productId, color, size, qty: allowed }],
    );
    return allowed;
  };

  const setQty = (key, qty) =>
    setLines((ls) =>
      ls.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(qty, stockOf(l.productId, l.size))) } : l)),
    );

  const removeItem = (key) => setLines((ls) => ls.filter((l) => l.key !== key));
  const restoreItem = (line) => setLines((ls) => [...ls, line]);
  const clear = () => {
    setLines([]);
    setCouponCode(null);
  };

  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const listTotal = items.reduce((s, i) => s + (i.product.listPrice || i.product.price) * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  const coupon = coupons.find((c) => c.code === couponCode) || null;
  const couponValid = coupon && subtotal >= coupon.minOrder;

  const applyCoupon = (code) => {
    const found = coupons.find((c) => c.code === code.trim().toUpperCase());
    if (!found) throw new Error('Cupom inválido ou expirado.');
    if (subtotal < found.minOrder)
      throw new Error(`Este cupom vale para compras a partir de R$ ${found.minOrder.toFixed(2).replace('.', ',')}.`);
    setCouponCode(found.code);
    return found;
  };
  const removeCoupon = () => setCouponCode(null);

  const shippingOptions = useMemo(() => {
    const opts = quoteShipping(cep, subtotal, count);
    if (couponValid && coupon.type === 'shipping') return opts.map((o) => (o.id === 'economica' ? { ...o, price: 0 } : o));
    return opts;
  }, [cep, subtotal, count, couponValid, coupon]);

  const shipping = shippingOptions.find((o) => o.id === shippingId) || shippingOptions[0] || null;

  const couponDiscount = !couponValid
    ? 0
    : coupon.type === 'percent'
      ? (subtotal * coupon.value) / 100
      : coupon.type === 'fixed'
        ? Math.min(coupon.value, subtotal)
        : 0;

  const totals = {
    subtotal,
    listTotal,
    productDiscount: listTotal - subtotal,
    couponDiscount,
    shipping: shipping?.price ?? null,
    total: Math.max(0, subtotal - couponDiscount + (shipping?.price || 0)),
    count,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
  totals.pixTotal = Math.max(0, (subtotal - couponDiscount) * (1 - PIX_DISCOUNT) + (shipping?.price || 0));

  return (
    <CartContext.Provider
      value={{
        items,
        lines,
        addItem,
        setQty,
        removeItem,
        restoreItem,
        clear,
        coupon: couponValid ? coupon : null,
        applyCoupon,
        removeCoupon,
        cep,
        setCep,
        shippingOptions,
        shipping,
        setShippingId,
        totals,
        drawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
