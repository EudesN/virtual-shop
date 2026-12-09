import { Link } from 'react-router-dom';

/**
 * Logo da loja em um único lugar (antes estava repetido em 5 arquivos).
 * `suffix` troca a segunda palavra, ex.: <Logo suffix="Admin" />.
 * `tone="light"` é para fundos escuros.
 */
export default function Logo({ suffix = 'Store', tone = 'dark', compact = false, className = '' }) {
  const color = tone === 'light' ? 'text-white' : 'text-ink';
  return (
    <Link to="/" aria-label="Clothes Store, página inicial" className={`inline-flex shrink-0 items-center gap-2 ${color} ${className}`}>
      {/* Marca em formato de etiqueta de couro, com o furo do cordão */}
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <path d="M11 3h16a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H11l-8-8V11z" className="fill-brand" />
        <circle cx="10" cy="16" r="2.4" className={tone === 'light' ? 'fill-ink' : 'fill-white'} />
      </svg>
      <span className={`font-display text-[22px] font-medium leading-none tracking-[-0.02em] ${compact ? 'max-sm:text-[19px]' : ''}`}>
        Clothes <span className={`italic ${tone === 'light' ? 'text-brand-200' : 'text-brand'}`}>{suffix}</span>
      </span>
    </Link>
  );
}
