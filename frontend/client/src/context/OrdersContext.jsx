import { createContext, useContext, useEffect, useState } from 'react';
import usePersistentState from '../lib/usePersistentState';

/*
 * Pedidos simulados. O backend ainda não possui as entidades Order/OrderItem/Payment;
 * aqui o pedido avança de status automaticamente com o tempo para demonstrar
 * o acompanhamento (pago -> em separação -> enviado -> entregue).
 */

const OrdersContext = createContext(null);

export const ORDER_STATUS = {
  aguardando_pagamento: { label: 'Aguardando pagamento', tone: 'bg-amber-50 text-amber-700 ring-amber-200' },
  pago: { label: 'Pagamento aprovado', tone: 'bg-sky-50 text-sky-700 ring-sky-200' },
  em_separacao: { label: 'Em separação', tone: 'bg-violet-50 text-violet-700 ring-violet-200' },
  enviado: { label: 'Enviado', tone: 'bg-indigo-50 text-indigo-700 ring-indigo-200' },
  entregue: { label: 'Entregue', tone: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  cancelado: { label: 'Cancelado', tone: 'bg-zinc-100 text-zinc-600 ring-zinc-200' },
  devolucao: { label: 'Devolução solicitada', tone: 'bg-rose-50 text-rose-700 ring-rose-200' },
};

export const STATUS_FLOW = ['aguardando_pagamento', 'pago', 'em_separacao', 'enviado', 'entregue'];

// Minutos após o pagamento para cada etapa (acelerado para a demonstração).
const AUTO_STEPS = [
  ['em_separacao', 1],
  ['enviado', 3],
  ['entregue', 8],
];

const seedOrders = [
  {
    id: 'CS-2026-104237',
    userId: 1,
    createdAt: '2026-09-02T14:22:00.000Z',
    items: [
      { productId: 6, name: 'Camiseta Básica Algodão Pima', image: '1521572163474-6864f9cf17ab', color: 'Branco', size: 'M', qty: 2, unitPrice: 79.9 },
      { productId: 5, name: 'Calça Jeans Slim Escura', image: '1542272604-787c3835535d', color: 'Azul escuro', size: '40', qty: 1, unitPrice: 199.9 },
    ],
    address: { fullName: 'Cliente Demo', street: 'Avenida Universitária', number: '1310', complement: 'Bloco B', neighborhood: 'Ininga', city: 'Teresina', state: 'PI', cep: '64049-550' },
    shipping: { name: 'Econômica', carrier: 'Correios PAC', price: 0, days: 12 },
    payment: { method: 'card', brand: 'Visa', last4: '1111', installments: 3 },
    totals: { subtotal: 359.7, couponDiscount: 0, pixDiscount: 0, shipping: 0, total: 359.7 },
    coupon: null,
    trackingCode: 'QB284719305BR',
    history: [
      { status: 'aguardando_pagamento', at: '2026-09-02T14:22:00.000Z' },
      { status: 'pago', at: '2026-09-02T14:22:05.000Z' },
      { status: 'em_separacao', at: '2026-09-03T09:10:00.000Z' },
      { status: 'enviado', at: '2026-09-04T16:45:00.000Z' },
      { status: 'entregue', at: '2026-09-11T11:30:00.000Z' },
    ],
  },
];

const currentStatus = (o) => o.history[o.history.length - 1].status;

/** Avança pedidos pagos conforme o tempo decorrido. */
const progress = (o, now) => {
  const status = currentStatus(o);
  if (['aguardando_pagamento', 'cancelado', 'devolucao', 'entregue'].includes(status)) return o;
  const paidAt = new Date(o.history.find((h) => h.status === 'pago').at).getTime();
  const history = [...o.history];
  for (const [step, minutes] of AUTO_STEPS) {
    const at = paidAt + minutes * 60000;
    if (now >= at && !history.some((h) => h.status === step)) history.push({ status: step, at: new Date(at).toISOString() });
  }
  if (history.length === o.history.length) return o;
  const shipped = history.some((h) => h.status === 'enviado');
  return { ...o, history, trackingCode: shipped ? o.trackingCode || `QB${Math.floor(Math.random() * 1e9)}BR` : o.trackingCode };
};

export function OrdersProvider({ children }) {
  const [orders, setOrders] = usePersistentState('orders:v1', seedOrders);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 20000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setOrders((list) => {
      const next = list.map((o) => progress(o, now));
      return next.some((o, i) => o !== list[i]) ? next : list;
    });
  }, [now, setOrders]);

  const pushStatus = (id, status) =>
    setOrders((list) =>
      list.map((o) => (o.id === id ? { ...o, history: [...o.history, { status, at: new Date().toISOString() }] } : o)),
    );

  const createOrder = (data) => {
    const id = `CS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900000) + 100000)}`;
    const createdAt = new Date().toISOString();
    const history = [{ status: 'aguardando_pagamento', at: createdAt }];
    if (data.payment.method === 'card') history.push({ status: 'pago', at: createdAt });
    const order = { ...data, id, createdAt, history, trackingCode: null };
    setOrders((list) => [order, ...list]);
    return order;
  };

  const ordersOf = (userId) => orders.filter((o) => o.userId === userId);
  const getOrder = (id) => orders.find((o) => o.id === id);

  return (
    <OrdersContext.Provider
      value={{
        orders,
        ordersOf,
        getOrder,
        createOrder,
        confirmPayment: (id) => pushStatus(id, 'pago'),
        cancelOrder: (id) => pushStatus(id, 'cancelado'),
        requestReturn: (id) => pushStatus(id, 'devolucao'),
        statusOf: currentStatus,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);
