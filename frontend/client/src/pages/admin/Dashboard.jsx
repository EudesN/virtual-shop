import { Link } from 'react-router-dom';
import { StatusBadge } from '../../components/OrderParts';
import { totalStock, useCatalog } from '../../context/CatalogContext';
import { useOrders } from '../../context/OrdersContext';
import { img } from '../../data/catalog';
import { formatBRL, formatDate } from '../../lib/format';

export default function Dashboard() {
  const { allProducts, categories, brands } = useCatalog();
  const { orders, statusOf } = useOrders();
  const valid = orders.filter((o) => !['cancelado', 'aguardando_pagamento'].includes(statusOf(o)));
  const revenue = valid.reduce((s, o) => s + o.totals.total, 0);
  const lowStock = allProducts.filter((p) => totalStock(p) <= 5).sort((a, b) => totalStock(a) - totalStock(b));

  const kpis = [
    ['Faturamento', formatBRL(revenue)],
    ['Pedidos pagos', valid.length],
    ['Ticket médio', formatBRL(valid.length ? revenue / valid.length : 0)],
    ['Produtos ativos', `${allProducts.filter((p) => p.active).length} / ${allProducts.length}`],
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Visão geral</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(([k, v]) => (
          <div key={k} className="card p-5">
            <p className="text-xs text-ink-muted">{k}</p>
            <p className="mt-1 text-2xl font-extrabold">{v}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-4 font-bold">Pedidos recentes</h2>
          <ul className="divide-y divide-line text-sm">
            {orders.slice(0, 8).map((o) => (
              <li key={o.id} className="flex items-center gap-3 py-3">
                <span className="flex-1">
                  <b>{o.id}</b>
                  <span className="block text-xs text-ink-muted">{formatDate(o.createdAt)} · {o.address.city}/{o.address.state}</span>
                </span>
                <StatusBadge status={statusOf(o)} />
                <b className="w-24 text-right">{formatBRL(o.totals.total)}</b>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold">Estoque baixo</h2>
            <Link to="/admin/produtos" className="text-xs font-semibold underline">Gerenciar</Link>
          </div>
          <ul className="divide-y divide-line text-sm">
            {lowStock.slice(0, 8).map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-2.5">
                {p.images[0] && <img src={img(p.images[0], 80)} alt="" className="h-10 w-8 rounded object-cover" />}
                <span className="flex-1 truncate">{p.name}</span>
                <span className={`badge ${totalStock(p) === 0 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'}`}>{totalStock(p)} un.</span>
              </li>
            ))}
            {!lowStock.length && <li className="py-6 text-center text-ink-muted">Tudo certo com o estoque.</li>}
          </ul>
        </section>
      </div>

      <p className="text-xs text-ink-muted">{categories.length} categorias · {brands.length} marcas cadastradas.</p>
    </div>
  );
}
