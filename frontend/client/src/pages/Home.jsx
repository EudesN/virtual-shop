import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import ProductRail from '../components/ProductRail';
import { useCatalog } from '../context/CatalogContext';
import { IMAGES, img } from '../data/catalog';
import { formatBRL } from '../lib/format';

/*
 * Home no estilo "Editorial" (escolhida no canvas do Superdesign).
 *
 * Coleções da capa. `pick` (ou `slug`) define os produtos da coleção:
 * é deles que sai o preço "a partir de" da etiqueta, então ele acompanha o catálogo
 * (inclusive quando os dados vêm do backend). `word` é a palavra gigante decorativa.
 */
const COLLECTIONS = [
  {
    key: 'verao',
    label: 'Primavera Verão',
    word: 'verão',
    image: IMAGES.shopping,
    title: 'Primavera\nVerão 2026',
    text: 'Peças leves e cores vivas, com até 30% OFF na primeira semana.',
    cta: 'Comprar novidades',
    to: '/produtos?ordenar=novidades',
    pick: (list) => [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8),
  },
  {
    key: 'tenis',
    label: 'Tênis',
    word: 'tênis',
    image: IMAGES.orangeAir,
    title: 'Tênis para\ncorrer ou\nsó curtir',
    text: 'Os modelos mais pedidos, com até 20% OFF nesta semana.',
    cta: 'Ver tênis',
    to: '/produtos?categoria=tenis',
    slug: 'tenis',
  },
  {
    key: 'moletons',
    label: 'Moletons',
    word: 'moletom',
    image: IMAGES.yellowSet,
    title: 'Moletons\n& conjuntos',
    text: 'Do sofá para a rua sem trocar de roupa. Frete grátis acima de R$ 299.',
    cta: 'Ver moletons',
    to: '/produtos?categoria=casacos',
    slug: 'casacos',
  },
];

/** Linhas do bloco de campanha: cada uma leva à resposta na Central de ajuda. */
const PROMISES = [
  { label: 'Frete grátis acima de R$ 299', to: '/ajuda#entrega' },
  { label: 'Troca grátis em 30 dias', to: '/ajuda#trocas' },
  { label: '5% OFF no Pix', to: '/ajuda#pagamento' },
];

