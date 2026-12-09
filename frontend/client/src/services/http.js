/*
 * Cliente HTTP da aplicação: o ÚNICO lugar que chama fetch().
 *
 * Por que centralizar?
 *  - A URL base do backend fica em um só lugar (VITE_API_URL).
 *  - O token JWT é enviado automaticamente em todas as requisições.
 *  - Erros viram uma ApiError com status e mensagem do backend.
 *  - Requisições travadas são canceladas depois de um tempo (timeout).
 */

export const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
export const API_ENABLED = Boolean(API_URL);

/** Quando true, o login usa POST /api/auth/login do backend (Fase 2 do roteiro). */
export const AUTH_API_ENABLED = API_ENABLED && import.meta.env.VITE_API_AUTH === 'true';

const TIMEOUT_MS = 15000;
const TOKEN_KEY = 'clothes:token';

/** Erro com o status HTTP, para a tela decidir o que mostrar (404, 400, 401...). */
export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details; // corpo do erro vindo do backend (ex.: erros de validação)
  }
}

/** Onde o token JWT fica guardado. Trocar aqui muda o app inteiro. */
export const tokenStorage = {
  get: () => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set: (token) => {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* navegador sem storage: segue sem persistir */
    }
  },
};

/**
 * O que fazer quando o backend responde 401 (token ausente, inválido ou expirado).
 * É chamada pelo request() antes de lançar o erro.
 *
 * @param {string} path  rota que falhou, ex.: '/api/me/orders'
 */
function handleUnauthorized(path) {
  // TODO(você): decida o comportamento da sessão expirada.
  // Ideias: limpar o token com tokenStorage.set(null) e avisar o app com
  //   window.dispatchEvent(new CustomEvent('auth:expired', { detail: { path } }))
  // para o AuthContext deslogar e mandar para /login?redirect=<página atual>.
  // Cuidado: um 401 no próprio /api/auth/login é "senha errada", não "sessão expirada".
  void path;
}

/** Tenta ler a mensagem de erro que o Spring devolveu (ProblemDetail, @ControllerAdvice ou texto). */
async function readError(res) {
  const type = res.headers.get('content-type') || '';
  if (type.includes('json')) {
    const body = await res.json().catch(() => null);
    return { message: body?.message || body?.detail || body?.error, details: body };
  }
  const text = await res.text().catch(() => '');
  return { message: text || undefined, details: null };
}

export async function request(path, { method = 'GET', body, headers = {}, auth = true, timeout = TIMEOUT_MS } = {}) {
  const isForm = body instanceof FormData;
  const token = auth ? tokenStorage.get() : null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(isForm ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    const msg = err.name === 'AbortError' ? 'O servidor demorou para responder.' : 'Não foi possível conectar ao servidor.';
    throw new ApiError(0, msg);
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    if (res.status === 401) handleUnauthorized(path);
    const { message, details } = await readError(res);
    throw new ApiError(res.status, message || `Erro ${res.status} em ${method} ${path}`, details);
  }
  if (res.status === 204) return null;
  const type = res.headers.get('content-type') || '';
  return type.includes('json') ? res.json() : res.text();
}

/** Atalhos: http.get('/api/product/'), http.post('/api/orders', pedido)... */
export const http = {
  get: (path, opts) => request(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => request(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => request(path, { ...opts, method: 'PUT', body }),
  patch: (path, body, opts) => request(path, { ...opts, method: 'PATCH', body }),
  delete: (path, opts) => request(path, { ...opts, method: 'DELETE' }),
};
