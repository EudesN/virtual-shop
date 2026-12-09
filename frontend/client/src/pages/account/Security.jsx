import { useState } from 'react';
import { Field } from '../../components/ui';
import { PasswordInput } from '../auth/Login';
import { PasswordStrength } from '../auth/Register';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { validators } from '../../lib/format';

export default function Security() {
  const { changePassword } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!validators.password(form.next)) return setError('A nova senha precisa ter 8+ caracteres com letras e números');
    if (form.next !== form.confirm) return setError('As senhas não conferem');
    try {
      changePassword(form.current, form.next);
      setForm({ current: '', next: '', confirm: '' });
      setError('');
      toast('Senha alterada com sucesso');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="card max-w-lg space-y-4 p-6">
      <h2 className="text-lg font-bold">Alterar senha</h2>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
      <Field label="Senha atual">
        <PasswordInput value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} />
      </Field>
      <Field label="Nova senha">
        <PasswordInput value={form.next} onChange={(e) => setForm({ ...form, next: e.target.value })} autoComplete="new-password" />
        <PasswordStrength value={form.next} />
      </Field>
      <Field label="Confirmar nova senha">
        <PasswordInput value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} autoComplete="new-password" />
      </Field>
      <button className="btn-primary">Salvar nova senha</button>
    </form>
  );
}
