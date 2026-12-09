import { LuRuler } from 'react-icons/lu';

export function ColorPicker({ colors, value, onChange }) {
  if (!colors?.length) return null;
  return (
    <div>
      <div className="mb-2 text-sm">
        Cor: <span className="font-semibold">{value}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {colors.map((c) => (
          <button
            key={c.name}
            type="button"
            title={c.name}
            aria-label={c.name}
            aria-pressed={value === c.name}
            onClick={() => onChange(c.name)}
            className={`h-9 w-9 rounded-full p-0.5 ring-2 ring-offset-2 transition ${value === c.name ? 'ring-ink' : 'ring-transparent hover:ring-line'}`}
          >
            <span className="block h-full w-full rounded-full border border-black/10" style={{ background: c.hex }} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function SizePicker({ sizes, value, onChange, error, onGuide }) {
  if (!sizes?.length || (sizes.length === 1 && sizes[0].size === 'Único')) return null;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span>
          Tamanho: <span className="font-semibold">{value || '—'}</span>
        </span>
        {onGuide && (
          <button type="button" onClick={onGuide} className="inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline">
            <LuRuler className="h-3.5 w-3.5" /> Guia de medidas
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button
            key={s.size}
            type="button"
            disabled={s.stock === 0}
            aria-pressed={value === s.size}
            onClick={() => onChange(s.size)}
            className={`relative h-11 min-w-[48px] rounded-[3px] border px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:text-ink-muted/50
              ${value === s.size ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}
              ${s.stock === 0 ? 'bg-[linear-gradient(to_top_right,transparent_calc(50%-0.5px),#d4d4d8,transparent_calc(50%+0.5px))]' : ''}`}
          >
            {s.size}
          </button>
        ))}
      </div>
      {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
      {value && (() => {
        const st = sizes.find((s) => s.size === value)?.stock;
        return st > 0 && st <= 3 ? <p className="mt-2 text-xs font-semibold text-brand-600">Restam apenas {st} unidades neste tamanho</p> : null;
      })()}
    </div>
  );
}

export const defaultSize = (sizes) =>
  sizes.length === 1 ? sizes[0].size : null;
