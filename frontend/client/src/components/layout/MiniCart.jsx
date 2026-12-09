import { Link, useNavigate } from 'react-router-dom';
import { LuShoppingBag, LuTrash2, LuTruck } from 'react-icons/lu';
import { Drawer, EmptyState, QtyInput } from '../ui';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { img } from '../../data/catalog';
import { formatBRL, FREE_SHIPPING_THRESHOLD } from '../../lib/format';

export function FreeShippingBar({ remaining }) {
  const pct = Math.min(100, ((FREE_SHIPPING_THRESHOLD - remaining) / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div className="rounded-2xl bg-surface p-4">
      <p className="flex items-center gap-2 text-sm">
        <LuTruck className="h-4 w-4 shrink-0" />
        {remaining > 0 ? (
          <span>
            Faltam <b>{formatBRL(remaining)}</b> para ganhar <b>frete grátis</b>
          </span>
        ) : (
          <span className="font-semibold text-pix">Parabéns! Você ganhou frete grátis 🎉</span>
        )}
      </p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
        <div className={`h-full rounded-full transition-all duration-500 ${remaining > 0 ? 'bg-brand' : 'bg-pix'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function MiniCart() {
  const { items, drawerOpen, closeDrawer, setQty, removeItem, restoreItem, totals } = useCart();
  const toast = useToast();
  const navigate = useNavigate();

  const go = (to) => {
    closeDrawer();
    navigate(to);
  };

  return (
    <Drawer
      open={drawerOpen}
      onClose={closeDrawer}
      title={`Carrinho (${totals.count})`}
      footer={
        items.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Subtotal</span>
              <span className="text-lg font-extrabold">{formatBRL(totals.subtotal)}</span>
            </div>
            <p className="text-xs text-ink-muted">Frete e descontos calculados no carrinho.</p>
            <button onClick={() => go('/checkout')} className="btn-primary btn-lg w-full">Finalizar compra</button>
            <button onClick={() => go('/carrinho')} className="btn-outline w-full">Ver carrinho</button>
          </div>
        )
      }
    >
      {items.length === 0 ? (
        <EmptyState
          icon={LuShoppingBag}
          title="Seu carrinho está vazio"
          text="Que tal dar uma olhada nas novidades?"
          action={<button onClick={() => go('/produtos')} className="btn-primary">Explorar produtos</button>}
        />
      ) : (
        <div className="space-y-5 p-5">
          <FreeShippingBar remaining={totals.freeShippingRemaining} />
          <ul className="divide-y divide-line">
            {items.map((it) => (
              <li key={it.key} className="flex gap-4 py-4 first:pt-0">
                <Link to={`/produto/${it.productId}`} onClick={closeDrawer} className="shrink-0">
                  <img src={img(it.product.images[0], 200)} alt="" className="h-28 w-[88px] rounded-xl object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link to={`/produto/${it.productId}`} onClick={closeDrawer} className="line-clamp-2 text-sm font-medium hover:underline">
                    {it.product.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {[it.color, it.size !== 'Único' && `Tam. ${it.size}`].filter(Boolean).join(' · ')}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <QtyInput size="sm" value={it.qty} max={it.stock} onChange={(q) => setQty(it.key, q)} />
                    <span className="text-sm font-bold">{formatBRL(it.total)}</span>
                  </div>
                </div>
                <button
                  aria-label="Remover item"
                  onClick={() => {
                    const line = { key: it.key, productId: it.productId, color: it.color, size: it.size, qty: it.qty };
                    removeItem(it.key);
                    toast('Item removido', { type: 'info', action: { label: 'Desfazer', onClick: () => restoreItem(line) } });
                  }}
                  className="self-start rounded-full p-1.5 text-ink-muted hover:bg-surface hover:text-red-600"
                >
                  <LuTrash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
