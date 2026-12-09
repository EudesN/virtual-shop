import { Link } from 'react-router-dom';
import { LuArrowLeft } from 'react-icons/lu';
import { IMAGES, img } from '../../data/catalog';
import Logo from '../../components/Logo';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
            <LuArrowLeft className="h-4 w-4" /> Voltar à loja
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-[44px] font-medium leading-none md:text-[56px]">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
      {/* Painel escuro com a foto em arco (mesmo recurso do hero da Home) */}
      <div className="relative hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:items-center lg:justify-center lg:px-12 lg:py-16">
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-6 select-none font-display text-[220px] italic leading-none text-white/[.04]">ateliê</span>
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-b-[4px] rounded-t-[999px]">
          <img src={img(IMAGES.summer, 1000)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <p className="relative mt-10 text-center font-display text-[34px] leading-[1.1]">Seu estilo, <span className="italic text-brand-200">entregue</span><br />na sua porta.</p>
        <ul className="relative mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.16em] text-white/60">
          {['Frete grátis acima de R$ 299', '5% OFF no Pix', 'Troca grátis em 30 dias'].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
