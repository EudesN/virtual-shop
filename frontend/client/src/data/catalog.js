/*
 * Dados de demonstração. Os campos seguem a entidade Product do backend
 * (shortDescription -> name, detailedDescription -> description, saleValue -> price,
 * costValue, brand, category, images) e acrescentam o que a loja precisa e o
 * backend ainda não tem (preço "de", variações de cor/tamanho com estoque, avaliações).
 */

/** Aceita um id de foto do Unsplash ou uma URL completa (imagens cadastradas no admin/backend). */
export const img = (id, w = 800) =>
  /^(https?:|data:|blob:|\/)/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  bomber: '1591047139829-d91aecb6caea',
  redDress: '1595777457583-95e059d581b8',
  leatherSneaker: '1549298916-b41d501d3772',
  jeansHanger: '1576995853123-5a10305d93c0',
  jeansStack: '1542272604-787c3835535d',
  whiteTee: '1521572163474-6864f9cf17ab',
  redBag: '1584917865442-de89df76afd3',
  blackSweater: '1534528741775-53994a69daeb',
  beigePants: '1517445312882-bc9910d016b7',
  skinnyJeans: '1582552938357-32b906df40cb',
  printTee: '1576566588028-4147f3842f27',
  stripedPants: '1509631179647-0177331693ae',
  blackTee: '1503342217505-b0a15ec3261c',
  rack: '1490481651871-ab68de25d43d',
  redHoodie: '1485230895905-ec40ba36b9bc',
  bracelet: '1611591437281-460bfbe1220a',
  purpleDress: '1566174053879-31528523f8ae',
  colorRunner: '1560769629-975ec94e6a86',
  redHighTop: '1552346154-21d32810aba3',
  watch: '1524805444758-089113d48a6d',
  printRack: '1520006403909-838d6b92c22e',
  yellowSet: '1515886657613-9f3515b0c78f',
  orangeAir: '1514989940723-e8e51635b782',
  pinkRunner: '1511556532299-8f662fc26c06',
  sunglasses: '1511499767150-a48a237f0083',
  shopping: '1483985988355-763728e1935b',
  summer: '1469334031218-e382a71b716b',
};

export const categories = [
  { id: 1, name: 'Camisetas & Tops', slug: 'camisetas', image: IMAGES.whiteTee },
  { id: 2, name: 'Calças & Jeans', slug: 'calcas', image: IMAGES.jeansStack },
  { id: 3, name: 'Vestidos', slug: 'vestidos', image: IMAGES.purpleDress },
  { id: 4, name: 'Casacos & Moletons', slug: 'casacos', image: IMAGES.redHoodie },
  { id: 5, name: 'Tênis', slug: 'tenis', image: IMAGES.colorRunner },
  { id: 6, name: 'Acessórios', slug: 'acessorios', image: IMAGES.sunglasses },
];

export const brands = [
  { id: 1, name: 'Urban Basic' },
  { id: 2, name: 'Denim Co.' },
  { id: 3, name: 'Bella Moda' },
  { id: 4, name: 'Street Lab' },
  { id: 5, name: 'Sprint' },
  { id: 6, name: 'Atelier CS' },
];

const COLORS = {
  preto: { name: 'Preto', hex: '#111113' },
  branco: { name: 'Branco', hex: '#FFFFFF' },
  off: { name: 'Off-white', hex: '#F3EEE4' },
  bege: { name: 'Bege', hex: '#D8C3A5' },
  caramelo: { name: 'Caramelo', hex: '#A8683A' },
  vermelho: { name: 'Vermelho', hex: '#C8262B' },
  azul: { name: 'Azul jeans', hex: '#4A6A8F' },
  azulEscuro: { name: 'Azul escuro', hex: '#26344A' },
  verde: { name: 'Verde', hex: '#3E6B4F' },
  ameixa: { name: 'Ameixa', hex: '#5B2049' },
  amarelo: { name: 'Amarelo', hex: '#F2B705' },
  rosa: { name: 'Rosa', hex: '#F2A7B5' },
  cinza: { name: 'Cinza', hex: '#9CA3AF' },
  dourado: { name: 'Dourado', hex: '#C9A24B' },
  laranja: { name: 'Laranja', hex: '#F07A22' },
};

const SIZES = {
  roupa: ['PP', 'P', 'M', 'G', 'GG'],
  jeans: ['36', '38', '40', '42', '44', '46'],
  tenis: ['35', '36', '37', '38', '39', '40', '41', '42', '43'],
  unico: ['Único'],
};

// Gerador determinístico para que o estoque/avaliações não mudem a cada reload.
const seeded = (seed) => () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

