import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuFacebook, LuInstagram, LuYoutube, LuShieldCheck, LuLock } from 'react-icons/lu';
import { useCatalog } from '../../context/CatalogContext';
import { useToast } from '../../context/ToastContext';
import { validators } from '../../lib/format';
import Logo from '../Logo';

function Newsletter() {
  const [email, setEmail] = useState('');
  const toast = useToast();
  return (
    <section className="container">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-surface px-6 py-10 md:flex-row md:items-center md:px-12">
        <div>
          <span className="tag mb-3 bg-brand text-white">-10%</span>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">Desconto na primeira compra</h2>
          <p className="mt-1 max-w-md text-sm text-ink-muted">Deixe seu e-mail e receba o cupom, os lançamentos e as ofertas da semana.</p>
        </div>
        <form
          className="flex w-full max-w-md gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!validators.email(email)) return toast('Informe um e-mail válido', { type: 'error' });
            setEmail('');
            toast('Pronto! Seu cupom é BEMVINDO10');
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu melhor e-mail"
            aria-label="E-mail para newsletter"
            className="h-12 min-w-0 flex-1 rounded-full border border-line bg-white px-5 text-sm text-ink outline-none focus:border-ink"
          />
          <button className="btn-primary h-12 px-6">Receber cupom</button>
        </form>
      </div>
    </section>
  );
}

const PAYMENT = ['Pix', 'Visa', 'Master', 'Elo', 'Amex', 'Boleto'];

export default function Footer() {
  const { categories } = useCatalog();
  return (
    <footer className="mt-24">
      <Newsletter />
      <div className="mt-16 bg-ink text-white/70">
        <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo tone="light" />
            <p className="mt-3 max-w-xs text-sm">Moda, tênis e acessórios das melhores marcas, com entrega para todo o Brasil.</p>
            <div className="mt-5 flex gap-2">
              {[LuInstagram, LuFacebook, LuYoutube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Rede social" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Departamentos</h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/produtos?categoria=${c.slug}`} className="hover:text-white">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Minha conta</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/minha-conta" className="hover:text-white">Meus dados</Link></li>
              <li><Link to="/minha-conta/pedidos" className="hover:text-white">Meus pedidos</Link></li>
              <li><Link to="/favoritos" className="hover:text-white">Favoritos</Link></li>
              <li><Link to="/carrinho" className="hover:text-white">Carrinho</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Ajuda</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/ajuda" className="hover:text-white">Central de ajuda</Link></li>
              <li><Link to="/ajuda#trocas" className="hover:text-white">Trocas e devoluções</Link></li>
              <li><Link to="/ajuda#entrega" className="hover:text-white">Prazos de entrega</Link></li>
              <li><Link to="/ajuda#pagamento" className="hover:text-white">Formas de pagamento</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {PAYMENT.map((p) => (
                <span key={p} className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-ink">{p}</span>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5"><LuLock className="h-3.5 w-3.5" /> Site seguro</span>
              <span className="inline-flex items-center gap-1.5"><LuShieldCheck className="h-3.5 w-3.5" /> Dados protegidos (LGPD)</span>
            </div>
          </div>
          <p className="container pb-6 text-[11px] text-white/40">
            © {new Date().getFullYear()} Clothes Store. Projeto de portfólio: preços e estoque são de demonstração.
          </p>
        </div>
      </div>
    </footer>
  );
}
