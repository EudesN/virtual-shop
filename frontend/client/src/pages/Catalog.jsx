import { Fragment, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LuChevronLeft, LuChevronRight, LuSearchX, LuSlidersHorizontal, LuX } from 'react-icons/lu';
import ProductCard from '../components/ProductCard';
import { Breadcrumbs, Drawer, EmptyState } from '../components/ui';
import { totalStock, useCatalog } from '../context/CatalogContext';
import { matchProduct } from '../components/layout/SearchBox';
import { formatBRL } from '../lib/format';

const PER_PAGE = 12;

const SORTS = {
  relevancia: { label: 'Relevância', fn: (a, b) => b.soldCount * b.rating - a.soldCount * a.rating },
  'mais-vendidos': { label: 'Mais vendidos', fn: (a, b) => b.soldCount - a.soldCount },
  novidades: { label: 'Novidades', fn: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) },
  'menor-preco': { label: 'Menor preço', fn: (a, b) => a.price - b.price },
  'maior-preco': { label: 'Maior preço', fn: (a, b) => b.price - a.price },
  avaliacao: { label: 'Melhor avaliados', fn: (a, b) => b.rating - a.rating },
  desconto: { label: 'Maior desconto', fn: (a, b) => (b.listPrice ? b.price / b.listPrice : 1) - (a.listPrice ? a.price / a.listPrice : 1) },
};

const PRICE_RANGES = [
  [0, 100],
  [100, 250],
  [250, 500],
  [500, null],
];

const list = (v) => (v ? v.split(',') : []);

function useFilters() {
  const [params, setParams] = useSearchParams();
  const get = (k) => params.get(k) || '';
  const update = (changes, resetPage = true) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v === '' || v == null || (Array.isArray(v) && !v.length) ? next.delete(k) : next.set(k, Array.isArray(v) ? v.join(',') : v)));
    if (resetPage) next.delete('pagina');
    setParams(next);
  };
  const toggleIn = (k, value) => {
    const cur = list(get(k));
    update({ [k]: cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value] });
  };
  return { params, get, update, toggleIn };
}