const buildSizes = (kind, id) => {
  const rnd = seeded(id * 7);
  return SIZES[kind].map((size) => ({ size, stock: rnd() < 0.15 ? 0 : Math.floor(rnd() * 12) + 1 }));
};

const daysAgo = (d) => new Date(Date.now() - d * 86400000).toISOString();

const raw = [
  [1, 'Jaqueta Bomber Suede Caramelo', 4, 6, 349.9, 449.9, 'roupa', ['caramelo', 'preto'], [IMAGES.bomber, IMAGES.rack], 40, 'Jaqueta bomber em suede sintético com toque macio, forro acetinado, punhos e barra em ribana. Um clássico que levanta qualquer look básico.', ['Suede sintético 100% poliéster', 'Forro acetinado', 'Bolsos laterais com zíper', 'Modelagem regular']],
  [2, 'Vestido Longo Fluido Vermelho', 3, 3, 279.9, 349.9, 'roupa', ['vermelho', 'preto'], [IMAGES.redDress, IMAGES.shopping], 12, 'Vestido longo em viscose fluida com saia ampla e decote V. Movimento leve, perfeito para eventos e dias quentes.', ['100% viscose', 'Decote V com amarração', 'Comprimento longo', 'Lavar à mão']],
  [3, 'Tênis Casual Couro Caramelo', 5, 5, 399.9, null, 'tenis', ['caramelo', 'preto'], [IMAGES.leatherSneaker], 60, 'Tênis casual de couro legítimo com solado de borracha e palmilha anatômica em EVA. Conforto para o dia todo.', ['Cabedal em couro legítimo', 'Solado de borracha antiderrapante', 'Palmilha em EVA removível']],
  [4, 'Calça Jeans Reta Lavagem Clara', 2, 2, 189.9, 229.9, 'jeans', ['azul'], [IMAGES.jeansHanger, IMAGES.skinnyJeans], 8, 'Calça jeans de corte reto e cintura média, em denim com elastano para mais mobilidade.', ['98% algodão, 2% elastano', 'Cintura média', 'Cinco bolsos', 'Lavagem clara']],
  [5, 'Calça Jeans Slim Escura', 2, 2, 199.9, null, 'jeans', ['azulEscuro', 'preto'], [IMAGES.jeansStack, IMAGES.jeansHanger], 90, 'Jeans slim de lavagem escura que funciona do escritório ao happy hour.', ['99% algodão, 1% elastano', 'Modelagem slim', 'Lavagem escura']],
  [6, 'Camiseta Básica Algodão Pima', 2, 1, 79.9, 99.9, 'roupa', ['branco', 'preto', 'cinza'], [IMAGES.whiteTee], 25, 'Camiseta básica em algodão Pima peruano: fio longo, toque sedoso e muito mais durabilidade.', ['100% algodão Pima', 'Gola careca com ribana', 'Modelagem regular']],
  [7, 'Bolsa de Mão Couro Vermelha', 6, 6, 459.9, 599.9, 'unico', ['vermelho', 'preto'], [IMAGES.redBag], 5, 'Bolsa estruturada em couro com alça de mão e alça transversal removível. Fecho metálico dourado.', ['Couro bovino', 'Alça transversal removível', 'Forro em tecido', 'Bolso interno com zíper']],
  [8, 'Suéter Tricô Gola Alta', 4, 6, 229.9, null, 'roupa', ['preto', 'off', 'bege'], [IMAGES.blackSweater], 70, 'Suéter de tricô com gola alta e caimento confortável. Básico de inverno que combina com tudo.', ['50% algodão, 50% acrílico', 'Gola alta dobrável', 'Punhos canelados']],
  [9, 'Calça Alfaiataria Wide Leg', 2, 3, 259.9, null, 'jeans', ['bege', 'preto'], [IMAGES.beigePants], 3, 'Calça de alfaiataria wide leg com cintura alta e pregas frontais. Elegante e confortável.', ['Tecido de alfaiataria com elastano', 'Cintura alta', 'Pregas frontais', 'Bolsos faca']],
  [10, 'Calça Jeans Skinny Destroyed', 2, 2, 169.9, 219.9, 'jeans', ['azul'], [IMAGES.skinnyJeans, IMAGES.jeansStack], 120, 'Jeans skinny com puídos nos joelhos e barra desfiada. Para quem gosta de visual despojado.', ['97% algodão, 3% elastano', 'Detalhes destroyed', 'Cintura média']],
  [11, 'Camiseta Oversized Estampada', 1, 4, 99.9, null, 'roupa', ['off', 'preto'], [IMAGES.printTee], 15, 'Camiseta oversized em malha encorpada com estampa frontal em silk.', ['100% algodão 30.1 penteado', 'Estampa em silk', 'Modelagem oversized']],
  [12, 'Calça Pantalona Listrada', 2, 3, 219.9, 269.9, 'roupa', ['verde', 'preto'], [IMAGES.stripedPants], 50, 'Pantalona listrada de cintura alta em tecido leve e fluido, com elástico atrás.', ['100% viscose', 'Cintura alta com elástico', 'Bolsos laterais']],
  [13, 'Camiseta Peace Preta', 1, 4, 89.9, null, 'roupa', ['preto', 'branco'], [IMAGES.blackTee], 30, 'Camiseta feminina de malha macia com estampa peace and love.', ['100% algodão', 'Estampa frontal', 'Modelagem regular']],
  [14, 'Moletom Oversized Vermelho', 4, 4, 239.9, 289.9, 'roupa', ['vermelho', 'cinza', 'preto'], [IMAGES.redHoodie], 6, 'Moletom flanelado por dentro com modelagem oversized e estampa nas costas.', ['80% algodão, 20% poliéster', 'Interior flanelado', 'Punhos e barra em ribana']],
  [15, 'Pulseira Riviera Banhada a Ouro', 6, 6, 149.9, null, 'unico', ['dourado'], [IMAGES.bracelet], 45, 'Pulseira riviera com zircônias cravejadas e banho de ouro 18k. Garantia de 1 ano no banho.', ['Banho de ouro 18k', 'Zircônias cravejadas', 'Fecho de segurança', 'Garantia de 1 ano']],
  [16, 'Vestido Ombro a Ombro Ameixa', 3, 3, 319.9, null, 'roupa', ['ameixa', 'preto'], [IMAGES.purpleDress], 4, 'Vestido midi ombro a ombro em crepe com elastano. Valoriza a silhueta sem perder o conforto.', ['95% poliéster, 5% elastano', 'Decote ombro a ombro', 'Comprimento midi']],
  [17, 'Tênis Runner Color Pop', 5, 5, 499.9, 599.9, 'tenis', ['branco', 'laranja'], [IMAGES.colorRunner], 10, 'Tênis de corrida com amortecimento em espuma responsiva e cabedal em mesh respirável.', ['Cabedal em mesh', 'Entressola em espuma responsiva', 'Drop 8 mm', 'Peso: 260 g (tam. 40)']],
  [18, 'Tênis Cano Alto Retrô', 5, 5, 649.9, null, 'tenis', ['vermelho', 'preto'], [IMAGES.redHighTop], 2, 'Tênis cano alto de inspiração retrô do basquete, em couro com recortes contrastantes.', ['Cabedal em couro', 'Cano alto acolchoado', 'Solado de borracha']],
  [19, 'Relógio Automático Couro', 6, 6, 899.9, 1099.9, 'unico', ['caramelo', 'preto'], [IMAGES.watch], 80, 'Relógio automático com fundo exibido, caixa de 41 mm em aço e pulseira de couro.', ['Movimento automático', 'Caixa em aço inoxidável 41 mm', 'Resistente à água 5 ATM', 'Pulseira em couro']],
  [20, 'Conjunto Moletom Amarelo', 4, 4, 339.9, null, 'roupa', ['amarelo', 'cinza'], [IMAGES.yellowSet], 1, 'Conjunto de blusão e calça jogger em moletom peluciado. Conforto com estilo para qualquer hora.', ['Blusão + calça jogger', 'Moletom peluciado', 'Cós com cordão']],
  [21, 'Tênis Air Street Laranja', 5, 5, 549.9, null, 'tenis', ['laranja', 'branco'], [IMAGES.orangeAir], 20, 'Tênis lifestyle com unidade de ar visível no calcanhar e cabedal em camurça e mesh.', ['Camurça e mesh', 'Amortecimento a ar', 'Solado de borracha waffle']],
  [22, 'Tênis Running Rosa', 5, 5, 459.9, 529.9, 'tenis', ['rosa', 'cinza'], [IMAGES.pinkRunner], 35, 'Tênis leve para corrida e academia com cabedal em knit e solado com boa tração.', ['Cabedal em knit', 'Solado de borracha', 'Palmilha macia']],
  [23, 'Óculos de Sol Redondo', 6, 6, 249.9, null, 'unico', ['dourado', 'preto'], [IMAGES.sunglasses], 9, 'Óculos de sol redondo com armação metálica fina e lentes com proteção UV400.', ['Proteção UV400', 'Armação metálica', 'Acompanha estojo e flanela']],
  [24, 'Top Cropped Canelado', 1, 3, 69.9, 89.9, 'roupa', ['verde', 'preto', 'off'], [IMAGES.summer], 7, 'Top cropped em malha canelada com alças finas. Básico de verão para combinar com tudo.', ['95% viscose, 5% elastano', 'Malha canelada', 'Alças finas']],
];

