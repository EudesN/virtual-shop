const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const formatBRL = (value) => brl.format(Number(value) || 0);

export const PIX_DISCOUNT = 0.05;
export const MAX_INSTALLMENTS = 10;
export const MIN_INSTALLMENT = 30;
export const FREE_SHIPPING_THRESHOLD = 299;

export const pixPrice = (price) => price * (1 - PIX_DISCOUNT);

/** Maior número de parcelas sem juros respeitando a parcela mínima. */
export const installments = (price) => {
  const n = Math.max(1, Math.min(MAX_INSTALLMENTS, Math.floor(price / MIN_INSTALLMENT)));
  return { count: n, value: price / n };
};

export const discountPercent = (price, listPrice) =>
  listPrice && listPrice > price ? Math.round((1 - price / listPrice) * 100) : 0;

export const formatDate = (iso, opts = { day: '2-digit', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('pt-BR', opts);

export const addBusinessDays = (date, days) => {
  const d = new Date(date);
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) added++;
  }
  return d;
};

const onlyDigits = (v = '') => v.replace(/\D/g, '');

export const masks = {
  cep: (v) => onlyDigits(v).slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'),
  cpf: (v) =>
    onlyDigits(v)
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
  phone: (v) => {
    const d = onlyDigits(v).slice(0, 11);
    if (d.length <= 10) return d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2');
    return d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
  },
  card: (v) => onlyDigits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '),
  expiry: (v) => onlyDigits(v).slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2'),
  cvv: (v) => onlyDigits(v).slice(0, 4),
  digits: onlyDigits,
};

export const validators = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  cep: (v) => onlyDigits(v).length === 8,
  phone: (v) => onlyDigits(v).length >= 10,
  password: (v) => v.length >= 8 && /\d/.test(v) && /[a-zA-Z]/.test(v),
  cpf: (value) => {
    const c = onlyDigits(value);
    if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    const calc = (len) => {
      let sum = 0;
      for (let i = 0; i < len; i++) sum += Number(c[i]) * (len + 1 - i);
      const r = (sum * 10) % 11;
      return r === 10 ? 0 : r;
    };
    return calc(9) === Number(c[9]) && calc(10) === Number(c[10]);
  },
  card: (v) => {
    const d = onlyDigits(v);
    if (d.length < 13) return false;
    let sum = 0;
    for (let i = 0; i < d.length; i++) {
      let n = Number(d[d.length - 1 - i]);
      if (i % 2) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
    }
    return sum % 10 === 0;
  },
  expiry: (v) => {
    const [m, y] = v.split('/').map(Number);
    if (!m || !y || m > 12) return false;
    const exp = new Date(2000 + y, m);
    return exp > new Date();
  },
};

export const cardBrand = (number) => {
  const d = onlyDigits(number);
  if (/^4/.test(d)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard';
  if (/^3[47]/.test(d)) return 'Amex';
  if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(d)) return 'Elo';
  return d.length ? 'Cartão' : '';
};

export const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
