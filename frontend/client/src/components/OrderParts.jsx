import { useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';
import { ORDER_STATUS, STATUS_FLOW } from '../context/OrdersContext';
import { img } from '../data/catalog';
import { formatBRL } from '../lib/format';

export function StatusBadge({ status }) {
  const s = ORDER_STATUS[status];
  return <span className={`badge normal-case tracking-normal ring-1 ${s.tone}`}>{s.label}</span>;
}

export function OrderTimeline({ history }) {
  const last = history[history.length - 1].status;
  if (last === 'cancelado' || last === 'devolucao')
    return (
      <div className="rounded-2xl bg-surface p-4 text-sm">
        <StatusBadge status={last} /> em {new Date(history[history.length - 1].at).toLocaleString('pt-BR')}
      </div>
    );
  const reached = (s) => history.find((h) => h.status === s);
  return (
    <ol className="grid gap-4 sm:grid-cols-5">
      {STATUS_FLOW.map((s, i) => {
        const h = reached(s);
        return (
          <li key={s} className="flex gap-3 sm:flex-col sm:items-center sm:text-center">
            <div className="flex flex-col items-center sm:w-full sm:flex-row">
              <span className={`hidden h-0.5 flex-1 sm:block ${i === 0 ? 'invisible' : h ? 'bg-pix' : 'bg-line'}`} />
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${h ? 'bg-pix text-white' : 'bg-surface text-ink-muted ring-1 ring-line'}`}>
                {h ? <LuCheck className="h-4 w-4" /> : i + 1}
              </span>
              <span className={`hidden h-0.5 flex-1 sm:block ${i === STATUS_FLOW.length - 1 ? 'invisible' : reached(STATUS_FLOW[i + 1]) ? 'bg-pix' : 'bg-line'}`} />
            </div>
            <div className="text-xs">
              <p className={`font-semibold ${h ? '' : 'text-ink-muted'}`}>{ORDER_STATUS[s].label}</p>
              {h && <p className="text-ink-muted">{new Date(h.at).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function OrderItems({ items }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((i, idx) => (
        <li key={idx} className="flex gap-4 py-3 text-sm">
          <img src={img(i.image, 160)} alt="" className="h-20 w-16 rounded-lg object-cover" />
          <div className="flex-1">
            <p className="font-medium">{i.name}</p>
            <p className="text-xs text-ink-muted">{[i.color, i.size !== 'Único' && `Tam. ${i.size}`, `Qtd. ${i.qty}`].filter(Boolean).join(' · ')}</p>
          </div>
          <b>{formatBRL(i.unitPrice * i.qty)}</b>
        </li>
      ))}
    </ul>
  );
}

export function OrderTotals({ totals, coupon }) {
  const rows = [
    ['Subtotal', formatBRL(totals.subtotal)],
    totals.couponDiscount > 0 && [`Cupom ${coupon || ''}`, `- ${formatBRL(totals.couponDiscount)}`],
    totals.pixDiscount > 0 && ['Desconto Pix', `- ${formatBRL(totals.pixDiscount)}`],
    ['Frete', totals.shipping ? formatBRL(totals.shipping) : 'Grátis'],
  ].filter(Boolean);
  return (
    <dl className="space-y-2 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between">
          <dt className="text-ink-muted">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
      <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold">
        <dt>Total</dt>
        <dd>{formatBRL(totals.total)}</dd>
      </div>
    </dl>
  );
}

/** QR Code ilustrativo (não é um código Pix real). */
function FakeQr({ seed }) {
  let h = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const N = 25;
  const cells = [];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const finder = (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
      h = (h * 1103515245 + 12345) >>> 0;
      const on = finder ? (x % 6 === 0 || y % 6 === 0 || (x % 6 >= 2 && x % 6 <= 4 && y % 6 >= 2 && y % 6 <= 4)) && !(x === 6 && y > 6) : (h >> 16) & 1;
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
  return (
    <svg viewBox={`-1 -1 ${N + 2} ${N + 2}`} className="h-44 w-44 rounded-xl bg-white" aria-label="QR Code Pix ilustrativo">
      {cells}
    </svg>
  );
}

export function PaymentInstructions({ order, onSimulate }) {
  const [copied, setCopied] = useState(false);
  const code =
    order.payment.method === 'pix'
      ? `00020126580014BR.GOV.BCB.PIX0136clothesstore-demo-${order.id}5204000053039865406${order.totals.total.toFixed(2)}5802BR`
      : `34191.79001 01043.510047 91020.150008 ${Math.floor(order.totals.total * 100)} 1 ${order.id.replace(/\D/g, '')}`;

  const copy = async () => {
    await navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl bg-surface p-6 text-center sm:flex-row sm:text-left">
      {order.payment.method === 'pix' && <FakeQr seed={order.id} />}
      <div className="min-w-0 flex-1">
        <p className="font-bold">{order.payment.method === 'pix' ? 'Escaneie o QR Code ou copie o código Pix' : 'Linha digitável do boleto'}</p>
        <p className="mt-1 text-sm text-ink-muted">
          {order.payment.method === 'pix' ? 'O código expira em 30 minutos.' : 'Vencimento em 3 dias úteis.'}
        </p>
        <div className="mt-3 flex gap-2">
          <input readOnly value={code} className="input font-mono text-xs" aria-label="Código de pagamento" />
          <button onClick={copy} className="btn-primary shrink-0">
            {copied ? <LuCheck className="h-4 w-4" /> : <LuCopy className="h-4 w-4" />} {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>
        {onSimulate && (
          <button onClick={onSimulate} className="mt-3 text-xs font-semibold underline">
            Simular confirmação do pagamento (demo)
          </button>
        )}
      </div>
    </div>
  );
}
