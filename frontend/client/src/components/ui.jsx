import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LuChevronRight, LuMinus, LuPlus, LuStar, LuX } from 'react-icons/lu';
import { discountPercent, formatBRL, installments, pixPrice } from '../lib/format';

export function Stars({ value, size = 'h-3.5 w-3.5' }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <LuStar
          key={i}
          className={`${size} ${i <= Math.round(value) ? 'fill-ink text-ink' : 'fill-line text-line'}`}
        />
      ))}
    </span>
  );
}

export function Rating({ value, count, className = '' }) {
  if (!count) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs text-ink-muted ${className}`}>
      <Stars value={value} />
      <span className="font-semibold text-ink">{value.toFixed(1)}</span>
      <span>({count})</span>
    </span>
  );
}

export function Price({ price, listPrice, size = 'md' }) {
  const off = discountPercent(price, listPrice);
  const inst = installments(price);
  const big = size === 'lg';
  return (
    <div>
      {off > 0 && (
        <div className="flex items-center gap-2 text-xs">
          <span className="text-ink-muted line-through">{formatBRL(listPrice)}</span>
          <span className="font-bold text-brand">-{off}%</span>
        </div>
      )}
      <div className={`font-extrabold ${big ? 'text-3xl' : 'text-lg'} leading-tight`}>{formatBRL(price)}</div>
      <div className={`${big ? 'text-sm' : 'text-xs'} text-ink-muted`}>
        {inst.count > 1 ? (
          <>
            ou <b className="text-ink">{inst.count}x de {formatBRL(inst.value)}</b> sem juros
          </>
        ) : (
          'à vista no cartão'
        )}
      </div>
      <div className={`${big ? 'text-sm' : 'text-xs'} font-semibold text-pix`}>{formatBRL(pixPrice(price))} no Pix</div>
    </div>
  );
}

export function QtyInput({ value, onChange, max = 99, size = 'md' }) {
  const h = size === 'sm' ? 'h-8' : 'h-11';
  return (
    <div className={`inline-flex ${h} items-center rounded-[3px] border border-line`}>
      <button
        type="button"
        aria-label="Diminuir"
        className="grid h-full w-9 place-items-center rounded-l-full hover:bg-surface disabled:opacity-30"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <LuMinus className="h-3.5 w-3.5" />
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Aumentar"
        className="grid h-full w-9 place-items-center rounded-r-full hover:bg-surface disabled:opacity-30"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <LuPlus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-ink-muted">
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i > 0 && <LuChevronRight className="h-3 w-3" />}
          {it.to ? (
            <Link to={it.to} className="hover:text-ink">
              {it.label}
            </Link>
          ) : (
            <span className="font-medium text-ink">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-surface">
        <Icon className="h-7 w-7 text-ink-muted" />
      </div>
      <h2 className="text-lg font-bold">{title}</h2>
      {text && <p className="mt-1 max-w-sm text-sm text-ink-muted">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

function useLockScroll(open) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);
}

function useEsc(open, onClose) {
  useEffect(() => {
    if (!open) return;
    const fn = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [open, onClose]);
}

export function Drawer({ open, onClose, side = 'right', title, children, footer, width = 'max-w-md' }) {
  useLockScroll(open);
  useEsc(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 animate-fade-in bg-ink/40 backdrop-blur-[2px]" onClick={onClose} />
      <div
        className={`absolute inset-y-0 ${side === 'right' ? 'right-0 animate-slide-in-right' : 'left-0 animate-slide-in-left'} flex w-full ${width} flex-col bg-white shadow-pop`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <h2 className="text-base font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="grid h-9 w-9 place-items-center rounded-full hover:bg-surface">
            <LuX className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="shrink-0 border-t border-line p-5">{footer}</div>}
      </div>
    </div>
  );
}

export function Modal({ open, onClose, title, children, width = 'max-w-lg' }) {
  useLockScroll(open);
  useEsc(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={onClose} />
      <div className={`relative max-h-[92vh] w-full ${width} animate-slide-up overflow-y-auto rounded-t-3xl bg-white p-6 shadow-pop sm:rounded-3xl`}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="-m-1 grid h-9 w-9 place-items-center rounded-full hover:bg-surface">
            <LuX className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, error, hint, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      {label && <span className="label">{label}</span>}
      {children}
      {error ? (
        <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>
      ) : (
        hint && <span className="mt-1 block text-xs text-ink-muted">{hint}</span>
      )}
    </label>
  );
}

export function Spinner({ className = 'h-4 w-4' }) {
  return <span className={`${className} inline-block animate-spin rounded-full border-2 border-current border-r-transparent`} />;
}

export function SectionHeader({ title, subtitle, to, linkLabel = 'Ver tudo' }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold hover:text-brand">
          {linkLabel} <LuChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
