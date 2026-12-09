import { useState } from 'react';
import { Field, Spinner } from './ui';
import { lookupCep } from '../lib/shipping';
import { masks, validators } from '../lib/format';

const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

const empty = { tag: 'Casa', fullName: '', phone: '', cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '', isDefault: false };

export default function AddressForm({ initial, defaults, onSubmit, onCancel, submitLabel = 'Salvar endereço' }) {
  const [form, setForm] = useState({ ...empty, ...defaults, ...initial });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onCep = async (value) => {
    const cep = masks.cep(value);
    set('cep', cep);
    if (validators.cep(cep)) {
      setLoading(true);
      const data = await lookupCep(cep);
      setLoading(false);
      if (data) setForm((f) => ({ ...f, ...Object.fromEntries(Object.entries(data).filter(([, v]) => v)) }));
      else setErrors((e) => ({ ...e, cep: 'CEP não encontrado — preencha o endereço manualmente' }));
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.fullName.trim().split(' ').length < 2) errs.fullName = 'Informe nome e sobrenome';
    if (!validators.phone(form.phone)) errs.phone = 'Telefone inválido';
    if (!validators.cep(form.cep)) errs.cep = 'CEP inválido';
    ['street', 'number', 'neighborhood', 'city', 'state'].forEach((k) => !String(form[k]).trim() && (errs[k] = 'Obrigatório'));
    setErrors(errs);
    if (!Object.keys(errs).length) onSubmit(form);
  };

  const input = (k, props = {}) => (
    <input value={form[k]} onChange={(e) => set(k, e.target.value)} className={`input ${errors[k] ? 'input-error' : ''}`} {...props} />
  );

  return (
    <form onSubmit={submit} className="grid grid-cols-6 gap-4" noValidate>
      <Field label="CEP" error={errors.cep} className="col-span-3 sm:col-span-2">
        <div className="relative">
          <input value={form.cep} onChange={(e) => onCep(e.target.value)} inputMode="numeric" placeholder="00000-000" className={`input ${errors.cep ? 'input-error' : ''}`} />
          {loading && <Spinner className="absolute right-3 top-3.5 h-4 w-4 text-ink-muted" />}
        </div>
      </Field>
      <Field label="Identificação" className="col-span-3 sm:col-span-2">
        <select value={form.tag} onChange={(e) => set('tag', e.target.value)} className="input">
          {['Casa', 'Trabalho', 'Outro'].map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <div className="hidden sm:col-span-2 sm:block" />
      <Field label="Rua / Avenida" error={errors.street} className="col-span-6 sm:col-span-4">{input('street')}</Field>
      <Field label="Número" error={errors.number} className="col-span-2">{input('number', { inputMode: 'numeric' })}</Field>
      <Field label="Complemento" hint="Opcional" className="col-span-4 sm:col-span-3">{input('complement', { placeholder: 'Apto, bloco, referência' })}</Field>
      <Field label="Bairro" error={errors.neighborhood} className="col-span-6 sm:col-span-3">{input('neighborhood')}</Field>
      <Field label="Cidade" error={errors.city} className="col-span-4">{input('city')}</Field>
      <Field label="UF" error={errors.state} className="col-span-2">
        <select value={form.state} onChange={(e) => set('state', e.target.value)} className={`input ${errors.state ? 'input-error' : ''}`}>
          <option value="">—</option>
          {UFS.map((u) => <option key={u}>{u}</option>)}
        </select>
      </Field>
      <Field label="Nome de quem vai receber" error={errors.fullName} className="col-span-6 sm:col-span-4">{input('fullName')}</Field>
      <Field label="Telefone" error={errors.phone} className="col-span-6 sm:col-span-2">
        <input value={form.phone} onChange={(e) => set('phone', masks.phone(e.target.value))} inputMode="tel" className={`input ${errors.phone ? 'input-error' : ''}`} />
      </Field>
      <label className="col-span-6 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.isDefault} onChange={(e) => set('isDefault', e.target.checked)} className="h-4 w-4 accent-ink" />
        Usar como endereço principal
      </label>
      <div className="col-span-6 flex gap-2">
        <button className="btn-primary">{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} className="btn-ghost">Cancelar</button>}
      </div>
    </form>
  );
}