function Hero() {
  const { products, categories } = useCatalog();
  const [active, setActive] = useState(0);
  const c = COLLECTIONS[active];

  const fromPrice = useMemo(() => {
    const cat = categories.find((x) => x.slug === c.slug);
    const list = c.pick ? c.pick(products) : products.filter((p) => cat && p.categoryId === cat.id);
    return list.length ? Math.min(...list.map((p) => p.price)) : null;
  }, [c, products, categories]);

  return (
    <section className="relative overflow-hidden pt-6 md:pt-10">
      {/* Palavra gigante decorativa, cortada pela borda da seção (só enfeite: aria-hidden) */}
      <span
        key={c.word}
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 -top-4 animate-fade-in select-none font-display text-[130px] font-medium italic leading-none tracking-[-0.04em] text-ink/[.05] sm:text-[220px] lg:-left-8 lg:text-[300px]"
      >
        {c.word}
      </span>

      <div className="container relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            {/* Abas de coleção: a troca só acontece quando a pessoa clica */}
            <div role="tablist" aria-label="Coleções" className="no-scrollbar flex gap-7 overflow-x-auto border-b border-line">
              {COLLECTIONS.map((col, i) => (
                <button
                  key={col.key}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`-mb-px shrink-0 border-b py-3 text-sm font-medium transition ${i === active ? 'border-ink text-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}
                >
                  {col.label}
                </button>
              ))}
            </div>

            <h1 key={c.key} className="mt-10 animate-fade-in whitespace-pre-line text-[52px] font-medium leading-[0.95] sm:text-7xl xl:text-[96px]">
              {c.title}
            </h1>
            <p className="mt-6 max-w-md text-base text-ink-muted md:text-lg">{c.text}</p>
            {/* No celular os dois botões ocupam a largura toda (alvo de toque maior) */}
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Link to={c.to} className="btn-primary btn-lg">{c.cta}</Link>
              <Link to="/produtos?ofertas=1" className="btn-outline btn-lg">Ver ofertas</Link>
            </div>
          </div>

          {/* Foto em arco, como o espelho de um provador de ateliê (o elemento marcante da página) */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-h-[640px] w-full overflow-hidden rounded-b-[4px] rounded-t-[999px] bg-surface max-lg:max-w-md">
              <img key={c.key} src={img(c.image, 1200)} alt="" className="absolute inset-0 h-full w-full animate-fade-in object-cover" />
            </div>
            {fromPrice != null && (
              <div className="absolute -left-2 bottom-8 rotate-[-6deg] sm:left-4 lg:-left-8">
                <span className="tag bg-brand py-2 pl-6 pr-4 text-base text-white shadow-pop">
                  <span className="mr-1.5 font-medium opacity-80">a partir de</span> {formatBRL(fromPrice)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bloco de campanha 8/4: frase grande à esquerda, promessas da loja à direita. */
function Campaign() {
  return (
    <section className="container mt-20 md:mt-24">
      <div className="grid gap-8 border-t border-line pt-12 md:pt-16 lg:grid-cols-12 lg:gap-12">
        <h2 className="font-display text-[30px] font-medium leading-[1.15] tracking-[-0.015em] md:text-[44px] lg:col-span-8 lg:max-w-[22ch]">
          Linho, algodão e cores que combinam entre si. A coleção nova já está no ar.
        </h2>
        <ul className="lg:col-span-4 lg:self-center">
          {PROMISES.map((p) => (
            <li key={p.label}>
              <Link to={p.to} className="group flex items-center justify-between gap-4 border-b border-line py-5 font-semibold transition-colors hover:text-brand">
                {p.label}
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink-muted transition-colors group-hover:border-brand group-hover:text-brand">
                  <LuArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Faixa larga de categoria com tipografia grande. */
function CategoryBand({ title, text, to, cta }) {
  return (
    <section className="mt-24 bg-surface py-16 text-center md:py-20">
      <div className="container flex flex-col items-center">
        <h2 className="font-display text-[44px] font-medium italic leading-none tracking-[-0.02em] sm:text-6xl md:text-[84px]">{title}</h2>
        <p className="mt-5 max-w-md text-ink-muted">{text}</p>
        <span aria-hidden="true" className="my-7 h-px w-16 bg-ink/20" />
        <Link to={to} className="btn-outline btn-lg border-ink">{cta}</Link>
      </div>
    </section>
  );
}

function Countdown() {
  const end = useMemo(() => {
    const d = new Date();
    d.setHours(23, 59, 59, 999);
    return d;
  }, []);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, end - now);
  const parts = [diff / 3600000, (diff / 60000) % 60, (diff / 1000) % 60].map((n) => String(Math.floor(n)).padStart(2, '0'));
  return (
    <p className="mb-6 text-sm text-ink-muted" aria-label="Tempo restante">
      termina em <b className="font-semibold tabular-nums text-ink">{parts.join(':')}</b>
    </p>
  );
}

export default function Home() {
  const { products, categories, brands, recent, getProduct } = useCatalog();

  const deals = useMemo(
    () => products.filter((p) => p.listPrice).sort((a, b) => b.listPrice / b.price - a.listPrice / a.price),
    [products],
  );
  const newArrivals = useMemo(
    () => [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10),
    [products],
  );
  const recentProducts = recent.map(getProduct).filter(Boolean);

  return (
    <>
      <Hero />
      <Campaign />

      {/* Categorias */}
      <section className="container mt-20">
        <h2 className="section-title mb-6">Compre por categoria</h2>
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-6 md:px-0">
          {categories.map((c) => (
            <Link key={c.id} to={`/produtos?categoria=${c.slug}`} className="group relative aspect-[3/4] w-36 shrink-0 overflow-hidden rounded-2xl bg-surface md:w-auto">
              {c.image && <img src={img(c.image, 400)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <span className="absolute inset-x-3 bottom-3 text-sm font-semibold text-white underline-offset-4 group-hover:underline">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <CategoryBand
        title="Tênis para todo dia"
        text="Corrida, academia ou rua: modelos com amortecimento e até 10x sem juros."
        to="/produtos?categoria=tenis"
        cta="Ver os tênis"
      />

      <ProductRail
        title="Ofertas do dia"
        subtitle="Descontos que acabam à meia-noite"
        to="/produtos?ofertas=1"
        products={deals}
        aside={<div className="hidden sm:block"><Countdown /></div>}
      />
      <ProductRail title="Lançamentos" subtitle="As novidades da coleção" to="/produtos?ordenar=novidades" products={newArrivals} />

      {/* Marcas */}
      <section className="container mt-24">
        <h2 className="section-title mb-6">Marcas</h2>
        <div className="flex flex-wrap gap-x-10 gap-y-3 border-y border-line py-8">
          {brands.map((b) => (
            <Link
              key={b.id}
              to={`/produtos?marca=${b.id}`}
              className="border-b border-transparent py-1 font-display text-2xl text-ink-soft transition hover:border-ink hover:text-ink md:text-[28px]"
            >
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {recentProducts.length > 0 && <ProductRail title="Vistos recentemente" products={recentProducts} />}
    </>
  );
}
