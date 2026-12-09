import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuHeart, LuShoppingBag } from 'react-icons/lu';
import { img } from '../data/catalog';
import { discountPercent } from '../lib/format';
import { Price, Rating } from './ui';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { totalStock, useCatalog } from '../context/CatalogContext';
import QuickAddModal from './QuickAddModal';

const isNew = (p) => Date.now() - new Date(p.createdAt).getTime() < 21 * 86400000;

export default function ProductCard({ product }) {
  const { has, toggle } = useWishlist();
  const { getBrand } = useCatalog();
  const toast = useToast();
  const [quickAdd, setQuickAdd] = useState(false);
  const off = discountPercent(product.price, product.listPrice);
  const stock = totalStock(product);
  const wished = has(product.id);
  const [main, alt] = product.images;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
        <Link to={`/produto/${product.id}`} aria-label={product.name}>
          {main ? (
            <>
              <img
                src={img(main, 600)}
                alt={product.name}
                loading="lazy"
                className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] ${alt ? 'group-hover:opacity-0' : ''}`}
              />
              {alt && (
                <img
                  src={img(alt, 600)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="grid h-full place-items-center text-xs text-ink-muted">Sem imagem</div>
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {off > 0 && <span className="tag bg-brand text-white">-{off}%</span>}
          {isNew(product) && <span className="badge bg-white text-ink">Novo</span>}
          {stock === 0 ? (
            <span className="badge bg-ink text-white">Esgotado</span>
          ) : (
            stock <= 5 && <span className="badge bg-brand-50 text-brand-700">Últimas unidades</span>
          )}
        </div>

        <button
          onClick={() => {
            const added = toggle(product.id);
            toast(added ? 'Adicionado aos favoritos' : 'Removido dos favoritos', { type: added ? 'success' : 'info' });
          }}
          aria-label={wished ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110"
        >
          <LuHeart className={`h-[18px] w-[18px] ${wished ? 'fill-brand text-brand' : 'text-ink'}`} />
        </button>

        {/*
          Desktop: barra "Adicionar à sacola" que sobe por dentro da foto no hover
          (ou quando o botão recebe foco pelo teclado).
          Celular/tablet não tem hover: vira um botão redondo sempre visível.
        */}
        {stock > 0 && (
          <button
            onClick={() => setQuickAdd(true)}
            aria-label={`Adicionar ${product.name} à sacola`}
            className="absolute flex items-center justify-center gap-2 text-sm font-semibold text-white transition duration-300 ease-out
              lg:inset-x-0 lg:bottom-0 lg:h-12 lg:translate-y-full lg:bg-ink/95 lg:backdrop-blur-sm lg:group-hover:translate-y-0 lg:focus-visible:translate-y-0
              max-lg:bottom-3 max-lg:right-3 max-lg:h-10 max-lg:w-10 max-lg:rounded-full max-lg:bg-ink max-lg:shadow-card"
          >
            <LuShoppingBag className="h-4 w-4" />
            <span className="max-lg:hidden">Adicionar à sacola</span>
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1">
        <span className="text-xs font-medium text-ink-muted">
          {getBrand(product.brandId)?.name}
        </span>
        <Link to={`/produto/${product.id}`} className="line-clamp-2 text-sm font-medium leading-snug hover:underline">
          {product.name}
        </Link>
        <Rating value={product.rating} count={product.reviewCount} />
        <div className="mt-1">
          <Price price={product.price} listPrice={product.listPrice} />
        </div>
      </div>

      {quickAdd && <QuickAddModal product={product} onClose={() => setQuickAdd(false)} />}
    </article>
  );
}
