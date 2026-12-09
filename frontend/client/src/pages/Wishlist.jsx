import { Link } from 'react-router-dom';
import { LuHeart } from 'react-icons/lu';
import ProductCard from '../components/ProductCard';
import { Breadcrumbs, EmptyState } from '../components/ui';
import { useCatalog } from '../context/CatalogContext';
import { useWishlist } from '../context/WishlistContext';

export default function Wishlist() {
  const { ids, remove } = useWishlist();
  const { getProduct } = useCatalog();
  const products = ids.map(getProduct).filter(Boolean);

  return (
    <div className="container py-6 md:py-8">
      <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Favoritos' }]} />
      <div className="mt-4 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Favoritos</h1>
          <p className="mt-1 text-sm text-ink-muted">{products.length} {products.length === 1 ? 'produto salvo' : 'produtos salvos'}</p>
        </div>
      </div>
      {products.length === 0 ? (
        <EmptyState icon={LuHeart} title="Sua lista de favoritos está vazia" text="Toque no coração dos produtos para salvá-los aqui." action={<Link to="/produtos" className="btn-primary">Descobrir produtos</Link>} />
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
            <div key={p.id}>
              <ProductCard product={p} />
              <button onClick={() => remove(p.id)} className="mt-2 text-xs font-semibold text-ink-muted hover:text-red-600">Remover</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
