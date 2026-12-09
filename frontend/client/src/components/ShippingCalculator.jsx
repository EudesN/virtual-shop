import { useState } from 'react';
import { LuTruck } from 'react-icons/lu';
import { useCart } from '../context/CartContext';
import { quoteShipping } from '../lib/shipping';
import { formatBRL, masks, validators } from '../lib/format';

/**
 * Calculadora de frete por CEP.
 * - mode="product": apenas simula para o valor informado.
 * - mode="cart": usa as opções do carrinho e permite escolher uma.
 */
export default function ShippingCalculator({ mode = 'product', subtotal = 0, qty = 1 }) {
  const cart = useCart();
  const [value, setValue] = useState(cart.cep);
  const [error, setError] = useState('');

  const options = mode === 'cart' ? cart.shippingOptions : quoteShipping(cart.cep, subtotal, qty);

  const submit = (e) => {
    e.preventDefault();
    if (!validators.cep(value)) return setError('CEP inválido');
    setError('');
    cart.setCep(masks.cep(value));
  };

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2">
        <div className="relative flex-1">
          <LuTruck className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={value}
            onChange={(e) => setValue(masks.cep(e.target.value))}
            inputMode="numeric"
            placeholder="Digite seu CEP"
            aria-label="CEP"
            className={`input pl-10 ${error ? 'input-error' : ''}`}
          />
        </div>
        <button className="btn-outline shrink-0">Calcular</button>
      </form>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
      <a href="https://buscacepinter.correios.com.br/" target="_blank" rel="noreferrer" className="mt-1.5 inline-block text-xs text-ink-muted underline">
        Não sei meu CEP
      </a>

      {options.length > 0 && (
        <ul className="mt-3 divide-y divide-line rounded-[3px] border border-line">
          {options.map((o) => {
            const selectable = mode === 'cart';
            const checked = selectable && cart.shipping?.id === o.id;
            const Tag = selectable ? 'label' : 'div';
            return (
              <li key={o.id}>
                <Tag className={`flex items-center gap-3 px-4 py-3 text-sm ${selectable ? 'cursor-pointer hover:bg-surface' : ''}`}>
                  {selectable && (
                    <input type="radio" name="shipping" checked={checked} onChange={() => cart.setShippingId(o.id)} className="accent-ink" />
                  )}
                  <span className="flex-1">
                    <b>{o.name}</b> <span className="text-ink-muted">· {o.carrier}</span>
                    <span className="block text-xs text-ink-muted">Chega {o.eta}</span>
                  </span>
                  <span className={`font-bold ${o.price === 0 ? 'text-pix' : ''}`}>{o.price === 0 ? 'Grátis' : formatBRL(o.price)}</span>
                </Tag>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
