import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import { PasswordInput } from './Login';
import { PasswordStrength } from './Register';
import { Field, Spinner } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { validators } from '../../lib/format';

/** Mesmo fluxo de PersonManagementController: password-code -> password-change. */
export default function ForgotPassword() {
  const { requestRecoveryCode, resetPassword } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [demoCode, setDemoCode] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const sendCode = async (e) => {
    e?.preventDefault();
    if (!validators.email(email)) return setError('Informe um e-mail válido');
    setLoading(true);
    try {
      setDemoCode(await requestRecoveryCode(email));
      setError('');
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = async (e) => {
    e.preventDefault();
    if (!validators.password(password)) return setError('A nova senha precisa ter 8+ caracteres com letras e números');
    setLoading(true);
    try {
      await resetPassword(email, code, password);
      toast('Senha alterada! Faça login com a nova senha.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={step === 1 ? 'Recuperar senha' : 'Criar nova senha'}
      subtitle={step === 1 ? 'Enviaremos um código de 6 dígitos para o seu e-mail.' : `Digite o código enviado para ${email}. Ele vale por 15 minutos.`}
    >
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
      {step === 1 ? (
        <form onSubmit={sendCode} className="space-y-4">
          <Field label="E-mail">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" autoComplete="email" />
          </Field>
          <button disabled={loading} className="btn-primary btn-lg w-full">{loading && <Spinner />} Enviar código</button>
        </form>
      ) : (
        <form onSubmit={reset} className="space-y-4">
          {demoCode && (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-800">
              Modo demonstração: o código enviado é <b className="font-mono text-sm">{demoCode}</b>
            </p>
          )}
          <Field label="Código de verificação">
            <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" className="input text-center font-mono text-lg tracking-[0.5em]" />
          </Field>
          <Field label="Nova senha">
            <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
            <PasswordStrength value={password} />
          </Field>
          <button disabled={loading || code.length !== 6} className="btn-primary btn-lg w-full">{loading && <Spinner />} Alterar senha</button>
          <button type="button" onClick={sendCode} className="w-full text-center text-xs font-semibold hover:underline">Reenviar código</button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-ink-muted">
        Lembrou? <Link to="/login" className="link text-ink">Voltar ao login</Link>
      </p>
    </AuthLayout>
  );
}
