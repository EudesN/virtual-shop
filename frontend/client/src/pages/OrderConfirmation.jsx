import { Link, Navigate, useParams } from 'react-router-dom';
import { LuCircleCheck } from 'react-icons/lu';
import { OrderItems, OrderTotals, PaymentInstructions, StatusBadge } from '../components/OrderParts';
import { useOrders } from '../context/OrdersContext';
import { useAuth } from '../context/AuthContext';
import { addBusinessDays } from '../lib/format';

export default function OrderConfirmation() {
  const { id } = useParams();
  const { getOrder, statusOf, confirmPayment } = useOrders();
  const { user } = useAuth();
  const order = getOrder(id);
  if (!order || order.userId !== user.id) return <Navigate to="/minha-conta/pedidos" replace />;

  const status = statusOf(order);
  const awaiting = status === 'aguardando_pagamento';
  const eta = addBusinessDays(order.createdAt, (order.shipping.days || 0) + (order.payment.method === 'boleto' ? 2 : 0));

  return (
    <div className="container max-w-3xl py-10">
      <div className="text-center">
        <LuCircleCheck className="mx-auto h-14 w-14 text-pix" />
        <h1 className="mt-4 text-3xl font-semibold">{awaiting ? 'Pedido recebido!' : 'Pedido confirmado!'}</h1>
        <p className="mt-2 text-ink-muted">
          Obrigado, {user.name.split(' ')[0]}! Enviamos os detalhes para <b className="text-ink">{user.email}</b>.
        </p>
        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
          Pedido <b>{order.id}</b> <StatusBadge status={status} />
        </div>
      </div>

      {awaiting && (
        <div className="mt-8">
          <PaymentInstructions order={order} onSimulate={() => confirmPayment(order.id)} />
        </div>
      )}

      <div className="card mt-8 grid gap-6 p-6 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-bold">Entrega</h2>
          <p className="mt-2 text-sm text-ink-soft">
            {order.address.fullName}
            <br />
            {order.address.street}, {order.address.number} {order.address.complement && `- ${order.address.complement}`}
            <br />
            {order.address.neighborhood}, {order.address.city}/{order.address.state}
          </p>
          <p className="mt-2 text-sm">
            {order.shipping.name} · previsão <b>{eta.toLocaleDateString('pt-BR')}</b>
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold">Pagamento</h2>
          <p className="mt-2 text-sm text-ink-soft">
            {order.payment.method === 'pix' && 'Pix'}
            {order.payment.method === 'boleto' && 'Boleto bancário'}
            {order.payment.method === 'card' && `${order.payment.brand} final ${order.payment.last4} · ${order.payment.installments}x`}
          </p>
        </div>
      </div>

      <div className="card mt-4 p-6">
        <OrderItems items={order.items} />
        <div className="mt-4 border-t border-line pt-4">
          <OrderTotals totals={order.totals} coupon={order.coupon} />
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to={`/minha-conta/pedidos/${order.id}`} className="btn-primary btn-lg">Acompanhar pedido</Link>
        <Link to="/produtos" className="btn-outline btn-lg">Continuar comprando</Link>
      </div>
    </div>
  );
}
