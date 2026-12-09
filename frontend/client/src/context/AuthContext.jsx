import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import usePersistentState from '../lib/usePersistentState';
import { API_ENABLED, AUTH_API_ENABLED, authApi, customerApi } from '../services/api';
import { tokenStorage } from '../services/http';

/*
 * Dois modos de autenticação:
 *
 * 1. SIMULADO (padrão): usuários no localStorage, só para demonstração.
 *    Em produção a senha é validada e guardada (BCrypt) no backend.
 *
 * 2. JWT (VITE_API_AUTH=true): login em POST /api/auth/login, o token fica em
 *    tokenStorage e o usuário vem de GET /api/me. Ative quando terminar a
 *    Fase 2 do roteiro no backend. Perfil, endereços e senha ainda usam o modo
 *    simulado: troque cada função pelo authApi/addressApi conforme for criando
 *    os endpoints.
 */

const AuthContext = createContext(null);

const seedUsers = [
  {
    id: 1,
    name: 'Cliente Demo',
    email: 'cliente@clothes.com',
    password: 'cliente123',
    cpf: '529.982.247-25',
    phone: '(86) 99999-1234',
    birthDate: '1998-04-12',
    permissions: ['customer'],
    points: 120,
    createdAt: '2026-01-10T12:00:00.000Z',
    addresses: [
      {
        id: 1,
        tag: 'Casa',
        fullName: 'Cliente Demo',
        phone: '(86) 99999-1234',
        cep: '64049-550',
        street: 'Avenida Universitária',
        number: '1310',
        complement: 'Bloco B',
        neighborhood: 'Ininga',
        city: 'Teresina',
        state: 'PI',
        isDefault: true,
      },
    ],
  },
  {
    id: 2,
    name: 'Administrador',
    email: 'admin@clothes.com',
    password: 'admin123',
    cpf: '',
    phone: '',
    permissions: ['admin', 'customer'],
    points: 0,
    createdAt: '2026-01-01T12:00:00.000Z',
    addresses: [],
  },
];

const strip = (u) => {
  if (!u) return null;
  // eslint-disable-next-line no-unused-vars
  const { password, recoveryCode, recoveryCodeDate, ...safe } = u;
  return safe;
};

export function AuthProvider({ children }) {
  const [users, setUsers] = usePersistentState('users:v1', seedUsers);
  const [sessionId, setSessionId] = usePersistentState('session:v1', null);

  const [apiUser, setApiUser] = useState(null);

  // Modo JWT: se já existe um token salvo, busca quem é o usuário ao abrir a página.
  useEffect(() => {
    if (!AUTH_API_ENABLED || !tokenStorage.get()) return;
    authApi
      .me()
      .then(setApiUser)
      .catch(() => tokenStorage.set(null));
  }, []);

  const localUser = useMemo(() => strip(users.find((u) => u.id === sessionId)), [users, sessionId]);
  const user = AUTH_API_ENABLED ? apiUser : localUser;
  const findByEmail = (email) => users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  const patchUser = (id, fn) => setUsers((list) => list.map((u) => (u.id === id ? { ...u, ...fn(u) } : u)));

  const login = async (email, password) => {
    if (AUTH_API_ENABLED) {
      try {
        const { token } = await authApi.login(email, password);
        tokenStorage.set(token);
        const me = await authApi.me();
        setApiUser(me);
        return me;
      } catch (err) {
        throw new Error(err.status === 401 ? 'E-mail ou senha incorretos.' : err.message, { cause: err });
      }
    }
    const found = findByEmail(email);
    if (!found || found.password !== password) throw new Error('E-mail ou senha incorretos.');
    setSessionId(found.id);
    return strip(found);
  };

  const register = async ({ name, email, cpf, phone, password }) => {
    if (findByEmail(email)) throw new Error('Já existe uma conta com este e-mail.');
    if (users.some((u) => u.cpf && u.cpf === cpf)) throw new Error('Já existe uma conta com este CPF.');
    if (API_ENABLED) await customerApi.register({ name, cpf, email, phone, password }).catch(() => {});
    const created = {
      id: Math.max(...users.map((u) => u.id)) + 1,
      name,
      email: email.trim().toLowerCase(),
      cpf,
      phone,
      password,
      permissions: ['customer'],
      points: 0,
      createdAt: new Date().toISOString(),
      addresses: [],
    };
    setUsers((list) => [...list, created]);
    setSessionId(created.id);
    return strip(created);
  };

  const logout = () => {
    tokenStorage.set(null);
    setApiUser(null);
    setSessionId(null);
  };

  const updateProfile = (fields) => patchUser(user.id, () => fields);

  const changePassword = (current, next) => {
    const full = users.find((u) => u.id === user.id);
    if (full.password !== current) throw new Error('Senha atual incorreta.');
    patchUser(user.id, () => ({ password: next }));
  };

  /** Fluxo igual ao do backend: código de 6 dígitos válido por 15 minutos. */
  const requestRecoveryCode = async (email) => {
    const found = findByEmail(email);
    if (!found) throw new Error('Não encontramos uma conta com este e-mail.');
    if (API_ENABLED) await customerApi.requestRecoveryCode(email).catch(() => {});
    const code = String(Math.floor(100000 + Math.random() * 900000));
    patchUser(found.id, () => ({ recoveryCode: code, recoveryCodeDate: Date.now() }));
    return code; // em modo demo devolvemos o código para exibir na tela
  };

  const resetPassword = async (email, code, password) => {
    const found = findByEmail(email);
    if (!found || found.recoveryCode !== code) throw new Error('Código inválido.');
    if (Date.now() - found.recoveryCodeDate > 15 * 60 * 1000) throw new Error('Código expirado. Solicite um novo.');
    if (API_ENABLED) await customerApi.changePassword(email, code, password).catch(() => {});
    patchUser(found.id, () => ({ password, recoveryCode: null, recoveryCodeDate: null }));
  };

  // ----- Endereços -----
  /** Cria ou atualiza um endereço e devolve o id salvo. */
  const saveAddress = (addr) => {
    const savedId = addr.id || Date.now();
    patchUser(user.id, (u) => {
      let list = u.addresses;
      if (addr.id) list = list.map((a) => (a.id === addr.id ? { ...a, ...addr } : a));
      else list = [...list, { ...addr, id: savedId, isDefault: list.length === 0 || addr.isDefault }];
      if (addr.isDefault || list.length === 1) list = list.map((a) => ({ ...a, isDefault: a.id === savedId }));
      return { addresses: list };
    });
    return savedId;
  };

  const removeAddress = (id) =>
    patchUser(user.id, (u) => {
      let list = u.addresses.filter((a) => a.id !== id);
      if (list.length && !list.some((a) => a.isDefault)) list = list.map((a, i) => ({ ...a, isDefault: i === 0 }));
      return { addresses: list };
    });

  const setDefaultAddress = (id) =>
    patchUser(user.id, (u) => ({ addresses: u.addresses.map((a) => ({ ...a, isDefault: a.id === id })) }));

  const addPoints = (pts) => patchUser(user.id, (u) => ({ points: (u.points || 0) + pts }));

  const isAdmin = Boolean(user?.permissions?.includes('admin'));

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
        requestRecoveryCode,
        resetPassword,
        saveAddress,
        removeAddress,
        setDefaultAddress,
        addPoints,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
