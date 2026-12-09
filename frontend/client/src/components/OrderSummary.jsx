import { useState } from 'react';
import { LuTag, LuX } from 'react-icons/lu';
import { useCart } from '../context/CartContext';
import { formatBRL, installments } from '../lib/format';

export function CouponForm() {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState(null);

  if (coupon)
    return (
      <div className="flex items-center justify-between rounded-xl border border-dashed border-pix bg-pix/10 px-4 py-3 text-sm">
        <span className="flex items-center gap-2">
          <LuTag className="h-4 w-4 text-pix" />
          <span>
            <b>{coupon.code}</b>
            <span className="block text-xs text-pix">{coupon.description}</span>
          </span>
        </span>
        <button onClick={removeCoupon} aria-label="Remover cupom" className="rounded-full p-1 hover:bg-pix/10">
          <LuX className="h-4 w-4" />
        </button>
      </div>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const c = applyCoupon(code);
          setMsg({ ok: true, text: `Cupom ${c.code} aplicado!` });
          setCode('');
        } catch (err) {
          setMsg({ ok: false, text: err.message });
        }
      }}
    >
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Cupom de desconto" aria-label="Cupom de desconto" className="input" />
        <button className="btn-outline shrink-0" disabled={!code}>Aplicar</button>
      </div>
      {msg && <p className={`mt-1.5 text-xs font-medium ${msg.ok ? 'text-pix' : 'text-red-600'}`}>{msg.text}</p>}
    </form>
  );
}

function Row({ label, value, className = '' }) {
  return (
    <div className={`flex justify-between text-sm ${className}`}>
      <span className="text-ink-muted">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

/** Resumo de valores (carrinho e checkout). `pix` aplica o desconto de 5% no total. */
export default function OrderSummary({ pix = false, children }) {
  const { totals, coupon, shipping } = useCart();
  const total = pix ? totals.pixTotal : totals.total;
  const inst = installments(totals.total);

  return (
    <div className="space-y-3">
      <Row label={`Produtos (${totals.count})`} value={formatBRL(totals.listTotal)} />
      {totals.productDiscount > 0 && <Row label="Descontos dos produtos" value={`- ${formatBRL(totals.productDiscount)}`} className="text-pix" />}
      {totals.couponDiscount > 0 && <Row label={`Cupom ${coupon.code}`} value={`- ${formatBRL(totals.couponDiscount)}`} className="text-pix" />}
      {pix && <Row label="Desconto Pix (5%)" value={`- ${formatBRL(totals.total - totals.pixTotal)}`} className="text-pix" />}
      <Row
        label={shipping ? `Frete (${shipping.name})` : 'Frete'}
        value={totals.shipping == null ? 'Informe o CEP' : totals.shipping === 0 ? 'Grátis' : formatBRL(totals.shipping)}
      />
      <div className="flex items-end justify-between border-t border-line pt-4">
        <span className="font-bold">Total</span>
        <div className="text-right">
          <div className="text-2xl font-extrabold">{formatBRL(total)}</div>
          {!pix && (
            <div className="text-xs text-ink-muted">
              ou {formatBRL(totals.pixTotal)} no Pix · até {inst.count}x de {formatBRL(inst.value)}
            </div>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