export const products = raw.map(
  ([id, name, categoryId, brandId, price, listPrice, sizeKind, colorKeys, images, age, description, details]) => {
    const rnd = seeded(id * 13);
    return {
      id,
      name,
      description,
      details,
      categoryId,
      brandId,
      price,
      listPrice,
      costValue: +(price * 0.45).toFixed(2),
      images,
      colors: colorKeys.map((k) => COLORS[k]),
      sizes: buildSizes(sizeKind, id),
      rating: +(3.9 + rnd() * 1.1).toFixed(1),
      reviewCount: Math.floor(rnd() * 380) + 6,
      soldCount: Math.floor(rnd() * 2400) + 20,
      createdAt: daysAgo(age),
      active: true,
    };
  },
);

const REVIEW_AUTHORS = ['Ana P.', 'Bruno S.', 'Camila R.', 'Diego M.', 'Fernanda L.', 'Gabriel T.', 'Juliana A.', 'Lucas F.', 'Mariana C.', 'Rafael O.'];
const REVIEW_TEXTS = [
  [5, 'Superou as expectativas', 'Qualidade excelente, tecido muito bom e chegou antes do prazo. Comprarei de novo!'],
  [5, 'Perfeito', 'Veste muito bem, a numeração está correta. Recomendo.'],
  [4, 'Muito bom', 'Gostei bastante, só achei a cor um pouco diferente da foto, mas nada que atrapalhe.'],
  [4, 'Bom custo-benefício', 'Pelo preço com desconto no Pix valeu muito a pena.'],
  [3, 'Ok', 'Produto bom, mas a forma é um pouco pequena. Sugiro pegar um tamanho acima.'],
  [5, 'Amei!', 'Acabamento impecável, embalagem caprichada. Virei cliente.'],
];

