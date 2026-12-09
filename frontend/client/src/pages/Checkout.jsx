import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { LuArrowLeft, LuBarcode, LuCheck, LuCreditCard, LuLock, LuMapPin, LuPencil, LuPlus, LuQrCode, LuShieldCheck } from 'react-icons/lu';
import AddressForm from '../components/AddressForm';
import Logo from '../components/Logo';
import OrderSummary, { CouponForm } from '../components/OrderSummary';
import { Field, Spinner } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useCatalog } from '../context/CatalogContext';
import { useOrders } from '../context/OrdersContext';
import { useToast } from '../context/ToastContext';
import { img } from '../data/catalog';
import { cardBrand, formatBRL, installments, masks, MIN_INSTALLMENT, validators } from '../lib/format';

function Step({ n, title, done, active, summary, onEdit, children }) {
  return (
    <section className={`card p-5 md:p-6 ${active ? 'ring-1 ring-ink' : ''}`}>
      <div className="flex items-center gap-3">
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${done ? 'bg-pix text-white' : active ? 'bg-ink text-white' : 'bg-surface text-ink-muted'}`}>
          {done ? <LuCheck className="h-4 w-4" /> : n}
        </span>
        <h2 className={`flex-1 font-bold ${!active && !done ? 'text-ink-muted' : ''}`}>{title}</h2>
        {done && !active && onEdit && (
          <button onClick={onEdit} className="inline-flex items-center gap-1 text-xs font-semibold hover:underline">
            <LuPencil className="h-3 w-3" /> Alterar
          </button>
        )}
      </div>
      {done && !active && summary && <div className="mt-3 pl-10 text-sm text-ink-soft">{summary}</div>}
      {active && <div className="mt-5">{children}</div>}
    </section>
  );
}

const fmtAddress = (a) => `${a.street}, ${a.number}${a.complement ? ` - ${a.complement}` : ''} · ${a.neighborhood}, ${a.city}/${a.state} · CEP ${a.cep}`;

export default function Checkout() {
  const { user, saveAddress, addPoints } = useAuth();
  const cart = useCart();
  const { decrementStock } = useCatalog();
  const { createOrder } = useOrders();
  const toast = useToast();
  const navigate = useNavigate();

  const addresses = user.addresses;
  const [addressId, setAddressId] = useState(() => (addresses.find((a) => a.isDefault) || addresses[0])?.id);
  const [newAddress, setNewAddress] = useState(addresses.length === 0);
  const [step, setStep] = useState(addressId ? 2 : 1);
  const [method, setMethod] = useState('pix');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '', installments: 1 });
  const [cardErrors, setCardErrors] = useState({});
  const [placing, setPlacing] = useState(false);

  const address = addresses.find((a) => a.id === addressId);

  // O frete depende do CEP do endereço escolhido.
  useEffect(() => {
    if (address) cart.setCep(address.cep);
  }, [address?.cep]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!cart.items.length && !placing) return <Navigate to="/carrinho" replace />;

  const { totals } = cart;
  const maxInst = installments(totals.total).count;

  const validateCard = () => {
    const e = {};
    if (!validators.card(card.number)) e.number = 'Número de cartão inválido';
    if (card.name.trim().split(' ').length < 2) e.name = 'Nome como impresso no cartão';
    if (!validators.expiry(card.expiry)) e.expiry = 'Validade inválida';
    if (card.cvv.length < 3) e.cvv = 'CVV inválido';
    setCardErrors(e);
    return !Object.keys(e).length;
  };

  const placeOrder = () => {
    if (method === 'card' && !validateCard()) return;
    const outOfStock = cart.items.find((i) => i.qty > i.stock);
    if (outOfStock) return toast(`"${outOfStock.product.name}" não tem estoque suficiente`, { type: 'error' });

    setPlacing(true);
    setTimeout(() => {
      const pixDiscount = method === 'pix' ? totals.total - totals.pixTotal : 0;
      const order = createOrder({
        userId: user.id,
        items: cart.items.map((i) => ({ productId: i.productId, name: i.product.name, image: i.product.images[0], color: i.color, size: i.size, qty: i.qty, unitPrice: i.unitPrice })),
        address,
        shipping: { name: cart.shipping.name, carrier: cart.shipping.carrier, price: cart.shipping.price, days: cart.shipping.days },
        payment:
          method === 'card'
            ? { method, brand: cardBrand(card.number), last4: masks.digits(card.number).slice(-4), installments: Number(card.installments) }
            : { method },
        coupon: cart.coupon?.code || null,
        totals: {
          subtotal: totals.subtotal,
          couponDiscount: totals.couponDiscount,
          pixDiscount,
          shipping: totals.shipping,
          total: totals.total - pixDiscount,
        },
      });
      decrementStock(cart.items);
      addPoints(Math.floor(order.totals.total));
      cart.clear();
      navigate(`/pedido/${order.id}/confirmacao`, { replace: true });
    }, 900);
  };

  const methods = [
    { id: 'pix', label: 'Pix', icon: LuQrCode, hint: '5% OFF · aprovação imediata' },
    { id: 'card', label: 'Cartão de crédito', icon: LuCreditCard, hint: `Até ${maxInst}x sem juros` },
    { id: 'boleto', label: 'Boleto', icon: LuBarcode, hint: 'Compensação em até 2 dias úteis' },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-line bg-white">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/carrinho" className="inline-flex items-center gap-2 text-sm font-semibold">
            <LuArrowLeft className="h-4 w-4" /> <span className="max-sm:hidden">Voltar ao carrinho</span>
          </Link>
          <Logo />
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pix">
            <LuLock className="h-4 w-4" /> <span className="max-sm:hidden">Compra 100% segura</span>
          </span>
        </div>
      </header>

      <div className="container grid gap-6 py-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-4">
          <Step n={1} title="Endereço de entrega" active={step === 1} done={!!address && step > 1} onEdit={() => setStep(1)} summary={address && <><b>{address.fullName}</b><br />{fmtAddress(address)}</>}>
            {!newAddress && (
              <div className="space-y-3">
                {addresses.map((a) => (
                  <label key={a.id} className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${addressId === a.id ? 'border-ink bg-surface' : 'border-line hover:border-ink-muted'}`}>
                    <input type="radio" name="address" checked={addressId === a.id} onChange={() => setAddressId(a.id)} className="mt-1 accent-ink" />
                    <span className="text-sm">
                      <span className="flex items-center gap-2 font-bold">
                        <LuMapPin className="h-4 w-4" /> {a.tag}
                        {a.isDefault && <span className="badge bg-ink/5 text-ink-muted">Principal</span>}
                      </span>
                      <span className="mt-1 block text-ink-soft">{a.fullName} · {a.phone}</span>
                      <span className="block text-ink-muted">{fmtAddress(a)}</span>
                    </span>
                  </label>
                ))}
                <button onClick={() => setNewAddress(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-line p-4 text-sm font-semibold hover:border-ink">
                  <LuPlus className="h-4 w-4" /> Adicionar novo endereço
                </button>
                <button disabled={!address} onClick={() => setStep(2)} className="btn-primary btn-lg mt-2 w-full sm:w-auto">Continuar</button>
              </div>
            )}
            {newAddress && (
              <AddressForm
                defaults={{ fullName: user.name, phone: user.phone, isDefault: addresses.length === 0 }}
                submitLabel="Salvar e continuar"
                onCancel={addresses.length ? () => setNewAddress(false) : undefined}
                onSubmit={(a) => {
                  setAddressId(saveAddress({ ...a, id: undefined }));
                  setNewAddress(false);
                  setStep(2);
                }}
              />
            )}
          </Step>

          <Step n={2} title="Forma de entrega" active={step === 2} done={step > 2} onEdit={() => setStep(2)} summary={cart.shipping && `${cart.shipping.name} (${cart.shipping.carrier}) · chega ${cart.shipping.eta} · ${cart.shipping.price === 0 ? 'Grátis' : formatBRL(cart.shipping.price)}`}>
            <ul className="space-y-3">
              {cart.shippingOptions.map((o) => (
                <li key={o.id}>
                  <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm transition ${cart.shipping?.id === o.id ? 'border-ink bg-surface' : 'border-line hover:border-ink-muted'}`}>
                    <input type="radio" name="ship" checked={cart.shipping?.id === o.id} onChange={() => cart.setShippingId(o.id)} className="accent-ink" />
                    <span className="flex-1">
                      <b>{o.name}</b> <span className="text-ink-muted">· {o.carrier}</span>
                      <span className="block text-xs text-ink-muted">Chega {o.eta}</span>
                    </span>
                    <b className={o.price === 0 ? 'text-pix' : ''}>{o.price === 0 ? 'Grátis' : formatBRL(o.price)}</b>
                  </label>
                </li>
              ))}
            </ul>
            <button disabled={!cart.shipping} onClick={() => setStep(3)} className="btn-primary btn-lg mt-5 w-full sm:w-auto">Continuar para pagamento</button>
          </Step>

          <Step n={3} title="Pagamento" active={step === 3} done={false}>
            <div className="grid gap-3 sm:grid-cols-3">
              {methods.map(({ id, label, icon: Icon, hint }) => (
                <button key={id} onClick={() => setMethod(id)} aria-pressed={method === id} className={`rounded-2xl border p-4 text-left transition ${method === id ? 'border-ink bg-surface' : 'border-line hover:border-ink-muted'}`}>
                  <Icon className="h-5 w-5" />
                  <span className="mt-2 block text-sm font-bold">{label}</span>
                  <span className="block text-xs text-ink-muted">{hint}</span>
                </button>
              ))}
            </div>

            <div className="mt-6">
              {method === 'pix' && (
                <div className="rounded-2xl bg-pix/10 p-5 text-sm text-pix">
                  <p className="font-bold">Pague {formatBRL(totals.pixTotal)} com Pix</p>
                  <p className="mt-1">O QR Code e o código copia-e-cola aparecem após finalizar o pedido. O pagamento é confirmado em segundos e o código expira em 30 minutos.</p>
                </div>
              )}
              {method === 'boleto' && (
                <div className="rounded-2xl bg-surface p-5 text-sm">
                  <p className="font-bold">Boleto de {formatBRL(totals.total)}</p>
                  <p className="mt-1 text-ink-muted">Vencimento em 3 dias úteis. O prazo de entrega começa a contar após a compensação (até 2 dias úteis).</p>
                </div>
              )}
              {method === 'card' && (
                <div className="grid grid-cols-6 gap-4">
                  <Field label="Número do cartão" error={cardErrors.number} className="col-span-6">
                    <div className="relative">
                      <input value={card.number} onChange={(e) => setCard({ ...card, number: masks.card(e.target.value) })} inputMode="numeric" autoComplete="cc-number" placeholder="0000 0000 0000 0000" className={`input pr-24 ${cardErrors.number ? 'input-error' : ''}`} />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-muted">{cardBrand(card.number)}</span>
                    </div>
                  </Field>
                  <Field label="Nome impresso no cartão" error={cardErrors.name} className="col-span-6">
                    <input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value.toUpperCase() })} autoComplete="cc-name" className={`input ${cardErrors.name ? 'input-error' : ''}`} />
                  </Field>
                  <Field label="Validade" error={cardErrors.expiry} className="col-span-3">
                    <input value={card.expiry} onChange={(e) => setCard({ ...card, expiry: masks.expiry(e.target.value) })} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" className={`input ${cardErrors.expiry ? 'input-error' : ''}`} />
                  </Field>
                  <Field label="CVV" error={cardErrors.cvv} className="col-span-3">
                    <input value={card.cvv} onChange={(e) => setCard({ ...card, cvv: masks.cvv(e.target.value) })} inputMode="numeric" autoComplete="cc-csc" placeholder="123" className={`input ${cardErrors.cvv ? 'input-error' : ''}`} />
                  </Field>
                  <Field label="Parcelas" hint={`Parcela mínima de ${formatBRL(MIN_INSTALLMENT)}`} className="col-span-6">
                    <select value={card.installments} onChange={(e) => setCard({ ...card, installments: e.target.value })} className="input">
                      {Array.from({ length: maxInst }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>{n}x de {formatBRL(totals.total / n)} sem juros</option>
                      ))}
                    </select>
                  </Field>
                  <p className="col-span-6 text-xs text-ink-muted">Ambiente de teste: use um número válido pelo algoritmo de Luhn, ex.: 4111 1111 1111 1111.</p>
                </div>
              )}
            </div>
          </Step>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="card p-5">
            <h2 className="mb-4 font-bold">Seu pedido</h2>
            <ul className="mb-5 max-h-64 space-y-3 overflow-y-auto">
              {cart.items.map((i) => (
                <li key={i.key} className="flex gap-3 text-sm">
                  <span className="relative shrink-0">
                    <img src={img(i.product.images[0], 120)} alt="" className="h-16 w-12 rounded-lg object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-white">{i.qty}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-1">{i.product.name}</span>
                    <span className="text-xs text-ink-muted">{[i.color, i.size !== 'Único' && i.size].filter(Boolean).join(' · ')}</span>
                  </span>
                  <b>{formatBRL(i.total)}</b>
                </li>
              ))}
            </ul>
            <div className="mb-5"><CouponForm /></div>
            <OrderSummary pix={method === 'pix'}>
              <button onClick={placeOrder} disabled={step < 3 || placing} className="btn-brand btn-lg w-full">
                {placing ? <Spinner /> : <LuLock className="h-4 w-4" />} {placing ? 'Processando…' : 'Finalizar pedido'}
              </button>
              {step < 3 && <p className="text-center text-xs text-ink-muted">Conclua as etapas ao lado para finalizar.</p>}
            </OrderSummary>
          </div>
          <p className="flex items-center justify-center gap-2 text-xs text-ink-muted">
            <LuShieldCheck className="h-4 w-4" /> Seus dados estão protegidos
          </p>
        </aside>
      </div>
    </div>
  );
}
