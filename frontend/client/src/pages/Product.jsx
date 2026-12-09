import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  LuCheck,
  LuHeart,
  LuPackageX,
  LuRefreshCw,
  LuShare2,
  LuShieldCheck,
  LuShoppingBag,
  LuStar,
  LuTruck,
} from 'react-icons/lu';
import { Breadcrumbs, EmptyState, Field, Modal, Price, QtyInput, Rating, Stars } from '../components/ui';
import { ColorPicker, SizePicker, defaultSize } from '../components/VariantPicker';
import ShippingCalculator from '../components/ShippingCalculator';
import ProductRail from '../components/ProductRail';
import { totalStock, useCatalog } from '../context/CatalogContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { img } from '../data/catalog';
import { formatDate } from '../lib/format';

function Gallery({ images, name }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(null);
  const src = images[active];

  return (
    <>
      {/* Desktop: mosaico editorial (todas as fotos à vista, a 1ª ocupa a largura toda) */}
      <div className="hidden gap-3 lg:grid lg:grid-cols-2">
        {images.map((im, i) => {
          // a 1ª e uma última foto "sozinha" na linha ocupam a largura inteira
          const wide = i === 0 || (i === images.length - 1 && i % 2 === 1);
          return (
          <div key={im} className={`overflow-hidden rounded-[3px] bg-surface ${wide ? 'col-span-2' : ''} ${i === 0 ? 'aspect-[4/5]' : wide ? 'aspect-[3/2]' : 'aspect-[3/4]'}`}>
            <img src={img(im, wide ? 1400 : 800)} alt={i === 0 ? name : ''} className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]" />
          </div>
          );
        })}
      </div>

      {/* Mobile/tablet: foto principal com zoom e miniaturas */}
    <div className="flex flex-col-reverse gap-3 lg:hidden">
      {images.length > 1 && (
        <div className="no-scrollbar flex gap-3 overflow-x-auto">
          {images.map((im, i) => (
            <button key={im} onClick={() => setActive(i)} aria-label={`Imagem ${i + 1}`} className={`shrink-0 overflow-hidden rounded-[3px] border-b-2 transition ${i === active ? 'border-ink' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <img src={img(im, 160)} alt="" className="h-20 w-16 object-cover" />
            </button>
          ))}
        </div>
      )}
      <div
        className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[3px] bg-surface"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        {src && (
          <img
            src={img(src, 1200)}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-200"
            style={zoom ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
        )}
      </div>
    </div>
    </>
  );
}

function SizeGuide({ open, onClose }) {
  const rows = [
    ['PP', '80–84', '64–68', '88–92'],
    ['P', '85–89', '69–73', '93–97'],
    ['M', '90–95', '74–79', '98–103'],
    ['G', '96–101', '80–85', '104–109'],
    ['GG', '102–108', '86–92', '110–116'],
  ];
  return (
    <Modal open={open} onClose={onClose} title="Guia de medidas">
      <p className="mb-4 text-sm text-ink-muted">Medidas do corpo em centímetros. Na dúvida entre dois tamanhos, escolha o maior.</p>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left text-xs text-ink-muted">
            <th className="py-2">Tamanho</th><th>Busto</th><th>Cintura</th><th>Quadril</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line last:border-0">
              {r.map((c, i) => <td key={i} className={`py-2.5 ${i === 0 ? 'font-bold' : ''}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </Modal>
  );
}

function Reviews({ product }) {
  const { getReviews, addReview } = useCatalog();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [sort, setSort] = useState('recentes');
  const [filter, setFilter] = useState(0);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ rating: 0, title: '', text: '' });
  const [errors, setErrors] = useState({});

  const reviews = getReviews(product.id);
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }));
  const shown = reviews
    .filter((r) => !filter || r.rating === filter)
    .sort((a, b) => (sort === 'recentes' ? new Date(b.date) - new Date(a.date) : sort === 'melhores' ? b.rating - a.rating : a.rating - b.rating));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.rating) errs.rating = 'Dê uma nota';
    if (form.title.trim().length < 3) errs.title = 'Informe um título';
    if (form.text.trim().length < 10) errs.text = 'Conte um pouco mais (mín. 10 caracteres)';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    addReview({ ...form, productId: product.id, author: user.name.split(' ')[0] + ' ' + (user.name.split(' ')[1]?.[0] || '') + '.', verified: true });
    setOpen(false);
    setForm({ rating: 0, title: '', text: '' });
    toast('Avaliação publicada. Obrigado!');
  };

  return (
    <section id="avaliacoes" className="container mt-20 scroll-mt-32">
      <div className="mb-10 border-t border-line pt-10"><p className="eyebrow">O que dizem</p><h2 className="section-title mt-1">Avaliações</h2></div>
      <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
        <div>
          <div className="flex items-end gap-3">
            <span className="font-display text-[88px] font-medium leading-[0.8]">{product.rating.toFixed(1)}</span>
            <div className="pb-1">
              <Stars value={product.rating} size="h-4 w-4" />
              <p className="mt-1 text-xs text-ink-muted">{product.reviewCount + reviews.length - 4} avaliações</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2">
            {dist.map(({ s, n }) => (
              <li key={s}>
                <button onClick={() => setFilter(filter === s ? 0 : s)} className={`flex w-full items-center gap-3 rounded-lg px-1 text-xs ${filter === s ? 'font-bold' : ''}`}>
                  <span className="w-8 text-left">{s} <LuStar className="inline h-3 w-3 fill-current" /></span>
                  <span className="h-1 flex-1 overflow-hidden bg-line">
                    <span className="block h-full bg-ink" style={{ width: `${(n / reviews.length) * 100}%` }} />
                  </span>
                  <span className="w-4 text-right text-ink-muted">{n}</span>
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => (user ? setOpen(true) : navigate(`/login?redirect=/produto/${product.id}`))}
            className="btn-outline mt-6 w-full"
          >
            Escrever avaliação
          </button>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-sm text-ink-muted">{shown.length} comentários {filter > 0 && `com ${filter} estrelas`}</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input h-9 w-auto text-xs" aria-label="Ordenar avaliações">
              <option value="recentes">Mais recentes</option>
              <option value="melhores">Melhores notas</option>
              <option value="piores">Piores notas</option>
            </select>
          </div>
          <ul className="divide-y divide-line">
            {shown.map((r) => (
              <li key={r.id} className="py-5">
                <div className="flex items-center gap-2">
                  <Stars value={r.rating} />
                  <span className="text-sm font-bold">{r.title}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.text}</p>
                <p className="mt-2 flex items-center gap-2 text-xs text-ink-muted">
                  {r.author} · {formatDate(r.date)}
                  {r.verified && (
                    <span className="inline-flex items-center gap-1 font-semibold text-pix">
                      <LuCheck className="h-3 w-3" /> Compra verificada
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Avaliar produto">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Sua nota" error={errors.rating}>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button type="button" key={s} onClick={() => setForm({ ...form, rating: s })} aria-label={`${s} estrelas`}>
                  <LuStar className={`h-8 w-8 ${s <= form.rating ? 'fill-ink text-ink' : 'text-line'}`} />
                </button>
              ))}
            </div>
          </Field>
          <Field label="Título" error={errors.title}>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" maxLength={60} />
          </Field>
          <Field label="Comentário" error={errors.text}>
            <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} rows={4} className="input h-auto py-3" maxLength={600} />
          </Field>
          <button className="btn-primary w-full">Publicar avaliação</button>
        </form>
      </Modal>
    </section>
  );
}

/** A key força estado novo (cor/tamanho/qtd) ao navegar entre produtos. */
export default function Product() {
  const { id } = useParams();
  return <ProductPage key={id} id={id} />;
}

function ProductPage({ id }) {
  const navigate = useNavigate();
  const { getProduct, getBrand, getCategory, products, markViewed } = useCatalog();
  const { addItem, openDrawer, items } = useCart();
  const { has, toggle } = useWishlist();
  const toast = useToast();
  const product = getProduct(id);

  const [color, setColor] = useState(product?.colors[0]?.name);
  const [size, setSize] = useState(product ? defaultSize(product.sizes) : null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState('');
  const [guide, setGuide] = useState(false);
  const [tab, setTab] = useState('descricao');

  useEffect(() => {
    if (!product) return;
    markViewed(product.id);
    document.title = `${product.name} | Clothes Store`;
    return () => {
      document.title = 'Clothes Store | Moda online';
    };
  }, [product?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const related = useMemo(
    () => (product ? products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 8) : []),
    [products, product],
  );

  if (!product)
    return (
      <EmptyState icon={LuPackageX} title="Produto não encontrado" text="Ele pode ter sido removido ou o link está incorreto." action={<Link to="/produtos" className="btn-primary">Ver produtos</Link>} />
    );

  const brand = getBrand(product.brandId);
  const category = getCategory(product.categoryId);
  const stock = totalStock(product);
  const sizeStock = product.sizes.find((s) => s.size === size)?.stock ?? 0;
  const inCart = items.filter((i) => i.productId === product.id && i.size === size && i.color === color).reduce((s, i) => s + i.qty, 0);
  const wished = has(product.id);

  const add = (buyNow = false) => {
    if (!size) {
      setSizeError('Selecione um tamanho');
      document.getElementById('size-picker')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const added = addItem({ productId: product.id, color, size, qty });
    if (!added) return toast('Você já tem todo o estoque deste item no carrinho', { type: 'error' });
    if (added < qty) toast(`Só havia ${added} unidade(s) disponível(is)`, { type: 'info' });
    if (buyNow) navigate('/checkout');
    else openDrawer();
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) return navigator.share({ title: product.name, url }).catch(() => {});
    await navigator.clipboard?.writeText(url);
    toast('Link copiado!');
  };

  return (
    <>
      <div className="container py-6">
        <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: category?.name || 'Produtos', to: `/produtos?categoria=${category?.slug || ''}` }, { label: product.name }]} />

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Gallery images={product.images} name={product.name} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Link to={`/produtos?marca=${brand?.id}`} className="eyebrow hover:text-ink">
              {brand?.name}
            </Link>
            <h1 className="mt-2 text-[34px] font-medium leading-[1.05] md:text-[44px]">{product.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
              <a href="#avaliacoes"><Rating value={product.rating} count={product.reviewCount} /></a>
              <span>{product.soldCount}+ vendidos</span>
              <span>Cód. {String(product.id).padStart(6, '0')}</span>
            </div>

            <div className="mt-6 border-y border-line py-5">
              <Price price={product.price} listPrice={product.listPrice} size="lg" />
            </div>

            <div className="mt-7 space-y-6">
              <ColorPicker colors={product.colors} value={color} onChange={setColor} />
              <div id="size-picker">
                <SizePicker
                  sizes={product.sizes}
                  value={size}
                  error={sizeError}
                  onGuide={() => setGuide(true)}
                  onChange={(s) => {
                    setSize(s);
                    setSizeError('');
                    setQty(1);
                  }}
                />
              </div>
            </div>

            {stock === 0 ? (
              <div className="mt-8 rounded-[3px] bg-surface p-5">
                <p className="font-bold">Produto esgotado</p>
                <p className="mt-1 text-sm text-ink-muted">Adicione aos favoritos para acompanhar a volta ao estoque.</p>
              </div>
            ) : (
              <div className="mt-8 flex flex-wrap gap-3">
                <QtyInput value={qty} onChange={setQty} max={Math.max(1, (size ? sizeStock : 10) - inCart)} />
                <button onClick={() => add(false)} className="btn-primary btn-lg flex-1">
                  <LuShoppingBag className="h-5 w-5" /> Adicionar à sacola
                </button>
                <button onClick={() => add(true)} className="btn-outline btn-lg w-full">Comprar agora</button>
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  const added = toggle(product.id);
                  toast(added ? 'Adicionado aos favoritos' : 'Removido dos favoritos', { type: added ? 'success' : 'info' });
                }}
                className="btn-ghost btn-sm"
                aria-pressed={wished}
              >
                <LuHeart className={`h-4 w-4 ${wished ? 'fill-brand text-brand' : ''}`} /> {wished ? 'Nos favoritos' : 'Favoritar'}
              </button>
              <button onClick={share} className="btn-ghost btn-sm">
                <LuShare2 className="h-4 w-4" /> Compartilhar
              </button>
            </div>

            {/* Promessas em linhas finas, no lugar de ícones soltos */}
            <ul className="mt-8 divide-y divide-line border-y border-line text-sm">
              <li className="flex items-center gap-3 py-3.5"><LuTruck className="h-4 w-4 shrink-0 text-brand" /> Frete grátis acima de R$ 299</li>
              <li className="flex items-center gap-3 py-3.5"><LuRefreshCw className="h-4 w-4 shrink-0 text-brand" /> Primeira troca grátis em até 30 dias</li>
              <li className="flex items-center gap-3 py-3.5"><LuShieldCheck className="h-4 w-4 shrink-0 text-brand" /> Compra 100% segura</li>
            </ul>

            <div className="mt-6">
              <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Frete e prazo</h2>
              <ShippingCalculator subtotal={product.price * qty} qty={qty} />
            </div>
          </div>
        </div>

        <section className="mt-20 max-w-3xl">
          <div className="flex gap-8 border-b border-line text-sm font-medium" role="tablist">
            {[['descricao', 'Descrição'], ['detalhes', 'Detalhes'], ['trocas', 'Trocas e devoluções']].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`-mb-px border-b pb-3 ${tab === k ? 'border-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="py-7 text-[15px] leading-relaxed text-ink-soft">
            {tab === 'descricao' && <p>{product.description}</p>}
            {tab === 'detalhes' && (
              <ul className="space-y-2">
                {(product.details?.length ? product.details : ['Informações não disponíveis']).map((d) => (
                  <li key={d} className="flex gap-2"><LuCheck className="mt-0.5 h-4 w-4 shrink-0 text-pix" /> {d}</li>
                ))}
              </ul>
            )}
            {tab === 'trocas' && (
              <p>
                Você tem até <b>30 dias</b> após o recebimento para trocar e <b>7 dias</b> para desistir da compra, conforme o Código de Defesa do Consumidor. A primeira troca é grátis. Saiba mais na <Link to="/ajuda" className="link">Central de ajuda</Link>.
              </p>
            )}
          </div>
        </section>
      </div>

      <Reviews product={product} />
      <ProductRail title="Você também pode gostar" products={related} />
      <SizeGuide open={guide} onClose={() => setGuide(false)} />
      {/* espaço para a barra fixa de compra não cobrir o fim da página no celular */}
      {stock > 0 && <div aria-hidden="true" className="h-20 lg:hidden" />}

      {stock > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-ink-muted">{product.name}</p>
            <p className="font-semibold">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}</p>
          </div>
          <button onClick={() => add(false)} className="btn-primary">Adicionar</button>
        </div>
      )}
    </>
  );
}