function FilterGroup({ title, children }) {
  return (
    <details open className="group border-b border-line py-5 first:border-t">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        {title}
        <LuChevronRight className="h-3.5 w-3.5 transition group-open:rotate-90" />
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

function Filters({ f, facets }) {
  const { categories, brands } = useCatalog();
  const [min, setMin] = useState(f.get('min'));
  const [max, setMax] = useState(f.get('max'));

  return (
    <div>
      <FilterGroup title="Categoria">
        <ul className="space-y-1">
          <li>
            <button onClick={() => f.update({ categoria: '' })} className={`text-sm ${!f.get('categoria') ? 'font-display text-base italic' : 'text-ink-muted hover:text-ink'}`}>
              Todas
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id} className="flex items-center justify-between">
              <button onClick={() => f.update({ categoria: c.slug })} className={`text-sm ${f.get('categoria') === c.slug ? 'font-display text-base italic' : 'text-ink-muted hover:text-ink'}`}>
                {c.name}
              </button>
              <span className="text-xs text-ink-muted">{facets.categories[c.id] || 0}</span>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Marca">
        <ul className="space-y-2.5">
          {brands.map((b) => (
            <li key={b.id}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input type="checkbox" checked={list(f.get('marca')).includes(String(b.id))} onChange={() => f.toggleIn('marca', String(b.id))} className="h-4 w-4 rounded accent-ink" />
                <span className="flex-1">{b.name}</span>
                <span className="text-xs text-ink-muted">{facets.brands[b.id] || 0}</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Preço">
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map(([lo, hi]) => {
            const active = f.get('min') === String(lo) && f.get('max') === (hi ? String(hi) : '');
            return (
              <button
                key={lo}
                onClick={() => {
                  setMin(String(lo));
                  setMax(hi ? String(hi) : '');
                  f.update(active ? { min: '', max: '' } : { min: lo, max: hi ?? '' });
                }}
                className={`chip ${active ? 'chip-active' : ''}`}
              >
                {hi ? `${formatBRL(lo).replace(',00', '')} – ${formatBRL(hi).replace(',00', '')}` : `Acima de ${formatBRL(lo).replace(',00', '')}`}
              </button>
            );
          })}
        </div>
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            f.update({ min, max });
          }}
        >
          <input value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="Mín" aria-label="Preço mínimo" className="input h-9 px-3" />
          <span className="text-ink-muted">–</span>
          <input value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="Máx" aria-label="Preço máximo" className="input h-9 px-3" />
          <button className="btn-primary btn-sm shrink-0 px-3" aria-label="Aplicar faixa de preço">
            <LuChevronRight className="h-4 w-4" />
          </button>
        </form>
      </FilterGroup>

      {facets.sizes.length > 0 && (
        <FilterGroup title="Tamanho">
          <div className="flex flex-wrap gap-2">
            {facets.sizes.map((s) => (
              <button key={s} onClick={() => f.toggleIn('tamanho', s)} className={`h-10 min-w-[44px] rounded-[3px] border px-2 text-xs font-semibold transition ${list(f.get('tamanho')).includes(s) ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>
                {s}
              </button>
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.colors.length > 0 && (
        <FilterGroup title="Cor">
          <div className="flex flex-wrap gap-2">
            {facets.colors.map((c) => {
              const active = list(f.get('cor')).includes(c.name);
              return (
                <button key={c.name} title={c.name} onClick={() => f.toggleIn('cor', c.name)} className={`flex items-center gap-1.5 rounded-full border py-1 pl-1 pr-2.5 text-xs ${active ? 'border-ink bg-surface font-semibold' : 'border-line hover:border-ink'}`}>
                  <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: c.hex }} />
                  {c.name}
                </button>
              );
            })}
          </div>
        </FilterGroup>
      )}

      <FilterGroup title="Outros">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm">
          <input type="checkbox" checked={f.get('ofertas') === '1'} onChange={(e) => f.update({ ofertas: e.target.checked ? '1' : '' })} className="h-4 w-4 accent-ink" />
          Somente ofertas
        </label>
        <label className="mt-2.5 flex cursor-pointer items-center gap-2.5 text-sm">
          <input type="checkbox" checked={f.get('estoque') === '1'} onChange={(e) => f.update({ estoque: e.target.checked ? '1' : '' })} className="h-4 w-4 accent-ink" />
          Somente disponíveis
        </label>
      </FilterGroup>
    </div>
  );
}

// Faixa que ocupa a linha inteira da grade, quebrando o ritmo de cards
function CatalogNote() {
  return (
    <aside className="col-span-full my-2 grid items-center gap-6 border-y border-line py-10 md:grid-cols-[1fr_auto]">
      <p className="font-display text-[28px] italic leading-tight md:text-[40px]">
        Peças pensadas para durar, <span className="not-italic">não para a próxima estação.</span>
      </p>
      <Link to="/ajuda#trocas" className="link text-sm">Primeira troca grátis →</Link>
    </aside>
  );
}

export default function Catalog() {
  const { products, categories, getBrand, getCategory } = useCatalog();
  const f = useFilters();
  const [drawer, setDrawer] = useState(false);

  const q = f.get('q');
  const category = categories.find((c) => c.slug === f.get('categoria'));
  const sort = SORTS[f.get('ordenar')] ? f.get('ordenar') : 'relevancia';
  const page = Math.max(1, Number(f.get('pagina')) || 1);

  // Base: busca + categoria (as facetas são calculadas a partir daqui).
  const base = useMemo(
    () =>
      products.filter(
        (p) => (!category || p.categoryId === category.id) && (!q || matchProduct(p, q, getBrand(p.brandId)?.name, getCategory(p.categoryId)?.name)),
      ),
    [products, category, q, getBrand, getCategory],
  );

  const facets = useMemo(() => {
    const cats = {};
    products.filter((p) => !q || matchProduct(p, q, getBrand(p.brandId)?.name, getCategory(p.categoryId)?.name)).forEach((p) => (cats[p.categoryId] = (cats[p.categoryId] || 0) + 1));
    const brands = {};
    const sizes = new Set();
    const colors = new Map();
    base.forEach((p) => {
      brands[p.brandId] = (brands[p.brandId] || 0) + 1;
      p.sizes.forEach((s) => s.size !== 'Único' && sizes.add(s.size));
      p.colors.forEach((c) => colors.set(c.name, c));
    });
    const order = ['PP', 'P', 'M', 'G', 'GG'];
    return {
      categories: cats,
      brands,
      sizes: [...sizes].sort((a, b) => (isNaN(a) || isNaN(b) ? order.indexOf(a) - order.indexOf(b) : a - b)),
      colors: [...colors.values()],
    };
  }, [base, products, q, getBrand, getCategory]);

  const filtered = useMemo(() => {
    const brandsSel = list(f.get('marca'));
    const sizesSel = list(f.get('tamanho'));
    const colorsSel = list(f.get('cor'));
    const min = Number(f.get('min')) || 0;
    const max = Number(f.get('max')) || Infinity;
    return base
      .filter(
        (p) =>
          (!brandsSel.length || brandsSel.includes(String(p.brandId))) &&
          (!sizesSel.length || p.sizes.some((s) => sizesSel.includes(s.size) && s.stock > 0)) &&
          (!colorsSel.length || p.colors.some((c) => colorsSel.includes(c.name))) &&
          p.price >= min &&
          p.price <= max &&
          (f.get('ofertas') !== '1' || p.listPrice) &&
          (f.get('estoque') !== '1' || totalStock(p) > 0),
      )
      .sort(SORTS[sort].fn);
  }, [base, f, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Chips de filtros ativos
  const chips = [
    q && { label: `Busca: “${q}”`, clear: { q: '' } },
    category && { label: category.name, clear: { categoria: '' } },
    ...list(f.get('marca')).map((id) => ({ label: getBrand(Number(id))?.name, clear: { marca: list(f.get('marca')).filter((x) => x !== id) } })),
    ...list(f.get('tamanho')).map((s) => ({ label: `Tam. ${s}`, clear: { tamanho: list(f.get('tamanho')).filter((x) => x !== s) } })),
    ...list(f.get('cor')).map((c) => ({ label: c, clear: { cor: list(f.get('cor')).filter((x) => x !== c) } })),
    (f.get('min') || f.get('max')) && { label: `${f.get('min') ? formatBRL(f.get('min')) : 'R$ 0'} – ${f.get('max') ? formatBRL(f.get('max')) : '∞'}`, clear: { min: '', max: '' } },
    f.get('ofertas') && { label: 'Ofertas', clear: { ofertas: '' } },
    f.get('estoque') && { label: 'Disponíveis', clear: { estoque: '' } },
  ].filter(Boolean);

  const title = q ? `Resultados para “${q}”` : f.get('ofertas') ? 'Ofertas' : category?.name || 'Todos os produtos';
  const activeCount = chips.length;

  return (
    <div className="container py-6 md:py-10">
      <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Produtos', to: category || q ? '/produtos' : undefined }, ...(category ? [{ label: category.name }] : [])]} />
      {/* Cabeçalho editorial: título grande em Bodoni e um filete separando da listagem */}
      <header className="mt-6 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
        <div>
          <p className="eyebrow">{q ? 'Busca' : f.get('ofertas') ? 'Seleção com desconto' : 'Coleção'}</p>
          <h1 className="mt-2 text-[40px] font-medium leading-none md:text-[64px]">{title}</h1>
          <p className="mt-4 text-sm text-ink-muted">
            {filtered.length} {filtered.length === 1 ? 'peça' : 'peças'}
            {category?.description ? <> · {category.description}</> : null}
          </p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <button onClick={() => setDrawer(true)} className="btn-outline flex-1 lg:hidden">
            <LuSlidersHorizontal className="h-4 w-4" /> Filtrar {activeCount > 0 && <span className="rounded-full bg-ink px-1.5 text-[10px] text-white">{activeCount}</span>}
          </button>
          <label className="relative flex-1 sm:flex-none">
            <span className="sr-only">Ordenar por</span>
            <select value={sort} onChange={(e) => f.update({ ordenar: e.target.value })} className="input h-11 cursor-pointer appearance-none pr-10 font-medium">
              {Object.entries(SORTS).map(([k, s]) => (
                <option key={k} value={k}>{s.label}</option>
              ))}
            </select>
            <LuChevronRight className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90" />
          </label>
        </div>
      </header>

      {chips.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {chips.map((c) => (
            <button key={c.label} onClick={() => f.update(c.clear)} className="chip">
              {c.label} <LuX className="h-3 w-3" />
            </button>
          ))}
          <Link to="/produtos" className="ml-1 text-xs font-semibold underline">Limpar tudo</Link>
        </div>
      )}

      <div className="mt-8 grid gap-12 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <Filters f={f} facets={facets} />
        </aside>

        <div>
          {current.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6">
              {current.map((p, i) => (
                <Fragment key={p.id}>
                  <ProductCard product={p} />
                  {/* Pausa editorial no meio da grade (só na 1ª página e com bastante produto) */}
                  {i === 5 && page === 1 && current.length > 9 && <CatalogNote />}
                </Fragment>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={LuSearchX}
              title="Nenhum produto encontrado"
              text="Tente remover alguns filtros ou buscar por outro termo."
              action={<Link to="/produtos" className="btn-primary">Ver todos os produtos</Link>}
            />
          )}

          {pages > 1 && (
            <nav className="mt-12 flex items-center justify-center gap-1" aria-label="Paginação">
              <button disabled={page === 1} onClick={() => f.update({ pagina: page - 1 }, false)} className="grid h-10 w-10 place-items-center rounded-[3px] hover:bg-surface disabled:opacity-30" aria-label="Página anterior">
                <LuChevronLeft className="h-5 w-5" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => { f.update({ pagina: n }, false); window.scrollTo({ top: 0 }); }} aria-current={n === page ? 'page' : undefined} className={`h-10 w-10 border-b-2 font-display text-lg transition ${n === page ? 'border-ink text-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}>
                  {n}
                </button>
              ))}
              <button disabled={page === pages} onClick={() => f.update({ pagina: page + 1 }, false)} className="grid h-10 w-10 place-items-center rounded-[3px] hover:bg-surface disabled:opacity-30" aria-label="Próxima página">
                <LuChevronRight className="h-5 w-5" />
              </button>
            </nav>
          )}
        </div>
      </div>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        side="left"
        title="Filtros"
        footer={<button onClick={() => setDrawer(false)} className="btn-primary w-full">Ver {filtered.length} produtos</button>}
      >
        <div className="p-5">
          <Filters f={f} facets={facets} />
        </div>
      </Drawer>
    </div>
  );
}
