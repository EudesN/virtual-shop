import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { LuClock, LuSearch, LuTrendingUp, LuX } from 'react-icons/lu';
import { useCatalog } from '../../context/CatalogContext';
import usePersistentState from '../../lib/usePersistentState';
import { img } from '../../data/catalog';
import { formatBRL } from '../../lib/format';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const matchProduct = (p, q, brandName = '', categoryName = '') => {
  const hay = normalize(`${p.name} ${brandName} ${categoryName} ${p.colors.map((c) => c.name).join(' ')}`);
  return normalize(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => hay.includes(term));
};

const POPULAR = ['tênis', 'jeans', 'vestido', 'moletom', 'camiseta'];

export default function SearchBox({ autoFocus = false, onDone }) {
  const { products, getBrand, getCategory } = useCatalog();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = usePersistentState('search:recent', []);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    const fn = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const results = useMemo(() => {
    if (q.trim().length < 2) return [];
    return products
      .filter((p) => matchProduct(p, q, getBrand(p.brandId)?.name, getCategory(p.categoryId)?.name))
      .slice(0, 6);
  }, [q, products, getBrand, getCategory]);

  const submit = (term = q) => {
    const t = term.trim();
    if (!t) return;
    setRecent((r) => [t, ...r.filter((x) => x !== t)].slice(0, 5));
    setOpen(false);
    setQ(t);
    onDone?.();
    navigate(`/produtos?q=${encodeURIComponent(t)}`);
  };

  return (
    <div ref={ref} className="relative w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="relative"
      >
        <LuSearch className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-muted" />
        <input
          type="search"
          value={q}
          autoFocus={autoFocus}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          placeholder="Buscar produtos, marcas e categorias"
          aria-label="Buscar produtos"
          className="h-11 w-full rounded-full border border-transparent bg-surface pl-11 pr-10 text-sm outline-none transition placeholder:text-ink-muted focus:border-ink focus:bg-white [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-line">
            <LuX className="h-4 w-4" />
          </button>
        )}
      </form>

      {open && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-40 animate-fade-in overflow-hidden rounded-2xl border border-line bg-white shadow-pop">
          {q.trim().length >= 2 ? (
            results.length ? (
              <ul>
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/produto/${p.id}`}
                      onClick={() => {
                        setOpen(false);
                        onDone?.();
                      }}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface"
                    >
                      <img src={img(p.images[0], 120)} alt="" className="h-12 w-10 rounded-lg object-cover" />
                      <span className="min-w-0 flex-1 truncate text-sm">{p.name}</span>
                      <span className="text-sm font-bold">{formatBRL(p.price)}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <button onClick={() => submit()} className="w-full border-t border-line px-4 py-3 text-left text-sm font-semibold hover:bg-surface">
                    Ver todos os resultados para “{q}”
                  </button>
                </li>
              </ul>
            ) : (
              <p className="px-4 py-6 text-center text-sm text-ink-muted">Nenhum produto encontrado para “{q}”.</p>
            )
          ) : (
            <div className="space-y-4 p-4">
              {recent.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-ink-muted">
                    Buscas recentes
                    <button onClick={() => setRecent([])} className="hover:text-ink">Limpar</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((t) => (
                      <button key={t} onClick={() => submit(t)} className="chip">
                        <LuClock className="h-3 w-3" /> {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <div className="mb-2 text-xs font-semibold text-ink-muted">Mais buscados</div>
                <div className="flex flex-wrap gap-2">
                  {POPULAR.map((t) => (
                    <button key={t} onClick={() => submit(t)} className="chip">
                      <LuTrendingUp className="h-3 w-3" /> {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
