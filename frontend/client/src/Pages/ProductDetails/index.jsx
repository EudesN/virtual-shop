import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductGallery from './ProductGallery';
import ProductCard from '../../components/ProductCard';
import Newsletter from '../../components/Newsletter';
import Footer from '../../components/Footer';
import { 
  FaStar, 
  FaHeart, 
  FaRegHeart, 
  FaShoppingCart, 
  FaTruck, 
  FaShieldAlt, 
  FaUndoAlt, 
  FaRuler,
  FaCheck,
  FaShareAlt,
  FaMinus,
  FaPlus,
  FaFire
} from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

import { catalogDatabase } from '../../data/catalog';

const relatedProductsMock = [
  {
    id: 3,
    name: 'Calça Alfaiataria Pregas Sandstone',
    category: 'Calças',
    price: 349.90,
    oldPrice: 429.90,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 210,
    badge: 'Atelier',
    isPopular: true
  },
  {
    id: 4,
    name: 'Vestido Midi Seda Pura Ambar',
    category: 'Vestidos',
    price: 520.00,
    oldPrice: 650.00,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    reviews: 142,
    badge: 'Tendência',
    isPopular: true
  },
  {
    id: 5,
    name: 'Sneaker Minimalista Couro Nappa Branco',
    category: 'Calçados',
    price: 489.90,
    oldPrice: 589.90,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 580,
    badge: 'Atelier',
    isPopular: true
  },
  {
    id: 6,
    name: 'Trench Coat Oversized Sand',
    category: 'Jaquetas',
    price: 850.00,
    oldPrice: 1100.00,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviews: 164,
    badge: 'Clássico',
    isPopular: true
  }
];

import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const initialReviewsMock = [
  {
    id: 1,
    name: 'Helena Albuquerque',
    verified: true,
    rating: 5,
    date: '24 de Agosto, 2026',
    sizePurchased: 'M',
    fit: 'Fiel ao tamanho',
    title: 'Acabamento primoroso e caimento excepcional!',
    comment: 'Completamente apaixonada pela estrutura e pela maciez do tecido. O forro interno em cetim desliza perfeitamente e os botões em madrepérola natural dão o toque de elegância sutil característico da Clothes Store.'
  },
  {
    id: 2,
    name: 'Carolina Bittencourt',
    verified: true,
    rating: 5,
    date: '18 de Agosto, 2026',
    sizePurchased: 'P',
    fit: 'Fiel ao tamanho',
    title: 'Uma verdadeira obra de alfaiataria.',
    comment: 'Superou todas as minhas expectativas. A silhueta é alongada e moderna, ideal para reuniões executivas e jantares formais. Recebi diversos elogios no primeiro dia de uso.'
  },
  {
    id: 3,
    name: 'Beatriz Fontes',
    verified: true,
    rating: 4,
    date: '05 de Agosto, 2026',
    sizePurchased: 'G',
    fit: 'Ligeiramente amplo',
    title: 'Qualidade impecável, corte elegante',
    comment: 'O tecido respira super bem e tem um toque muito nobre. Recomendo conferir a tabela de medidas com calma para escolher o caimento desejado.'
  }
];

