import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { LuArrowLeft, LuRotateCcw, LuTruck } from 'react-icons/lu';
import { OrderItems, OrderTimeline, OrderTotals, PaymentInstructions, StatusBadge } from '../../components/OrderParts';
import { useOrders } from '../../context/OrdersContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { addBusinessDays, formatDate } from '../../lib/format';

export default function OrderDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { getOrder, statusOf, cancelOrder, requestReturn, confirmPayment } = useOrders();
  const { addItem, openDrawer } = useCart();
  const toast = useToast();
  const navigate = useNavigate();
  const [now] = useState(() => Date.now());
  const order = getOrder(id);
  if (!order || order.userId !== user.id) return <Navigate to="/minha-conta/pedidos" replace />;

  const status = statusOf(order);
  const delivered = order.history.find((h) => h.status === 'entregue');
  const canCancel = ['aguardando_pagamento', 'pago'].includes(status);
  const canReturn = status === 'entregue' && now - new Date(delivered.at) < 30 * 86400000;
  const eta = addBusinessDays(order.createdAt, (order.shipping.days || 0) + (order.payment.method === 'boleto' ? 2 : 0));

  const buyAgain = () => {
    let n = 0;
    order.items.forEach((i) => (n += addItem({ productId: i.productId, color: i.color, size: i.size, qty: i.qty })));
    if (n) openDrawer();
    else toast('Os itens deste pedido estão sem estoque', { type: 'error' });
  };

  return (
    <div className="space-y-4">
      <button onClick={() => navigate('/minha-conta/pedidos')} className="inline-flex items-center gap-1 text-sm font-semibold hover:underline">
        <LuArrowLeft className="h-4 w-4" /> Meus pedidos
      </button>

      <div className="card p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="flex-1 text-xl font-extrabold">Pedido {order.id}</h2>
          <StatusBadge status={status} />
        </div>
        <p className="mt-1 text-sm text-ink-muted">Realizado em {new Date(order.createdAt).toLocaleString('pt-BR')}</p>
        <div className="mt-6">
          <OrderTimeline history={order.history} />
        </div>
        {order.trackingCode && (
          <p className="mt-6 flex items-center gap-2 rounded-xl bg-surface px-4 py-3 text-sm">
            <LuTruck className="h-4 w-4" /> Código de rastreio: <b className="font-mono">{order.trackingCode}</b>
          </p>
        )}
        {!['cancelado', 'entregue', 'devolucao'].includes(status) && (
          <p className="mt-3 text-sm text-ink-muted">Previsão de entrega: <b className="text-ink">{formatDate(eta, { weekday: 'long', day: '2-digit', month: 'long' })}</b></p>
        )}
      </div>

      {status === 'aguardando_pagamento' && <PaymentInstructions order={order} onSimulate={() => confirmPayment(order.id)} />}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-sm font-bold">Endereço de entrega</h3>
          <p className="mt-2 text-sm text-ink-soft">
            {order.address.fullName}
            <br />
            {order.address.street}, {order.address.number} {order.address.complement && `- ${order.address.complement}`}
            <br />
            {order.address.neighborhood} · {order.address.city}/{order.address.state} · {order.address.cep}
          </p>
          <p className="mt-2 text-sm">{order.shipping.name} · {order.shipping.carrier}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-sm font-bold">Pagamento</h3>
          <p className="mt-2 text-sm text-ink-soft">
            {order.payment.method === 'pix' && 'Pix'}
            {order.payment.method === 'boleto' && 'Boleto bancário'}
            {order.payment.method === 'card' && `Cartão ${order.payment.brand} final ${order.payment.last4} em ${order.payment.installments}x`}
          </p>
          <div className="mt-4">
            <OrderTotals totals={order.totals} coupon={order.coupon} />
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="mb-2 text-sm font-bold">Itens</h3>
        <OrderItems items={order.items} />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={buyAgain} className="btn-primary"><LuRotateCcw className="h-4 w-4" /> Comprar novamente</button>
        {canCancel && (
          <button onClick={() => window.confirm('Deseja cancelar este pedido?') && (cancelOrder(order.id), toast('Pedido cancelado. O estorno é feito em até 7 dias.', { type: 'info' }))} className="btn-outline text-red-600">
            Cancelar pedido
          </button>
        )}
        {canReturn && (
          <button onClick={() => (requestReturn(order.id), toast('Solicitação registrada. Enviaremos a etiqueta por e-mail.'))} className="btn-outline">
            Solicitar troca/devolução
          </button>
        )}
        <Link to="/ajuda" className="btn-ghost">Preciso de ajuda</Link>
      </div>
    </div>
  );
}
