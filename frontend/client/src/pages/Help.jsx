import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuChevronDown, LuMail, LuMessageCircle, LuPackage, LuPhone, LuRefreshCw, LuCreditCard, LuTruck } from 'react-icons/lu';
import { faq } from '../data/catalog';
import { useToast } from '../context/ToastContext';
import { Field } from '../components/ui';
import { validators } from '../lib/format';

const TOPICS = [
  { id: 'pedidos', icon: LuPackage, title: 'Meus pedidos', text: 'Acompanhe, cancele ou compre de novo', to: '/minha-conta/pedidos' },
  { id: 'trocas', icon: LuRefreshCw, title: 'Trocas e devoluções', text: '30 dias para trocar, 1ª troca grátis' },
  { id: 'entrega', icon: LuTruck, title: 'Entrega', text: 'Prazos, frete e rastreio' },
  { id: 'pagamento', icon: LuCreditCard, title: 'Pagamento', text: 'Pix, cartão e boleto' },
];

export default function Help() {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const toast = useToast();
  const items = faq.filter((f) => (f.q + f.a).toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <section className="bg-surface">
        <div className="container py-14 text-center">
          <h1 className="text-3xl font-semibold md:text-4xl">Como podemos ajudar?</h1>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busque por uma dúvida (ex.: troca, prazo, Pix)" className="input mx-auto mt-6 h-12 max-w-xl rounded-full px-6" aria-label="Buscar ajuda" />
        </div>
      </section>

      <div className="container py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map(({ id, icon: Icon, title, text, to }) => {
            const Tag = to ? Link : 'a';
            return (
              <Tag key={id} id={id} {...(to ? { to } : { href: '#faq' })} className="card p-5 transition hover:border-ink">
                <Icon className="h-6 w-6" />
                <p className="mt-3 font-bold">{title}</p>
                <p className="text-sm text-ink-muted">{text}</p>
              </Tag>
            );
          })}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_380px]">
          <section id="faq">
            <h2 className="section-title mb-6">Perguntas frequentes</h2>
            <ul className="divide-y divide-line rounded-2xl border border-line">
              {items.map((f, i) => (
                <li key={f.q}>
                  <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold">
                    {f.q}
                    <LuChevronDown className={`h-4 w-4 shrink-0 transition ${open === i ? 'rotate-180' : ''}`} />
                  </button>
                  {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">{f.a}</p>}
                </li>
              ))}
              {!items.length && <li className="px-5 py-8 text-center text-sm text-ink-muted">Nada encontrado. Fale com a gente pelo formulário.</li>}
            </ul>
          </section>

          <aside className="space-y-4">
            <div className="card space-y-3 p-6 text-sm">
              <h2 className="text-lg font-bold">Fale conosco</h2>
              <p className="flex items-center gap-3"><LuMessageCircle className="h-4 w-4" /> WhatsApp (86) 99999-0000</p>
              <p className="flex items-center gap-3"><LuPhone className="h-4 w-4" /> 0800 123 4567 · seg a sex, 8h às 20h</p>
              <p className="flex items-center gap-3"><LuMail className="h-4 w-4" /> atendimento@clothesstore.com</p>
            </div>
            <form
              className="card space-y-3 p-6"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.name || !validators.email(form.email) || form.message.length < 10) return toast('Preencha nome, e-mail válido e mensagem', { type: 'error' });
                setForm({ name: '', email: '', message: '' });
                toast('Mensagem enviada! Respondemos em até 24h.');
              }}
            >
              <Field label="Nome"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></Field>
              <Field label="E-mail"><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" /></Field>
              <Field label="Mensagem"><textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input h-auto py-3" /></Field>
              <button className="btn-primary w-full">Enviar</button>
            </form>
          </aside>
        </div>
      </div>
    </div>
  );
}