export const ProductDetails = () => {
  const { id } = useParams();
  const productId = parseInt(id) || 1;
  const { addToCart } = useCart();
  const { 
    isWishlisted, 
    toggleWishlist, 
    customLists = [], 
    addProductToList, 
    createCustomList,
    isProductInList 
  } = useWishlist();

  // Find product or fallback to database item
  const product = catalogDatabase.find(p => p.id === productId) || catalogDatabase[0];
  const isFav = isWishlisted(product.id);

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || 'Natural');
  const [selectedSize, setSelectedSize] = useState('P');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('descricao');
  const [addedAlert, setAddedAlert] = useState(false);
  const [showListModal, setShowListModal] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [listSuccessToast, setListSuccessToast] = useState(null);

  // Reviews State
  const [userReviews, setUserReviews] = useState([]);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReviewForm, setNewReviewForm] = useState({
    name: '',
    rating: 5,
    sizePurchased: 'M',
    title: '',
    comment: ''
  });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReviewForm.name || !newReviewForm.title || !newReviewForm.comment) return;

    const createdReview = {
      id: Date.now(),
      name: newReviewForm.name,
      verified: true,
      rating: newReviewForm.rating,
      date: 'Hoje',
      sizePurchased: newReviewForm.sizePurchased,
      fit: 'Fiel ao tamanho',
      title: newReviewForm.title,
      comment: newReviewForm.comment
    };

    setUserReviews([createdReview, ...userReviews]);
    setShowReviewModal(false);
    setNewReviewForm({
      name: '',
      rating: 5,
      sizePurchased: 'M',
      title: '',
      comment: ''
    });
    alert('Sua avaliação foi publicada com sucesso! Agradecemos sua contribuição.');
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      brand: product.brand,
      color: selectedColor,
      size: selectedSize,
      price: product.price,
      originalPrice: product.originalPrice,
      discount: product.discount,
      quantity: quantity,
      images: product.images,
      soldCount: product.soldCount || 184
    });

    setAddedAlert(true);
    setTimeout(() => {
      setAddedAlert(false);
    }, 4000);
  };

  const handleDecreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncreaseQty = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="bg-cream min-h-screen py-8">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-sand-taupe font-semibold mb-6">
          <Link to="/" className="hover:text-midnight transition-colors">Início</Link>
          <span>&gt;</span>
          <Link to="/produtos" className="hover:text-midnight transition-colors">Coleções</Link>
          <span>&gt;</span>
          <span className="text-midnight truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Success Added to Cart Toast Alert */}
        {addedAlert && (
          <div className="mb-6 p-4 rounded-2xl bg-teal text-cream flex items-center justify-between border border-teal-light/30 shadow-lg animate-fade-in">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-teal-light text-teal flex items-center justify-center text-sm font-black">
                ✓
              </span>
              <div>
                <p className="text-xs font-bold">Item adicionado com sucesso à sua sacola!</p>
                <p className="text-[11px] text-sand-stone">{product.name} • Tam: {selectedSize} • Cor: {selectedColor.name}</p>
              </div>
            </div>
            <Link to="/produtos" className="text-xs font-bold text-sand hover:text-white underline ml-4">
              Ver Sacola &rarr;
            </Link>
          </div>
        )}

        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white p-6 sm:p-10 rounded-4xl border border-cream-dark shadow-warm">
          
          {/* Left Column: Image Carousel / Gallery (5 cols) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <ProductGallery 
              images={product.images} 
              discount={product.discount} 
              badge="Curadoria '26"
            />
          </div>

          {/* Right Column: Product Information & Purchase Actions (6 cols) */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between">
            <div>
              
              {/* 1. Brand & Collection in smaller size */}
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-dark">
                  {product.brand}
                </span>
                <button 
                  type="button" 
                  className="text-sand-taupe hover:text-midnight p-1 transition-colors"
                  title="Compartilhar Peça"
                >
                  <FaShareAlt size={14} />
                </button>
              </div>

              {/* 2. Product Title in Highlight & Bold */}
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-midnight tracking-tight leading-tight mb-3">
                {product.name}
              </h1>

              {/* 3. Star Rating with Numerical Score right next to it */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-cream-dark">
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i} 
                      className={`text-xs ${i < Math.floor(product.rating) ? 'text-gold fill-current' : 'text-cream-dark'}`} 
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="font-extrabold text-midnight">{product.rating.toFixed(1)}</span>
                  <span className="text-sand-taupe font-medium">• ({product.reviewsCount} avaliações de clientes)</span>
                </div>
              </div>

              {/* 4. Availability Status Indicator (Em estoque, Últimas unidades, Esgotado) */}
              <div className="mb-5 flex items-center gap-3">
                {product.stockStatus === 'em-estoque' && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-3 py-1 rounded-full text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Em Estoque (Pronta Entrega)
                  </span>
                )}
                {product.stockStatus === 'ultimas-unidades' && (
                  <span className="inline-flex items-center gap-1.5 bg-orange-50 text-amber border border-amber/30 px-3 py-1 rounded-full text-xs font-bold">
                    <FaFire className="text-xs text-amber" />
                    Últimas Unidades (Apenas {product.stockCount} peças restantes)
                  </span>
                )}
                {product.stockStatus === 'esgotado' && (
                  <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-600 border border-gray-200 px-3 py-1 rounded-full text-xs font-bold">
                    Esgotado no momento
                  </span>
                )}
              </div>

              {/* 5. Pricing Section (Original Price strike-through with opaque color + New Price in highlight) */}
              <div className="flex items-baseline gap-3.5 mb-6">
                {product.originalPrice && (
                  <span className="text-base sm:text-lg text-sand-taupe line-through opacity-75">
                    R$ {product.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="font-display text-3xl sm:text-4xl font-black text-midnight tracking-tight">
                  R$ {product.price.toFixed(2)}
                </span>
                {product.discount > 0 && (
                  <span className="bg-amber/10 text-amber border border-amber/30 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                    Economia de {product.discount}%
                  </span>
                )}
              </div>

              {/* 6. Product Description */}
              <div className="mb-6">
                <p className="text-xs sm:text-sm text-walnut-light leading-relaxed font-light">
                  {product.description}
                </p>
              </div>

              {/* 7. Color Selection Swatches */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-midnight">
                    Cor: <span className="text-amber font-bold normal-case tracking-normal ml-1">{selectedColor.name}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor.hex === color.hex;
                    return (
                      <button
                        key={color.hex}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs ${
                          color.border ? 'border border-sand-stone' : ''
                        } ${isSelected ? 'ring-2 ring-offset-2 ring-midnight scale-110' : 'hover:scale-105'}`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {isSelected && (
                          <FaCheck className={`text-[10px] ${color.hex === '#FFFFFF' ? 'text-midnight' : 'text-white'}`} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 8. Size Selection Grid & Size Guide */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-midnight">
                    Selecione o Tamanho
                  </span>
                  <button 
                    type="button"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber hover:underline cursor-pointer"
                  >
                    <FaRuler className="text-[10px]" />
                    <span>Guia de Medidas</span>
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2.5">
                  {product.sizes.map((item) => {
                    const isSelected = selectedSize === item.size;
                    const isOutOfStock = item.stock === 0;

                    return (
                      <button
                        key={item.size}
                        type="button"
                        disabled={isOutOfStock}
                        onClick={() => setSelectedSize(item.size)}
                        className={`py-3 px-2 rounded-2xl text-xs font-extrabold transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
                          isOutOfStock 
                            ? 'bg-gray-100 text-gray-300 border border-gray-200 cursor-not-allowed opacity-60 line-through'
                            : isSelected
                              ? 'bg-midnight text-cream shadow-warm border border-midnight scale-102'
                              : 'bg-cream text-midnight hover:bg-cream-dark border border-cream-dark'
                        }`}
                      >
                        <span>{item.size}</span>
                        <span className={`text-[9px] font-semibold mt-0.5 ${isSelected ? 'text-sand' : 'text-sand-taupe'}`}>
                          {isOutOfStock ? 'Esgotado' : `${item.stock} un.`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 9 & 10 & 11: Quantity, High-Contrast Add to Cart & Wishlist Heart Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
                
                {/* Quantity Buttons */}
                <div className="flex items-center justify-between bg-cream-warm border border-cream-dark rounded-full p-1.5 h-[52px] min-w-[130px] shrink-0">
                  <button
                    type="button"
                    onClick={handleDecreaseQty}
                    className="w-9 h-9 rounded-full bg-white hover:bg-midnight hover:text-white text-midnight flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                    title="Diminuir Quantidade"
                  >
                    <FaMinus className="text-[10px]" />
                  </button>
                  
                  <span className="font-extrabold text-sm text-midnight px-3">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncreaseQty}
                    className="w-9 h-9 rounded-full bg-white hover:bg-midnight hover:text-white text-midnight flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                    title="Aumentar Quantidade"
                  >
                    <FaPlus className="text-[10px]" />
                  </button>
                </div>

                {/* Prominent High-Contrast Add to Cart Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-[52px] bg-midnight-soft hover:bg-amber text-white font-extrabold text-xs uppercase tracking-widest rounded-full transition-all duration-500 shadow-warm-lg hover:shadow-gold flex items-center justify-center gap-2.5 active:scale-98 cursor-pointer"
                >
                  <FaShoppingCart className="text-sm" />
                  <span>Adicionar à Sacola</span>
                </button>

                {/* Wishlist Heart Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`w-[52px] h-[52px] rounded-full border border-cream-dark flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                    isFav 
                      ? 'bg-rose-50 border-rose-200 text-rose-500 shadow-gold' 
                      : 'bg-cream text-midnight hover:bg-white hover:text-rose-500'
                  }`}
                  title={isFav ? "Remover da Lista de Desejos" : "Salvar na Lista de Desejos"}
                >
                  {isFav ? (
                    <FaHeart className="text-lg text-rose-500 animate-pulse" />
                  ) : (
                    <FaRegHeart className="text-lg" />
                  )}
                </button>

                {/* Save to Custom List Collection Button */}
                <button
                  type="button"
                  onClick={() => setShowListModal(true)}
                  className="px-4 h-[52px] rounded-full border border-cream-dark bg-cream hover:bg-cream-warm text-midnight text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-2"
                  title="Salvar em uma Lista Personalizada"
                >
                  <span className="w-2 h-2 rounded-full bg-amber" />
                  <span className="hidden sm:inline">Coleções</span>
                </button>
              </div>

              {/* Trust Badges Strip (Frete, Troca e Segurança) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-cream rounded-2xl border border-cream-dark">
                <div className="flex items-center gap-2.5 text-[11px] text-walnut-light font-semibold">
                  <FaTruck className="text-sm text-gold shrink-0" />
                  <span>Frete cortesia Brasil acima de R$ 199</span>
                </div>
                <div className="flex items-center gap-2.5 text-[11px] text-walnut-light font-semibold">
                  <FaUndoAlt className="text-sm text-gold shrink-0" />
                  <span>30 dias para trocas ou devolução</span>
                </div>
                <div className="flex items-center gap-2.5 text-[11px] text-walnut-light font-semibold">
                  <FaShieldAlt className="text-sm text-gold shrink-0" />
                  <span>Curadoria e procedência oficial</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Comprehensive Product Info & Customer Reviews Section */}
        <div className="mt-12 bg-cream rounded-4xl p-6 sm:p-10 border border-cream-dark shadow-warm">
          
          {/* Tab Navigation */}
          <div className="flex items-center gap-6 border-b border-cream-dark pb-4 mb-8 overflow-x-auto no-scrollbar">
            {[
              { id: 'descricao', label: 'Descrição & Conceito' },
              { id: 'detalhes', label: 'Detalhes & Especificações' },
              { id: 'avaliacoes', label: `Avaliações dos Clientes (${product.reviews + userReviews.length})` },
              { id: 'envio', label: 'Prazos de Envio & Devolução' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-extrabold uppercase tracking-wider pb-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'text-midnight border-b-2 border-gold'
                    : 'text-sand-taupe hover:text-midnight'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Descrição & Conceito */}
          {activeTab === 'descricao' && (
            <div className="space-y-6 animate-fade-in max-w-4xl">
              <div>
                <h3 className="font-editorial text-xl font-bold text-midnight-soft mb-3">
                  A Inspiração do Atelier Clothes Store
                </h3>
                <p className="text-xs sm:text-sm text-walnut-light leading-relaxed font-light mb-4">
                  {product.description}
                </p>
                <p className="text-xs sm:text-sm text-walnut-light leading-relaxed font-light">
                  Desenvolvida com proporções arquitetônicas e acabamentos executados manualmente, esta peça celebra a união entre a alfaiataria clássica europeia e a praticidade cosmopolita contemporânea. Cada costura interna é estruturada para conferir caimento impecável ao longo de todo o dia.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F2EFE9]">
                <div className="p-4 rounded-2xl bg-cream border border-cream-dark">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber block mb-1">Corte & Caimento</span>
                  <p className="text-xs text-midnight-soft font-bold">Alfaiataria Estruturada</p>
                  <p className="text-[11px] text-sand-taupe mt-0.5 font-light">Valoriza a silhueta com fluidez natural.</p>
                </div>
                <div className="p-4 rounded-2xl bg-cream border border-cream-dark">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber block mb-1">Sustentabilidade</span>
                  <p className="text-xs text-midnight-soft font-bold">Fibras 100% Rastreáveis</p>
                  <p className="text-[11px] text-sand-taupe mt-0.5 font-light">Tingimento vegetal de baixo impacto.</p>
                </div>
                <div className="p-4 rounded-2xl bg-cream border border-cream-dark">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber block mb-1">Origem</span>
                  <p className="text-xs text-midnight-soft font-bold">Confecção Artesanal</p>
                  <p className="text-[11px] text-sand-taupe mt-0.5 font-light">Produzido em tiragem numerada e limitada.</p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Detalhes & Especificações */}
          {activeTab === 'detalhes' && (
            <div className="space-y-6 animate-fade-in max-w-4xl">
              <div>
                <h3 className="font-editorial text-xl font-bold text-midnight-soft mb-3">
                  Especificações Técnicas da Peça
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-cream border border-cream-dark text-xs text-walnut-light">
                      <span className="w-2 h-2 rounded-full bg-[#BB6C43] mt-1 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#F2EFE9]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-midnight-soft mb-2">Cuidados & Lavagem Especializada</h4>
                <div className="space-y-1.5 text-xs text-walnut-light font-light">
                  <p>• Lavagem profissional a seco ou manual delicada com sabão neutro.</p>
                  <p>• Não utilizar secadora tambor. Secar à sombra na horizontal.</p>
                  <p>• Passar ferro a vapor com temperatura máxima de 110°C.</p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Avaliações & Comentários de Clientes (Reviews) */}
          {activeTab === 'avaliacoes' && (
            <div className="space-y-8 animate-fade-in">
              
              {/* Review Ratings Summary Box */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 rounded-3xl bg-cream border border-cream-dark">
                
                {/* Score Column (4 cols) */}
                <div className="md:col-span-4 text-center md:text-left flex flex-col justify-center border-b md:border-b-0 md:border-r border-cream-dark pb-6 md:pb-0 md:pr-6">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold block mb-1">
                    Classificação Geral
                  </span>
                  <div className="flex items-baseline justify-center md:justify-start gap-2">
                    <span className="font-display text-5xl font-black text-midnight">
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="text-sm font-bold text-sand-taupe">/ 5.0</span>
                  </div>
                  
                  <div className="flex items-center justify-center md:justify-start gap-1 text-gold my-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-sm fill-current" />
                    ))}
                  </div>

                  <p className="text-xs text-walnut-light font-semibold">
                    Baseado em <b>{product.reviews + userReviews.length}</b> avaliações reais de clientes
                  </p>
                  <span className="text-[11px] text-emerald-700 font-bold mt-1 block">
                    ✓ 98% dos compradores recomendam este item
                  </span>
                </div>

                {/* Rating Distribution Bars (5 cols) */}
                <div className="md:col-span-5 flex flex-col justify-center space-y-2 text-xs">
                  {[
                    { stars: 5, pct: 84 },
                    { stars: 4, pct: 12 },
                    { stars: 3, pct: 3 },
                    { stars: 2, pct: 1 },
                    { stars: 1, pct: 0 }
                  ].map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <span className="w-8 text-right font-bold text-midnight-soft">{row.stars} ★</span>
                      <div className="flex-1 h-2 bg-[#EAE5DF] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-amber-500 rounded-full"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-[11px] text-sand-taupe font-semibold">{row.pct}%</span>
                    </div>
                  ))}
                </div>

                {/* Write Review Button (3 cols) */}
                <div className="md:col-span-3 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-cream-dark pt-6 md:pt-0 md:pl-6">
                  <span className="text-xs text-walnut-light text-center mb-3 font-light">
                    Já comprou ou experimentou esta peça?
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(true)}
                    className="px-6 py-3 bg-midnight-soft hover:bg-[#BB6C43] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer shadow-md text-center"
                  >
                    Escrever Avaliação
                  </button>
                </div>

              </div>

              {/* Verified Customer Reviews Feed */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between pb-2 border-b border-[#F2EFE9]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-midnight-soft">
                    Depoimentos de Compradores Verificados
                  </h4>
                  <span className="text-xs text-sand-taupe">Ordenado pelos mais recentes</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[...userReviews, ...initialReviewsMock].map((rev) => (
                    <div key={rev.id} className="p-5 rounded-3xl bg-cream border border-cream-dark flex flex-col justify-between">
                      <div>
                        {/* Reviewer Header */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs font-black">
                              {rev.name.charAt(0)}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-midnight-soft">{rev.name}</span>
                                {rev.verified && (
                                  <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.2 rounded">
                                    Verificado
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-sand-taupe">{rev.date} • Tamanho: {rev.sizePurchased}</span>
                            </div>
                          </div>

                          <div className="flex items-center text-amber-500 text-xs">
                            {[...Array(5)].map((_, i) => (
                              <FaStar key={i} className={i < rev.rating ? 'fill-current' : 'text-[#EAE5DF]'} />
                            ))}
                          </div>
                        </div>

                        {/* Title & Body */}
                        <h5 className="text-xs font-bold text-midnight-soft mt-2 mb-1">{rev.title}</h5>
                        <p className="text-xs text-walnut-light font-light leading-relaxed">
                          "{rev.comment}"
                        </p>
                      </div>

                      <div className="mt-4 pt-2 border-t border-cream-dark/60 flex items-center justify-between text-[10px] text-sand-taupe">
                        <span>Caimento: <b className="text-midnight-soft">{rev.fit || 'Fiel ao tamanho'}</b></span>
                        <span className="text-emerald-700 font-bold">✓ Recomenda este produto</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Tab 4: Prazos de Envio & Devolução */}
          {activeTab === 'envio' && (
            <div className="space-y-4 text-xs text-walnut-light font-light animate-fade-in max-w-3xl">
              <div className="p-4 rounded-2xl bg-cream border border-cream-dark">
                <h4 className="font-bold text-midnight-soft mb-1">Capitais & Regiões Metropolitanas</h4>
                <p>Entrega expressa via transportadora segurada de 2 a 4 dias úteis.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cream border border-cream-dark">
                <h4 className="font-bold text-midnight-soft mb-1">Demais Cidades e Estados</h4>
                <p>Envio rastreado via Correios Sedex de 4 a 7 dias úteis.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cream border border-cream-dark">
                <h4 className="font-bold text-midnight-soft mb-1">Política de Troca Gratuita</h4>
                <p>Você tem até 30 dias após o recebimento para solicitar a troca sem custos através do painel Minha Conta.</p>
              </div>
            </div>
          )}

        </div>

        {/* Modal: Escrever Nova Avaliação */}
        {showReviewModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-lg w-full border border-cream-dark shadow-2xl">
              <h3 className="font-editorial text-xl font-bold text-midnight-soft mb-1">Avaliar este Produto</h3>
              <p className="text-xs text-sand-taupe mb-4">Compartilhe sua experiência de caimento, tecido e acabamento:</p>

              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
                {/* Rating Selector */}
                <div>
                  <label className="block font-bold text-midnight-soft mb-1">Sua Nota *</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewForm({ ...newReviewForm, rating: star })}
                        className="text-2xl text-amber-500 cursor-pointer transition-transform hover:scale-110"
                      >
                        <FaStar className={star <= newReviewForm.rating ? 'fill-current' : 'text-gray-200'} />
                      </button>
                    ))}
                    <span className="font-bold text-midnight-soft ml-2">{newReviewForm.rating} de 5 estrelas</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-midnight-soft mb-1">Seu Nome *</label>
                    <input
                      type="text"
                      required
                      value={newReviewForm.name}
                      onChange={(e) => setNewReviewForm({ ...newReviewForm, name: e.target.value })}
                      placeholder="Ex: Maria Clara"
                      className="w-full px-3.5 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-amber"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-midnight-soft mb-1">Tamanho Comprado</label>
                    <select
                      value={newReviewForm.sizePurchased}
                      onChange={(e) => setNewReviewForm({ ...newReviewForm, sizePurchased: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-amber"
                    >
                      <option value="PP">PP</option>
                      <option value="P">P</option>
                      <option value="M">M</option>
                      <option value="G">G</option>
                      <option value="GG">GG</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-midnight-soft mb-1">Título da Avaliação *</label>
                  <input
                    type="text"
                    required
                    value={newReviewForm.title}
                    onChange={(e) => setNewReviewForm({ ...newReviewForm, title: e.target.value })}
                    placeholder="Ex: Caimento perfeito e tecido de altíssima qualidade!"
                    className="w-full px-3.5 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-amber"
                  />
                </div>

                <div>
                  <label className="block font-bold text-midnight-soft mb-1">Seu Comentário *</label>
                  <textarea
                    rows={4}
                    required
                    value={newReviewForm.comment}
                    onChange={(e) => setNewReviewForm({ ...newReviewForm, comment: e.target.value })}
                    placeholder="Descreva detalhes como textura do tecido, forro, acabamentos e caimento no corpo..."
                    className="w-full p-3 rounded-2xl bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-amber"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-midnight-soft hover:bg-[#BB6C43] text-white font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Publicar Avaliação
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-5 py-3 bg-cream text-midnight-soft font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Salvar em Lista / Coleção Personalizada */}
        {showListModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-md w-full border border-cream-dark shadow-2xl">
              <h3 className="font-editorial text-xl font-bold text-midnight-soft mb-1">
                Salvar em Coleção
              </h3>
              <p className="text-xs text-sand-taupe mb-4">
                Adicione <b>"{product.name}"</b> a uma das suas listas de inspiração:
              </p>

              <div className="max-h-48 overflow-y-auto space-y-2 mb-4 pr-1">
                {customLists.map((list) => {
                  const alreadyIn = isProductInList(list.id, product.id);
                  return (
                    <div
                      key={list.id}
                      className="p-3 rounded-2xl bg-cream border border-cream-dark flex items-center justify-between"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-midnight-soft">{list.name}</h4>
                        <span className="text-[10px] text-sand-taupe">
                          {list.items ? list.items.length : 0} itens
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={alreadyIn}
                        onClick={() => {
                          const added = addProductToList(list.id, product);
                          if (added) {
                            setListSuccessToast(`Adicionado a "${list.name}"!`);
                            setTimeout(() => setListSuccessToast(null), 3000);
                          }
                          setShowListModal(false);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          alreadyIn
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-midnight-soft hover:bg-[#BB6C43] text-white shadow-xs'
                        }`}
                      >
                        {alreadyIn ? '✓ Já na Lista' : '+ Adicionar'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Quick Create New List */}
              <div className="pt-3 border-t border-[#F2EFE9]">
                <span className="text-[11px] font-bold text-midnight-soft block mb-1.5">Ou crie uma nova lista:</span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Nome da nova lista..."
                    className="flex-1 px-3.5 py-2 bg-cream border border-cream-dark rounded-full text-xs text-midnight-soft focus:outline-none focus:ring-2 focus:ring-amber"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newListName.trim()) return;
                      const newId = createCustomList(newListName.trim());
                      addProductToList(newId, product);
                      setListSuccessToast(`Lista "${newListName.trim()}" criada e produto adicionado!`);
                      setTimeout(() => setListSuccessToast(null), 3000);
                      setNewListName('');
                      setShowListModal(false);
                    }}
                    className="px-4 py-2 bg-midnight-soft hover:bg-[#BB6C43] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shrink-0"
                  >
                    Criar & Salvar
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F2EFE9] flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowListModal(false)}
                  className="px-5 py-2 bg-cream text-midnight-soft text-xs font-bold rounded-full transition-colors cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* List Success Toast */}
        {listSuccessToast && (
          <div className="fixed bottom-8 right-8 z-50 p-4 bg-midnight-soft text-white rounded-2xl shadow-2xl flex items-center gap-3 border border-[#BB6C43] animate-fade-in text-xs font-bold">
            <span className="w-6 h-6 rounded-full bg-[#BB6C43] flex items-center justify-center text-xs text-white">✓</span>
            <span>{listSuccessToast}</span>
          </div>
        )}

        {/* Related Products Section */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-cream-dark">
            <div>
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold block">
                Sugestões do Atelier
              </span>
              <h2 className="font-display text-2xl font-bold text-midnight">
                Você Também Pode Gostar
              </h2>
            </div>
            <Link to="/produtos" className="text-xs font-bold text-amber hover:underline flex items-center gap-1">
              <span>Ver Coleção Completa</span>
              <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProductsMock.map((item, index) => (
              <div key={item.id} className={`animate-fade-in-up stagger-${(index % 8) + 1}`}>
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Component */}
        <div className="mt-14">
          <Newsletter />
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default ProductDetails;
