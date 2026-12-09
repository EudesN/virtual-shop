import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import { PasswordInput } from './Login';
import { Field, Spinner } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { masks, validators } from '../../lib/format';

export function PasswordStrength({ value }) {
  const checks = [value.length >= 8, /\d/.test(value), /[a-zA-Z]/.test(value), /[^a-zA-Z0-9]/.test(value) || value.length >= 12];
  const score = checks.filter(Boolean).length;
  const colors = ['bg-red-500', 'bg-red-500', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-600'];
  return (
    <div className="mt-2">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => <span key={i} className={`h-1 flex-1 rounded-full ${i < score ? colors[score] : 'bg-line'}`} />)}
      </div>
      <p className="mt-1 text-xs text-ink-muted">Mínimo de 8 caracteres, com letras e números.</p>
    </div>
  );
}

export default function Register() {
  const { register, user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get('redirect') || '/';
  const [form, setForm] = useState({ name: '', email: '', cpf: '', phone: '', password: '', confirm: '', terms: false, news: true });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (user && !loading) return <Navigate to={redirect} replace />;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().split(/\s+/).length < 2) errs.name = 'Informe nome e sobrenome';
    if (!validators.email(form.email)) errs.email = 'E-mail inválido';
    if (!validators.cpf(form.cpf)) errs.cpf = 'CPF inválido';
    if (!validators.phone(form.phone)) errs.phone = 'Celular inválido';
    if (!validators.password(form.password)) errs.password = 'A senha não atende aos requisitos';
    if (form.confirm !== form.password) errs.confirm = 'As senhas não conferem';
    if (!form.terms) errs.terms = 'É preciso aceitar os termos';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      const u = await register(form);
      toast(`Conta criada! Bem-vindo(a), ${u.name.split(' ')[0]} 🎉`);
      navigate(redirect, { replace: true });
    } catch (err) {
      setErrors({ form: err.message });
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Criar conta" subtitle="Leva menos de um minuto. Ganhe 10% OFF na primeira compra com BEMVINDO10.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        {errors.form && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{errors.form}</p>}
        <Field label="Nome completo" error={errors.name}>
          <input value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" className={`input ${errors.name ? 'input-error' : ''}`} />
        </Field>
        <Field label="E-mail" error={errors.email}>
          <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" className={`input ${errors.email ? 'input-error' : ''}`} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="CPF" error={errors.cpf}>
            <input value={form.cpf} onChange={(e) => set('cpf', masks.cpf(e.target.value))} inputMode="numeric" placeholder="000.000.000-00" className={`input ${errors.cpf ? 'input-error' : ''}`} />
          </Field>
          <Field label="Celular" error={errors.phone}>
            <input value={form.phone} onChange={(e) => set('phone', masks.phone(e.target.value))} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" className={`input ${errors.phone ? 'input-error' : ''}`} />
          </Field>
        </div>
        <Field label="Senha" error={errors.password}>
          <PasswordInput value={form.password} onChange={(e) => set('password', e.target.value)} autoComplete="new-password" error={errors.password} />
          <PasswordStrength value={form.password} />
        </Field>
        <Field label="Confirmar senha" error={errors.confirm}>
          <PasswordInput value={form.confirm} onChange={(e) => set('confirm', e.target.value)} autoComplete="new-password" error={errors.confirm} />
        </Field>
        <label className="flex items-start gap-2 text-xs text-ink-soft">
          <input type="checkbox" checked={form.terms} onChange={(e) => set('terms', e.target.checked)} className="mt-0.5 h-4 w-4 accent-ink" />
          <span>Li e aceito os <a href="#" className="underline">Termos de uso</a> e a <a href="#" className="underline">Política de privacidade</a>.</span>
        </label>
        {errors.terms && <p className="-mt-2 text-xs font-medium text-red-600">{errors.terms}</p>}
        <label className="flex items-start gap-2 text-xs text-ink-soft">
          <input type="checkbox" checked={form.news} onChange={(e) => set('news', e.target.checked)} className="mt-0.5 h-4 w-4 accent-ink" />
          Quero receber ofertas e novidades por e-mail.
        </label>
        <button disabled={loading} className="btn-primary btn-lg w-full">{loading && <Spinner />} Criar conta</button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-muted">
        Já tem conta? <Link to={`/login?redirect=${encodeURIComponent(redirect)}`} className="link text-ink">Entrar</Link>
      </p>
    </AuthLayout>
  );
}
