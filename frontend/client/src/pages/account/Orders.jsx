import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuChevronRight, LuPackage } from 'react-icons/lu';
import { EmptyState } from '../../components/ui';
import { StatusBadge } from '../../components/OrderParts';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrdersContext';
import { img } from '../../data/catalog';
import { formatBRL, formatDate } from '../../lib/format';

const FILTERS = {
  todos: () => true,
  andamento: (s) => ['aguardando_pagamento', 'pago', 'em_separacao', 'enviado'].includes(s),
  entregues: (s) => s === 'entregue',
  cancelados: (s) => s === 'cancelado' || s === 'devolucao',
};

export default function Orders() {
  const { user } = useAuth();
  const { ordersOf, statusOf } = useOrders();
  const [filter, setFilter] = useState('todos');
  const orders = ordersOf(user.id).filter((o) => FILTERS[filter](statusOf(o)));

  return (
    <div>
      <h2 className="mb-4 text-xl font-extrabold">Meus pedidos</h2>
      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {[['todos', 'Todos'], ['andamento', 'Em andamento'], ['entregues', 'Entregues'], ['cancelados', 'Cancelados']].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} className={`chip shrink-0 ${filter === k ? 'chip-active' : ''}`}>{l}</button>
        ))}
      </div>
      {orders.length === 0 ? (
        <EmptyState icon={LuPackage} title="Nenhum pedido por aqui" text="Quando você fizer uma compra, ela aparece nesta lista." action={<Link to="/produtos" className="btn-primary">Ir às compras</Link>} />
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.id}>
              <Link to={`/minha-conta/pedidos/${o.id}`} className="card flex flex-wrap items-center gap-4 p-5 transition hover:border-ink">
                <div className="flex -space-x-3">
                  {o.items.slice(0, 3).map((i, idx) => (
                    <img key={idx} src={img(i.image, 120)} alt="" className="h-14 w-11 rounded-lg border-2 border-white object-cover" />
                  ))}
                </div>
                <div className="min-w-[140px] flex-1">
                  <p className="font-bold">{o.id}</p>
                  <p className="text-xs text-ink-muted">
                    {formatDate(o.createdAt)} · {o.items.reduce((s, i) => s + i.qty, 0)} itens
                  </p>
                </div>
                <StatusBadge status={statusOf(o)} />
                <span className="w-28 text-right font-bold">{formatBRL(o.totals.total)}</span>
                <LuChevronRight className="h-5 w-5 text-ink-muted" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
