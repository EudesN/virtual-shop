import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import AuthLayout from './AuthLayout';
import { Field } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function PasswordInput({ value, onChange, error, autoComplete = 'current-password', ...props }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input type={show ? 'text' : 'password'} value={value} onChange={onChange} autoComplete={autoComplete} className={`input pr-11 ${error ? 'input-error' : ''}`} {...props} />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Ocultar senha' : 'Mostrar senha'} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink">
        {show ? <LuEyeOff className="h-4 w-4" /> : <LuEye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function Login() {
  const { login, user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get('redirect') || '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to={redirect} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // login() é assíncrono: no modo API ele espera a resposta do backend
      const u = await login(email, password);
      toast(`Bem-vindo(a), ${u.name.split(' ')[0]}!`);
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout title="Entrar" subtitle="Acesse sua conta para acompanhar pedidos e finalizar compras.">
      <form onSubmit={submit} className="space-y-4">
        {error && <p role="alert" className="rounded-[3px] bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        <Field label="E-mail">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="input" />
        </Field>
        <Field label="Senha">
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Field>
        <div className="text-right">
          <Link to="/recuperar-senha" className="text-xs font-semibold hover:underline">Esqueci minha senha</Link>
        </div>
        <button className="btn-primary btn-lg w-full">Entrar</button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-muted">
        Ainda não tem conta? <Link to={`/cadastro?redirect=${encodeURIComponent(redirect)}`} className="link text-ink">Cadastre-se</Link>
      </p>
      <div className="mt-8 rounded-[3px] border-l-2 border-brand bg-surface p-4 text-xs text-ink-muted">
        <p className="mb-2 font-semibold text-ink">Contas de demonstração</p>
        <button type="button" onClick={() => { setEmail('cliente@clothes.com'); setPassword('cliente123'); }} className="block hover:text-ink">
          Cliente: cliente@clothes.com · cliente123
        </button>
        <button type="button" onClick={() => { setEmail('admin@clothes.com'); setPassword('admin123'); }} className="mt-1 block hover:text-ink">
          Admin: admin@clothes.com · admin123
        </button>
      </div>
    </AuthLayout>
  );
}
