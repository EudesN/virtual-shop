import { useState } from 'react';
import { LuPencil, LuPlus, LuTrash2 } from 'react-icons/lu';
import { Field, Modal } from '../../components/ui';
import { totalStock, useCatalog } from '../../context/CatalogContext';
import { useToast } from '../../context/ToastContext';
import { img } from '../../data/catalog';
import { formatBRL } from '../../lib/format';

const blank = { name: '', description: '', price: '', listPrice: '', costValue: '', categoryId: '', brandId: '', images: '', sizes: 'P:5, M:5, G:5', colors: '', active: true };

const toForm = (p) => ({
  ...p,
  listPrice: p.listPrice ?? '',
  images: p.images.join('\n'),
  sizes: p.sizes.map((s) => `${s.size}:${s.stock}`).join(', '),
  colors: p.colors.map((c) => `${c.name}:${c.hex}`).join(', '),
});

const fromForm = (f) => ({
  ...f,
  price: Number(f.price),
  listPrice: f.listPrice ? Number(f.listPrice) : null,
  costValue: Number(f.costValue) || 0,
  categoryId: Number(f.categoryId),
  brandId: Number(f.brandId),
  images: f.images.split(/\s+/).filter(Boolean),
  sizes: f.sizes.split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
    const [size, stock] = s.split(':');
    return { size: size.trim(), stock: Number(stock) || 0 };
  }),
  colors: f.colors.split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
    const [name, hex] = s.split(':');
    return { name: name.trim(), hex: (hex || '#999999').trim() };
  }),
  details: f.details || [],
});

export default function Products() {
  const { allProducts, categories, brands, getCategory, getBrand, saveProduct, deleteProduct, resetDemo } = useCatalog();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  const list = allProducts.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  const set = (k, v) => setEditing((e) => ({ ...e, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (editing.name.trim().length < 3) errs.name = 'Obrigatório';
    if (!(Number(editing.price) > 0)) errs.price = 'Preço inválido';
    if (editing.listPrice && Number(editing.listPrice) <= Number(editing.price)) errs.listPrice = 'Deve ser maior que o preço de venda';
    if (!editing.categoryId) errs.categoryId = 'Selecione';
    if (!editing.brandId) errs.brandId = 'Selecione';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    saveProduct(fromForm(editing));
    setEditing(null);
    toast('Produto salvo');
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="flex-1 text-2xl font-semibold">Produtos</h1>
        <button onClick={() => window.confirm('Restaurar o catálogo de demonstração?') && resetDemo()} className="btn-ghost btn-sm">Restaurar demo</button>
        <button onClick={() => { setErrors({}); setEditing(blank); }} className="btn-primary btn-sm"><LuPlus className="h-4 w-4" /> Novo produto</button>
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar produto…" className="input mb-4 max-w-sm" />

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="border-b border-line text-left text-xs text-ink-muted">
            <tr>
              <th className="p-4">Produto</th><th>Categoria</th><th>Marca</th><th>Custo</th><th>Venda</th><th>Estoque</th><th>Status</th><th />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.map((p) => (
              <tr key={p.id}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {p.images[0] ? <img src={img(p.images[0], 80)} alt="" className="h-12 w-10 rounded-lg object-cover" /> : <span className="h-12 w-10 rounded-lg bg-surface" />}
                    <span className="max-w-[220px] font-medium">{p.name}</span>
                  </div>
                </td>
                <td>{getCategory(p.categoryId)?.name}</td>
                <td>{getBrand(p.brandId)?.name}</td>
                <td className="text-ink-muted">{formatBRL(p.costValue)}</td>
                <td className="font-semibold">{formatBRL(p.price)}</td>
                <td><span className={totalStock(p) <= 5 ? 'font-bold text-amber-700' : ''}>{totalStock(p)}</span></td>
                <td>
                  <button onClick={() => saveProduct({ ...p, active: !p.active })} className={`badge ${p.active ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-500'}`}>
                    {p.active ? 'Ativo' : 'Inativo'}
                  </button>
                </td>
                <td className="pr-4 text-right">
                  <button onClick={() => { setErrors({}); setEditing(toForm(p)); }} aria-label="Editar" className="rounded-full p-2 hover:bg-surface"><LuPencil className="h-4 w-4" /></button>
                  <button onClick={() => window.confirm(`Excluir "${p.name}"?`) && deleteProduct(p.id)} aria-label="Excluir" className="rounded-full p-2 text-red-600 hover:bg-red-50"><LuTrash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Editar produto' : 'Novo produto'} width="max-w-2xl">
        {editing && (
          <form onSubmit={submit} className="grid grid-cols-6 gap-4" noValidate>
            <Field label="Nome (shortDescription)" error={errors.name} className="col-span-6">
              <input value={editing.name} onChange={(e) => set('name', e.target.value)} className="input" />
            </Field>
            <Field label="Descrição (detailedDescription)" className="col-span-6">
              <textarea rows={3} value={editing.description} onChange={(e) => set('description', e.target.value)} className="input h-auto py-3" />
            </Field>
            <Field label="Custo (costValue)" className="col-span-2">
              <input type="number" step="0.01" value={editing.costValue} onChange={(e) => set('costValue', e.target.value)} className="input" />
            </Field>
            <Field label="Venda (saleValue)" error={errors.price} className="col-span-2">
              <input type="number" step="0.01" value={editing.price} onChange={(e) => set('price', e.target.value)} className="input" />
            </Field>
            <Field label="Preço “de”" error={errors.listPrice} hint="Opcional" className="col-span-2">
              <input type="number" step="0.01" value={editing.listPrice} onChange={(e) => set('listPrice', e.target.value)} className="input" />
            </Field>
            <Field label="Categoria" error={errors.categoryId} className="col-span-3">
              <select value={editing.categoryId} onChange={(e) => set('categoryId', e.target.value)} className="input">
                <option value="">Selecione</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Marca" error={errors.brandId} className="col-span-3">
              <select value={editing.brandId} onChange={(e) => set('brandId', e.target.value)} className="input">
                <option value="">Selecione</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </Field>
            <Field label="Tamanhos e estoque" hint="Formato TAM:QTD separados por vírgula (ex.: P:5, M:3)" className="col-span-6">
              <input value={editing.sizes} onChange={(e) => set('sizes', e.target.value)} className="input" />
            </Field>
            <Field label="Cores" hint="Formato Nome:#hex separados por vírgula" className="col-span-6">
              <input value={editing.colors} onChange={(e) => set('colors', e.target.value)} className="input" />
            </Field>
            <Field label="Imagens" hint="Uma URL por linha" className="col-span-6">
              <textarea rows={2} value={editing.images} onChange={(e) => set('images', e.target.value)} className="input h-auto py-3 font-mono text-xs" />
            </Field>
            <div className="col-span-6 flex gap-2">
              <button className="btn-primary">Salvar</button>
              <button type="button" onClick={() => setEditing(null)} className="btn-ghost">Cancelar</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
