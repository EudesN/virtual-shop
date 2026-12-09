import { useState } from 'react';
import { LuMapPin, LuPencil, LuPlus, LuTrash2 } from 'react-icons/lu';
import AddressForm from '../../components/AddressForm';
import { EmptyState, Modal } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Addresses() {
  const { user, saveAddress, removeAddress, setDefaultAddress } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(null); // null | {} (novo) | address

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Endereços</h2>
        <button onClick={() => setEditing({})} className="btn-primary btn-sm"><LuPlus className="h-4 w-4" /> Novo endereço</button>
      </div>

      {user.addresses.length === 0 ? (
        <EmptyState icon={LuMapPin} title="Nenhum endereço cadastrado" text="Cadastre um endereço para agilizar suas compras." />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {user.addresses.map((a) => (
            <li key={a.id} className={`card flex flex-col p-5 ${a.isDefault ? 'ring-1 ring-ink' : ''}`}>
              <div className="flex items-center gap-2">
                <LuMapPin className="h-4 w-4" />
                <b>{a.tag}</b>
                {a.isDefault && <span className="badge bg-ink text-white">Principal</span>}
              </div>
              <p className="mt-3 flex-1 text-sm text-ink-soft">
                {a.fullName} · {a.phone}
                <br />
                {a.street}, {a.number} {a.complement && `- ${a.complement}`}
                <br />
                {a.neighborhood} · {a.city}/{a.state}
                <br />
                CEP {a.cep}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => setEditing(a)} className="btn-outline btn-sm"><LuPencil className="h-3.5 w-3.5" /> Editar</button>
                {!a.isDefault && <button onClick={() => setDefaultAddress(a.id)} className="btn-ghost btn-sm">Tornar principal</button>}
                <button
                  onClick={() => {
                    if (window.confirm('Excluir este endereço?')) {
                      removeAddress(a.id);
                      toast('Endereço excluído', { type: 'info' });
                    }
                  }}
                  className="btn-ghost btn-sm ml-auto text-red-600"
                  aria-label="Excluir endereço"
                >
                  <LuTrash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Editar endereço' : 'Novo endereço'} width="max-w-2xl">
        {editing && (
          <AddressForm
            initial={editing}
            defaults={{ fullName: user.name, phone: user.phone }}
            onCancel={() => setEditing(null)}
            onSubmit={(a) => {
              saveAddress(a);
              setEditing(null);
              toast('Endereço salvo');
            }}
          />
        )}
      </Modal>
    </div>
  );
}
