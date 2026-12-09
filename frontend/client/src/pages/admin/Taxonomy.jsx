import { useState } from 'react';
import { LuCheck, LuPencil, LuTrash2, LuX } from 'react-icons/lu';
import { useCatalog } from '../../context/CatalogContext';
import { useToast } from '../../context/ToastContext';
import { slugify } from '../../lib/format';

/** CRUD de Categorias e Marcas (espelha /api/category e /api/brand). */
export default function Taxonomy({ kind }) {
  const { categories, brands, allProducts, saveTaxonomy, deleteTaxonomy } = useCatalog();
  const toast = useToast();
  const items = kind === 'category' ? categories : brands;
  const field = kind === 'category' ? 'categoryId' : 'brandId';
  const title = kind === 'category' ? 'Categorias' : 'Marcas';
  const [name, setName] = useState('');
  const [edit, setEdit] = useState({ id: null, name: '' });

  const usage = (id) => allProducts.filter((p) => p[field] === id).length;
  const withSlug = (item) => (kind === 'category' ? { ...item, slug: slugify(item.name) } : item);

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          saveTaxonomy(kind, withSlug({ name: name.trim() }));
          setName('');
          toast(`${kind === 'category' ? 'Categoria' : 'Marca'} criada`);
        }}
        className="mb-4 flex gap-2"
      >
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={`Nova ${kind === 'category' ? 'categoria' : 'marca'}`} className="input" />
        <button className="btn-primary shrink-0">Adicionar</button>
      </form>
      <ul className="card divide-y divide-line">
        {items.map((it) => (
          <li key={it.id} className="flex items-center gap-3 px-4 py-3 text-sm">
            <span className="w-8 text-xs text-ink-muted">#{it.id}</span>
            {edit.id === it.id ? (
              <>
                <input autoFocus value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} className="input h-9 flex-1" />
                <button aria-label="Salvar" onClick={() => { saveTaxonomy(kind, withSlug({ ...it, name: edit.name })); setEdit({ id: null }); }} className="rounded-full p-2 hover:bg-surface"><LuCheck className="h-4 w-4" /></button>
                <button aria-label="Cancelar" onClick={() => setEdit({ id: null })} className="rounded-full p-2 hover:bg-surface"><LuX className="h-4 w-4" /></button>
              </>
            ) : (
              <>
                <span className="flex-1 font-medium">{it.name}</span>
                <span className="text-xs text-ink-muted">{usage(it.id)} produtos</span>
                <button aria-label="Editar" onClick={() => setEdit({ id: it.id, name: it.name })} className="rounded-full p-2 hover:bg-surface"><LuPencil className="h-4 w-4" /></button>
                <button
                  aria-label="Excluir"
                  onClick={() => {
                    if (usage(it.id)) return toast('Existem produtos vinculados. Remova-os ou altere antes de excluir.', { type: 'error' });
                    if (window.confirm(`Excluir "${it.name}"?`)) deleteTaxonomy(kind, it.id);
                  }}
                  className="rounded-full p-2 text-red-600 hover:bg-red-50"
                >
                  <LuTrash2 className="h-4 w-4" />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