export const seedReviews = (productId) => {
  const rnd = seeded(productId * 31);
  return Array.from({ length: 4 }, (_, i) => {
    const [rating, title, text] = REVIEW_TEXTS[Math.floor(rnd() * REVIEW_TEXTS.length)];
    return {
      id: `seed-${productId}-${i}`,
      productId,
      author: REVIEW_AUTHORS[Math.floor(rnd() * REVIEW_AUTHORS.length)],
      rating,
      title,
      text,
      date: daysAgo(Math.floor(rnd() * 120) + 2),
      verified: rnd() > 0.3,
    };
  });
};

export const coupons = [
  { code: 'BEMVINDO10', type: 'percent', value: 10, minOrder: 0, description: '10% OFF na primeira compra' },
  { code: 'VIP20', type: 'percent', value: 20, minOrder: 500, description: '20% OFF em compras acima de R$ 500' },
  { code: 'FRETEGRATIS', type: 'shipping', value: 0, minOrder: 150, description: 'Frete econômico grátis acima de R$ 150' },
  { code: 'DESC30', type: 'fixed', value: 30, minOrder: 200, description: 'R$ 30 OFF acima de R$ 200' },
];

export const faq = [
  { q: 'Qual o prazo de entrega?', a: 'O prazo é calculado pelo CEP na página do produto, no carrinho e no checkout. Ele começa a contar após a confirmação do pagamento. Pagamentos via Pix e cartão são confirmados na hora; boleto em até 2 dias úteis.' },
  { q: 'Como funciona o frete grátis?', a: 'Compras acima de R$ 299 têm frete econômico grátis para todo o Brasil. Você também pode usar o cupom FRETEGRATIS em compras acima de R$ 150.' },
  { q: 'Quais as formas de pagamento?', a: 'Pix (com 5% de desconto), cartão de crédito em até 10x sem juros (parcela mínima de R$ 30) e boleto bancário.' },
  { q: 'Como faço uma troca ou devolução?', a: 'Você tem até 30 dias após o recebimento para trocar e 7 dias para desistir da compra (CDC). Acesse Minha conta > Pedidos, abra o pedido e clique em "Solicitar troca/devolução". A primeira troca é grátis.' },
  { q: 'Como acompanho meu pedido?', a: 'Em Minha conta > Pedidos você vê o status atualizado e o código de rastreio assim que o pedido é enviado.' },
  { q: 'Posso cancelar um pedido?', a: 'Sim, enquanto o pedido estiver como "Aguardando pagamento" ou "Pagamento aprovado" você pode cancelá-lo pela página do pedido. Após o envio, use a opção de devolução.' },
  { q: 'Esqueci minha senha. E agora?', a: 'Na tela de login clique em "Esqueci minha senha". Enviaremos um código de 6 dígitos para o seu e-mail, válido por 15 minutos.' },
];
