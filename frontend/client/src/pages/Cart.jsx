import { Link, useNavigate } from 'react-router-dom';
import { LuArrowLeft, LuHeart, LuLock, LuShoppingBag, LuTrash2 } from 'react-icons/lu';
import { Breadcrumbs, EmptyState, QtyInput } from '../components/ui';
import OrderSummary, { CouponForm } from '../components/OrderSummary';
import ShippingCalculator from '../components/ShippingCalculator';
import ProductRail from '../components/ProductRail';
import { FreeShippingBar } from '../components/layout/MiniCart';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useCatalog } from '../context/CatalogContext';
import { img } from '../data/catalog';
import { formatBRL } from '../lib/format';

export default function Cart() {
  const { items, setQty, removeItem, restoreItem, totals, clear } = useCart();
  const { toggle, has } = useWishlist();
  const { products } = useCatalog();
  const toast = useToast();
  const navigate = useNavigate();

  const suggestions = products.filter((p) => !items.some((i) => i.productId === p.id)).sort((a, b) => b.soldCount - a.soldCount).slice(0, 8);

  if (!items.length)
    return (
      <>
        <EmptyState
          icon={LuShoppingBag}
          title="Sua sacola está vazia"
          text="Navegue pelas categorias e encontre algo que é a sua cara."
          action={<Link to="/produtos" className="btn-primary btn-lg">Começar a comprar</Link>}
        />
        <ProductRail title="Mais vendidos" products={suggestions} />
      </>
    );

  const remove = (it) => {
    const line = { key: it.key, productId: it.productId, color: it.color, size: it.size, qty: it.qty };
    removeItem(it.key);
    toast('Item removido do carrinho', { type: 'info', action: { label: 'Desfazer', onClick: () => restoreItem(line) } });
  };

  return (
    <div className="container py-6 md:py-8">
      <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Carrinho' }]} />
      <div className="mt-6 flex items-end justify-between border-b border-line pb-6">
        <div>
          <p className="eyebrow">{totals.count} {totals.count === 1 ? 'peça' : 'peças'} selecionadas</p>
          <h1 className="mt-2 text-[44px] font-medium leading-none md:text-[64px]">Sacola</h1>
        </div>
        <button onClick={() => window.confirm('Remover todos os itens do carrinho?') && clear()} className="text-xs font-semibold text-ink-muted hover:text-red-600">
          Esvaziar sacola
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div className="space-y-6">
          <FreeShippingBar remaining={totals.freeShippingRemaining} />
          <ul className="divide-y divide-line border-y border-line">
            {items.map((it) => (
              <li key={it.key} className="flex gap-4 py-6 md:gap-6">
                <Link to={`/produto/${it.productId}`} className="shrink-0">
                  <img src={img(it.product.images[0], 240)} alt="" className="h-32 w-24 rounded-[3px] object-cover sm:h-36 sm:w-28 md:h-44 md:w-36" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <Link to={`/produto/${it.productId}`} className="font-display text-lg font-medium leading-snug hover:underline md:text-2xl">{it.product.name}</Link>
                      <p className="mt-1 text-xs text-ink-muted">
                        {[it.color && `Cor: ${it.color}`, it.size !== 'Único' && `Tamanho: ${it.size}`].filter(Boolean).join(' · ')}
                      </p>
                      {it.stock <= 3 && <p className="mt-1 text-xs font-semibold text-brand-600">Restam {it.stock} em estoque</p>}
                    </div>
                    <div className="flex items-baseline gap-2 sm:block sm:text-right">
                      {it.product.listPrice && <div className="text-xs text-ink-muted line-through">{formatBRL(it.product.listPrice * it.qty)}</div>}
                      <div className="font-semibold tabular-nums">{formatBRL(it.total)}</div>
                      {it.qty > 1 && <div className="text-xs text-ink-muted">{formatBRL(it.unitPrice)} cada</div>}
                    </div>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                    <QtyInput size="sm" value={it.qty} max={it.stock} onChange={(q) => setQty(it.key, q)} />
                    <button
                      onClick={() => {
                        if (!has(it.productId)) toggle(it.productId);
                        removeItem(it.key);
                        toast('Movido para os favoritos');
                      }}
                      className="btn-ghost btn-sm"
                    >
                      <LuHeart className="h-3.5 w-3.5" /> <span className="max-sm:hidden">Salvar para depois</span>
                    </button>
                    <button onClick={() => remove(it)} className="btn-ghost btn-sm text-ink-muted hover:text-red-600">
                      <LuTrash2 className="h-3.5 w-3.5" /> <span className="max-sm:hidden">Remover</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/produtos" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
            <LuArrowLeft className="h-4 w-4" /> Continuar comprando
          </Link>
        </div>

        {/* Resumo em painel "pedra", sem borda: o filete e o fundo já separam do conteúdo */}
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-5 rounded-[3px] bg-surface p-6">
            <div>
              <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Entrega</h2>
              <ShippingCalculator mode="cart" />
            </div>
            <CouponForm />
            <div className="rule" />
            <h2 className="font-display text-2xl">Resumo</h2>
            <OrderSummary>
              <button onClick={() => navigate('/checkout')} className="btn-primary btn-lg w-full">
                <LuLock className="h-4 w-4" /> Finalizar compra
              </button>
            </OrderSummary>
          </div>
          <p className="text-center text-xs text-ink-muted">Cupons para testar: BEMVINDO10 · DESC30 · VIP20 · FRETEGRATIS</p>
        </aside>
      </div>

      <ProductRail title="Combina com a sua seleção" products={suggestions} />
    </div>
  );
}
