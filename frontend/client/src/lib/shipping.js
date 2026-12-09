import { addBusinessDays, FREE_SHIPPING_THRESHOLD, masks } from './format';

// Faixas simplificadas pela região do CEP (1º dígito).
const REGION = {
  0: { name: 'SP Capital', base: 12.9, days: 2 },
  1: { name: 'SP Interior', base: 15.9, days: 3 },
  2: { name: 'RJ/ES', base: 18.9, days: 4 },
  3: { name: 'MG', base: 19.9, days: 4 },
  4: { name: 'BA/SE', base: 24.9, days: 6 },
  5: { name: 'PE/AL/PB/RN', base: 27.9, days: 7 },
  6: { name: 'CE/PI/MA/PA/AM/AP/RR/AC', base: 32.9, days: 9 },
  7: { name: 'DF/GO/TO/MT/MS/RO', base: 22.9, days: 5 },
  8: { name: 'PR/SC', base: 19.9, days: 4 },
  9: { name: 'RS', base: 21.9, days: 5 },
};

/**
 * Retorna as opções de frete para um CEP.
 * @param {string} cep
 * @param {number} subtotal valor dos produtos (para frete grátis)
 * @param {number} items quantidade total de itens (peso aproximado)
 */
export function quoteShipping(cep, subtotal = 0, items = 1) {
  const digits = masks.digits(cep);
  if (digits.length !== 8) return [];
  const region = REGION[digits[0]];
  const weightFee = Math.max(0, items - 1) * 2.5;
  const today = new Date();
  const free = subtotal >= FREE_SHIPPING_THRESHOLD;

  return [
    {
      id: 'economica',
      name: 'Econômica',
      carrier: 'Correios PAC',
      price: free ? 0 : +(region.base + weightFee).toFixed(2),
      days: region.days + 3,
    },
    {
      id: 'expressa',
      name: 'Expressa',
      carrier: 'Correios SEDEX',
      price: +(region.base * 1.8 + weightFee).toFixed(2),
      days: Math.max(1, region.days - 1),
    },
    ...(digits[0] === '0'
      ? [{ id: 'flash', name: 'Entrega Flash', carrier: 'Motoboy', price: 29.9, days: 0 }]
      : []),
  ].map((o) => ({
    ...o,
    region: region.name,
    eta: o.days === 0 ? 'Hoje, até 22h' : `até ${addBusinessDays(today, o.days).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}`,
  }));
}

/** Consulta o endereço na ViaCEP. Retorna null quando não encontra. */
export async function lookupCep(cep) {
  const digits = masks.digits(cep);
  if (digits.length !== 8) return null;
  try {
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
    const data = await res.json();
    if (data.erro) return null;
    return {
      street: data.logradouro,
      neighborhood: data.bairro,
      city: data.localidade,
      state: data.uf,
    };
  } catch {
    return null;
  }
}
