/*
 * Camada de integração com o backend Spring (backend/).
 *
 * Se VITE_API_URL estiver definida (ex.: VITE_API_URL=http://localhost:8080),
 * o catálogo e o cadastro usam os endpoints reais. Caso contrário, o frontend
 * funciona 100% em modo demonstração com os dados de src/data/catalog.js e
 * persistência no localStorage.
 *
 * Endpoints do backend usados aqui:
 *   GET  /api/product/                       -> lista de produtos
 *   GET  /api/category/                      -> categorias
 *   GET  /api/brand/                         -> marcas
 *   GET  /api/productImages/                 -> imagens (nome do arquivo)
 *   GET  /api/state/ , /api/city/            -> estados e cidades
 *   POST /api/customer/                      -> cadastro de cliente
 *   POST /api/person-management/password-code    -> envia código de recuperação
 *   POST /api/person-management/password-change  -> troca senha com o código
 *   POST|PUT|DELETE /api/product|category|brand/ -> painel administrativo
 *
 * Endpoints que AINDA NÃO existem no backend (ver docs/DOCUMENTACAO.md, seção 7).
 * Estão prontos aqui para você implementar no Spring e só ligar:
 *   POST /api/auth/login            -> { token }
 *   GET  /api/me                    -> usuário logado
 *   GET|POST|PUT|DELETE /api/me/addresses
 *   GET  /api/me/orders , POST /api/orders
 */

import { API_ENABLED, API_URL, request } from './http';

export { API_ENABLED, API_URL, AUTH_API_ENABLED } from './http';

/** Converte o Product do backend para o formato usado na loja. */
export const fromApiProduct = (p, images = []) => ({
  id: p.id,
  name: p.shortDescription,
  description: p.detailedDescription || '',
  details: [],
  price: p.saleValue,
  listPrice: null, // backend não possui "preço de"
  costValue: p.costValue,
  categoryId: p.category?.id ?? null,
  brandId: p.brand?.id ?? null,
  images: images.filter((i) => i.product?.id === p.id).map((i) => `${API_URL}/images/${i.name}`),
  colors: [],
  sizes: [{ size: 'Único', stock: 99 }], // backend não possui variações/estoque
  rating: 0,
  reviewCount: 0,
  soldCount: 0,
  createdAt: p.createdDate,
  active: true,
});

export const toApiProduct = (p) => ({
  id: p.id,
  shortDescription: p.name,
  detailedDescription: p.description,
  costValue: p.costValue,
  saleValue: p.price,
  brand: p.brandId ? { id: p.brandId } : null,
  category: p.categoryId ? { id: p.categoryId } : null,
});

export const catalogApi = {
  async load() {
    const [products, categories, brands, images] = await Promise.all([
      request('/api/product/'),
      request('/api/category/'),
      request('/api/brand/'),
      request('/api/productImages/').catch(() => []),
    ]);
    return {
      products: products.map((p) => fromApiProduct(p, images)),
      categories: categories.map((c) => ({ id: c.id, name: c.name, slug: String(c.id) })),
      brands: brands.map((b) => ({ id: b.id, name: b.name })),
    };
  },
  saveProduct: (p) => request('/api/product/', { method: p.id ? 'PUT' : 'POST', body: toApiProduct(p) }),
  deleteProduct: (id) => request(`/api/product/${id}`, { method: 'DELETE' }),
  saveTaxonomy: (kind, item) => request(`/api/${kind}/`, { method: item.id ? 'PUT' : 'POST', body: item }),
  deleteTaxonomy: (kind, id) => request(`/api/${kind}/${id}`, { method: 'DELETE' }),
  uploadImage: (productId, file) => {
    const form = new FormData();
    form.append('idProduct', productId);
    form.append('file', file);
    return request('/api/productImages/', { method: 'POST', body: form });
  },
};

/** Autenticação com JWT (Fase 2 do roteiro). Ative com VITE_API_AUTH=true. */
export const authApi = {
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password }, auth: false }),
  me: () => request('/api/me'),
  updateMe: (fields) => request('/api/me', { method: 'PUT', body: fields }),
  changePassword: (current, next) => request('/api/me/password', { method: 'PUT', body: { current, password: next } }),
};

/** Endereços do usuário logado (Fase 4 do roteiro). */
export const addressApi = {
  list: () => request('/api/me/addresses'),
  save: (addr) => request(`/api/me/addresses${addr.id ? `/${addr.id}` : ''}`, { method: addr.id ? 'PUT' : 'POST', body: addr }),
  remove: (id) => request(`/api/me/addresses/${id}`, { method: 'DELETE' }),
};

/** Pedidos (Fase 5 do roteiro). */
export const orderApi = {
  create: (order) => request('/api/orders', { method: 'POST', body: order }),
  mine: () => request('/api/me/orders'),
  get: (id) => request(`/api/me/orders/${id}`),
};

export const customerApi = {
  register: ({ name, cpf, email, phone, password }) =>
    request('/api/customer/', { method: 'POST', body: { name, cpf, email, phone, password }, auth: false }),
  requestRecoveryCode: (email) => request('/api/person-management/password-code', { method: 'POST', body: { email } }),
  changePassword: (email, recoveryCode, password) =>
    request('/api/person-management/password-change', { method: 'POST', body: { email, recoveryCode, password } }),
};
