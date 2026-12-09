import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Field } from '../../components/ui';
import { StatusBadge } from '../../components/OrderParts';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrdersContext';
import { useToast } from '../../context/ToastContext';
import { formatBRL, formatDate, masks, validators } from '../../lib/format';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { ordersOf, statusOf } = useOrders();
  const toast = useToast();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', cpf: user.cpf || '', birthDate: user.birthDate || '' });
  const [errors, setErrors] = useState({});
  const orders = ordersOf(user.id);
  const last = orders[0];

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().split(/\s+/).length < 2) errs.name = 'Informe nome e sobrenome';
    if (form.phone && !validators.phone(form.phone)) errs.phone = 'Telefone inválido';
    if (form.cpf && !validators.cpf(form.cpf)) errs.cpf = 'CPF inválido';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    updateProfile(form);
    toast('Dados atualizados');
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['Pedidos', orders.length],
          ['Total em compras', formatBRL(orders.filter((o) => statusOf(o) !== 'cancelado').reduce((s, o) => s + o.totals.total, 0))],
          ['Cliente desde', formatDate(user.createdAt, { month: 'short', year: 'numeric' })],
        ].map(([k, v]) => (
          <div key={k} className="card p-5">
            <p className="text-xs text-ink-muted">{k}</p>
            <p className="mt-1 text-xl font-extrabold">{v}</p>
          </div>
        ))}
      </div>

      {last && (
        <div className="card flex flex-wrap items-center gap-4 p-5">
          <div className="flex-1">
            <p className="text-xs text-ink-muted">Último pedido · {formatDate(last.createdAt)}</p>
            <p className="font-bold">{last.id}</p>
          </div>
          <StatusBadge status={statusOf(last)} />
          <Link to={`/minha-conta/pedidos/${last.id}`} className="btn-outline btn-sm">Ver detalhes</Link>
        </div>
      )}

      <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-2" noValidate>
        <h2 className="text-lg font-bold sm:col-span-2">Dados pessoais</h2>
        <Field label="Nome completo" error={errors.name} className="sm:col-span-2">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`input ${errors.name ? 'input-error' : ''}`} />
        </Field>
        <Field label="E-mail" hint="Para alterar o e-mail fale com o atendimento.">
          <input value={user.email} disabled className="input bg-surface text-ink-muted" />
        </Field>
        <Field label="Celular" error={errors.phone}>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: masks.phone(e.target.value) })} className={`input ${errors.phone ? 'input-error' : ''}`} />
        </Field>
        <Field label="CPF" error={errors.cpf}>
          <input value={form.cpf} onChange={(e) => setForm({ ...form, cpf: masks.cpf(e.target.value) })} className={`input ${errors.cpf ? 'input-error' : ''}`} />
        </Field>
        <Field label="Data de nascimento">
          <input type="date" value={form.birthDate} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} className="input" />
        </Field>
        <div className="sm:col-span-2">
          <button className="btn-primary">Salvar alterações</button>
        </div>
      </form>
    </div>
  );
}
