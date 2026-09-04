import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Newsletter from '../../components/Newsletter';
import Footer from '../../components/Footer';
import { 
  FaMinus, 
  FaPlus, 
  FaTrashAlt, 
  FaCheck, 
  FaTruck, 
  FaTag, 
  FaShieldAlt, 
  FaLock, 
  FaArrowLeft, 
  FaCreditCard, 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcApplePay, 
  FaCcAmex,
  FaBarcode,
  FaShoppingBag,
  FaFire
} from 'react-icons/fa';
import { FaPix } from 'react-icons/fa6';
import { SiMercadopago } from 'react-icons/si';
import { FiArrowRight } from 'react-icons/fi';

export const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    selectedItems,
    subtotal,
    rawOriginalTotal,
    catalogDiscount,
    couponDiscount,
    finalTotal,
    appliedCoupon,
    shippingFee,
    setShippingFee,
    allSelected,
    selectAllItems,
    toggleItemSelect,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);
  const [cepInput, setCepInput] = useState('');
  const [cepCalculated, setCepCalculated] = useState(false);

  // Free shipping threshold (R$ 399)
  const freeShippingThreshold = 399;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.success) {
      setCouponInput('');
    }
  };

  const handleCalculateCep = (e) => {
    e.preventDefault();
    if (cepInput.length >= 8) {
      setCepCalculated(true);
      if (subtotal >= freeShippingThreshold) {
        setShippingFee(0);
      } else {
        setShippingFee(19.90);
      }
    }
  };

  const handleProceedToCheckout = () => {
    if (selectedItems.length === 0) {
      alert('Selecione ao menos um produto para prosseguir para o checkout.');
      return;
    }
    navigate('/checkout');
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
          <span className="text-midnight">Resumo da Compra & Sacola</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block mb-1">
              Finalização do Pedido
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight">
              Resumo da Compra
            </h1>
          </div>
          <span className="text-xs font-semibold text-sand-taupe">
            <b className="text-midnight">{selectedItems.length}</b> de <b className="text-midnight">{cartItems.length}</b> itens selecionados para pagamento
          </span>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart State */
          <div className="bg-white rounded-4xl p-12 text-center border border-cream-dark shadow-xs max-w-2xl mx-auto my-12">
            <div className="w-20 h-20 rounded-full bg-cream text-sand-taupe flex items-center justify-center mx-auto mb-4 border border-cream-dark">
              <FaShoppingBag className="text-3xl text-amber" />
            </div>
            <h2 className="font-editorial text-2xl font-bold text-midnight mb-2">Sua sacola está vazia</h2>
            <p className="text-xs text-sand-taupe max-w-md mx-auto mb-8 font-light leading-relaxed">
              Explore nossa nova coleção de outono e alfaiataria contemporânea para adicionar produtos à sua sacola.
            </p>
            <Link
              to="/produtos"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-midnight-soft hover:bg-amber text-white text-xs font-extrabold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md"
            >
              <span>Explorar Catálogo</span>
              <FiArrowRight />
            </Link>
          </div>
        ) : (
          /* Main Cart Content Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            
            {/* ================= LEFT COLUMN: ITEMS LIST & ACTIONS (7-8 cols) ================= */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              
              {/* Free Shipping Progress Notification */}
              <div className="bg-white p-5 rounded-3xl border border-cream-dark shadow-xs">
                <div className="flex items-center justify-between text-xs mb-2">
                  <div className="flex items-center gap-2 font-bold text-midnight">
                    <FaTruck className="text-amber" />
                    <span>
                      {subtotal >= freeShippingThreshold 
                        ? '🎉 Parabéns! Você ganhou Frete Cortesia para todo o Brasil!' 
                        : `Adicione mais R$ ${amountNeededForFreeShipping.toFixed(2)} para ganhar Frete Grátis!`}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-amber">
                    {progressToFreeShipping.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-cream-warm rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#BB6C43] to-[#C8906D] transition-all duration-500 rounded-full"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>

              {/* Items Card Container */}
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
                
                {/* Header Action: Select All / Deselect All */}
                <div className="flex items-center justify-between pb-4 border-b border-cream-warm mb-4">
                  <button
                    type="button"
                    onClick={() => selectAllItems(!allSelected)}
                    className="flex items-center gap-2 text-xs font-bold text-midnight hover:text-amber cursor-pointer transition-colors"
                  >
                    <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${allSelected ? 'bg-midnight-soft border-[#2C2523] text-white' : 'border-[#CCBEB1] bg-white'}`}>
                      {allSelected && <FaCheck className="text-[9px]" />}
                    </div>
                    <span>{allSelected ? 'Desmarcar Todos os Itens' : 'Selecionar Todos os Itens'}</span>
                  </button>

                  <span className="text-xs text-sand-taupe font-semibold">
                    {cartItems.length} {cartItems.length === 1 ? 'produto' : 'produtos'} no total
                  </span>
                </div>

                {/* Items List */}
                <div className="divide-y divide-[#F2EFE9]">
                  {cartItems.map((item) => (
                    <div 
                      key={`${item.id}-${item.color}-${item.size}`} 
                      className={`py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                        !item.selected ? 'opacity-50' : ''
                      }`}
                    >
                      {/* Checkbox + Image + Details */}
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        
                        {/* Item Checkbox */}
                        <button
                          type="button"
                          onClick={() => toggleItemSelect(item.id, item.color, item.size)}
                          className={`mt-4 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-all cursor-pointer ${
                            item.selected 
                              ? 'bg-midnight-soft border-[#2C2523] text-white shadow-xs' 
                              : 'border-[#CCBEB1] bg-white hover:border-[#2C2523]'
                          }`}
                          title={item.selected ? "Desmarcar para compra" : "Marcar para compra"}
                        >
                          {item.selected && <FaCheck className="text-[9px]" />}
                        </button>

                        {/* Thumbnail */}
                        <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden bg-cream border border-cream-dark shrink-0">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Text Information */}
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber">
                            {item.brand}
                          </span>
                          
                          {/* Product Title in Bold */}
                          <h3 className="font-editorial text-sm sm:text-base font-bold text-midnight truncate leading-snug">
                            {item.name}
                          </h3>

                          {/* Color & Size Info */}
                          <div className="flex flex-wrap items-center gap-2 text-xs text-walnut-light font-semibold mt-1">
                            <span className="bg-cream px-2 py-0.5 rounded-md border border-cream-dark">
                              Cor: <b className="text-midnight">{item.color}</b>
                            </span>
                            <span className="bg-cream px-2 py-0.5 rounded-md border border-cream-dark">
                              Tamanho: <b className="text-midnight">{item.size}</b>
                            </span>
                          </div>

                          {/* Sold Count Badge */}
                          <div className="flex items-center gap-1.5 text-[11px] text-amber font-bold mt-1.5">
                            <FaFire className="text-[10px]" />
                            <span>{item.soldCount} unidades vendidas</span>
                          </div>
                        </div>

                      </div>

                      {/* Right controls: Quantity, Prices & Delete */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 pl-8 sm:pl-0">
                        
                        {/* Prices */}
                        <div className="text-left sm:text-right">
                          {item.originalPrice > item.price && (
                            <span className="text-xs text-sand-taupe line-through block opacity-75">
                              R$ {(item.originalPrice * item.quantity).toFixed(2)}
                            </span>
                          )}
                          <span className="text-base sm:text-lg font-black text-midnight">
                            R$ {(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>

                        {/* Quantity controls + Trash button */}
                        <div className="flex items-center gap-3">
                          
                          <div className="flex items-center bg-cream border border-cream-dark rounded-full px-2.5 py-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.color, item.size, -1)}
                              disabled={item.quantity <= 1}
                              className="text-sand-taupe hover:text-midnight disabled:opacity-30 cursor-pointer p-0.5"
                              title="Diminuir"
                            >
                              <FaMinus className="text-[9px]" />
                            </button>
                            <span className="text-xs font-black text-midnight px-2.5">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.color, item.size, 1)}
                              className="text-sand-taupe hover:text-midnight cursor-pointer p-0.5"
                              title="Aumentar"
                            >
                              <FaPlus className="text-[9px]" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id, item.color, item.size)}
                            className="w-8 h-8 rounded-full bg-cream hover:bg-rose-50 text-sand-taupe hover:text-rose-600 flex items-center justify-center transition-colors border border-cream-dark cursor-pointer"
                            title="Remover do carrinho"
                          >
                            <FaTrashAlt size={12} />
                          </button>

                        </div>

                      </div>
                    </div>
                  ))}
                </div>

                {/* Back to shopping link */}
                <div className="pt-6 border-t border-cream-warm flex items-center justify-between">
                  <Link
                    to="/produtos"
                    className="inline-flex items-center gap-2 text-xs font-bold text-walnut-light hover:text-amber transition-colors"
                  >
                    <FaArrowLeft className="text-[10px]" />
                    <span>Continuar Comprando</span>
                  </Link>

                  <span className="text-xs text-sand-taupe">
                    Itens salvos com segurança na sua sacola.
                  </span>
                </div>

              </div>

            </div>

            {/* ================= RIGHT COLUMN: ORDER SUMMARY BOX (4-5 cols) ================= */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-6">
              
              {/* Order Summary Box */}
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-sm sticky top-24">
                
                <h3 className="font-editorial text-xl font-extrabold text-midnight mb-5 pb-3 border-b border-cream-warm">
                  Resumo do Pedido
                </h3>

                {/* Calculation Rows */}
                <div className="space-y-3.5 text-xs text-walnut-light pb-5 border-b border-cream-warm">
                  
                  {/* Subtotal of items */}
                  <div className="flex items-center justify-between">
                    <span>Valor dos itens ({selectedItems.length} selecionados):</span>
                    <span className="font-bold text-midnight">R$ {rawOriginalTotal.toFixed(2)}</span>
                  </div>

                  {/* Catalog Discount */}
                  {catalogDiscount > 0 && (
                    <div className="flex items-center justify-between text-amber font-semibold">
                      <span>Desconto de Coleção:</span>
                      <span>- R$ {catalogDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Coupon Discount */}
                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                      <div className="flex items-center gap-1.5">
                        <FaTag className="text-[10px]" />
                        <span>Cupom <b>{appliedCoupon.code}</b> ({appliedCoupon.discountPercent}%):</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>- R$ {couponDiscount.toFixed(2)}</span>
                        <button 
                          type="button" 
                          onClick={removeCoupon} 
                          className="text-[10px] text-emerald-900 underline hover:text-rose-600"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Shipping Fee */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span>Preço do Frete:</span>
                      {shippingFee === 0 && (
                        <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                          Grátis
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-midnight">
                      {shippingFee === 0 ? 'R$ 0,00' : `R$ ${shippingFee.toFixed(2)}`}
                    </span>
                  </div>

                  {/* Taxes / Fees */}
                  <div className="flex items-center justify-between text-[11px] text-sand-taupe">
                    <span>Taxas & Impostos:</span>
                    <span className="text-emerald-700 font-semibold">Inclusos</span>
                  </div>

                </div>

                {/* Final Total Price */}
                <div className="py-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-midnight block">
                      Total Final
                    </span>
                    <span className="text-[10px] text-sand-taupe">
                      Em até 10x sem juros no cartão
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-midnight tracking-tight">
                      R$ {finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Coupon Code Form (Optional) */}
                <div className="my-4 pt-4 border-t border-cream-warm">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-midnight mb-1.5">
                    Cupom de Desconto (Opcional)
                  </label>
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <FaTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Ex: CLOTHES10"
                        className="w-full pl-9 pr-3 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
                    >
                      Aplicar
                    </button>
                  </form>

                  {couponFeedback && (
                    <p className={`text-[11px] mt-1.5 font-semibold ${couponFeedback.success ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {couponFeedback.message}
                    </p>
                  )}

                  <p className="text-[10px] text-sand-taupe mt-1">
                    Dica: experimente o cupom <b className="text-amber">CLOTHES10</b> para 10% OFF.
                  </p>
                </div>

                {/* CEP Simulator */}
                <div className="my-4 pt-4 border-t border-cream-warm">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-midnight mb-1.5">
                    Simular Frete e Prazo
                  </label>
                  <form onSubmit={handleCalculateCep} className="flex gap-2">
                    <div className="relative flex-1">
                      <FaTruck className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type="text"
                        maxLength={9}
                        value={cepInput}
                        onChange={(e) => setCepInput(e.target.value)}
                        placeholder="00000-000"
                        className="w-full pl-9 pr-3 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-semibold text-midnight"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-cream hover:bg-[#EAE5DF] text-midnight text-xs font-bold rounded-full transition-colors cursor-pointer border border-cream-dark"
                    >
                      Calcular
                    </button>
                  </form>
                  {cepCalculated && (
                    <p className="text-[11px] text-emerald-700 font-semibold mt-1.5">
                      ✓ Entrega expressa estimada em 2 a 4 dias úteis ({shippingFee === 0 ? 'Frete Grátis' : 'R$ 19,90'}).
                    </p>
                  )}
                </div>

                {/* Primary Action Button: Seguir para o Checkout */}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleProceedToCheckout}
                    disabled={selectedItems.length === 0}
                    className="w-full py-4 bg-midnight-soft hover:bg-amber disabled:opacity-50 text-white font-extrabold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-xl flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
                  >
                    <FaLock className="text-xs" />
                    <span>Seguir para o Checkout</span>
                    <FiArrowRight className="text-sm" />
                  </button>
                </div>

                {/* Guarantee Subtext */}
                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-sand-taupe">
                  <FaShieldAlt className="text-[#304C53]" />
                  <span>Ambiente de pagamento seguro e criptografado</span>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ================= BOTTOM SECTION: FORMAS DE PAGAMENTO & BANDEIRAS ================= */}
        <div className="mt-14 bg-white p-8 sm:p-10 rounded-4xl border border-cream-dark shadow-xs">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block mb-1">
              Transações Seguras
            </span>
            <h3 className="font-editorial text-2xl font-bold text-midnight">
              Formas de Pagamento Disponíveis
            </h3>
            <p className="text-xs text-sand-taupe mt-1 font-light">
              Oferecemos as principais modalidades e bandeiras do mercado com aprovação em tempo real.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Payment Method 1: Cartões de Crédito */}
            <div className="p-5 rounded-3xl bg-cream border border-cream-dark flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs">
                    <FaCreditCard />
                  </div>
                  <h4 className="text-xs font-bold text-midnight">Cartões de Crédito</h4>
                </div>
                <p className="text-[11px] text-walnut-light leading-relaxed mb-4 font-light">
                  Parcele em até <b>10x sem juros</b> com proteção contra fraudes e estorno ágil.
                </p>
              </div>

              {/* Card Flags */}
              <div className="flex items-center gap-3 text-2xl text-walnut-light pt-2 border-t border-cream-dark">
                <FaCcVisa className="hover:text-midnight transition-colors" title="Visa" />
                <FaCcMastercard className="hover:text-amber transition-colors" title="Mastercard" />
                <FaCcAmex className="hover:text-[#304C53] transition-colors" title="American Express" />
                <span className="text-xs font-bold text-midnight bg-white px-2 py-0.5 rounded border border-cream-dark">Elo</span>
                <span className="text-xs font-bold text-midnight bg-white px-2 py-0.5 rounded border border-cream-dark">Hipercard</span>
              </div>
            </div>

            {/* Payment Method 2: PIX Instantâneo */}
            <div className="p-5 rounded-3xl bg-emerald-50/50 border border-emerald-200/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#304C53] text-[#AFE0E7] flex items-center justify-center text-xs">
                    <FaPix />
                  </div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-midnight">PIX Instantâneo</h4>
                    <span className="bg-emerald-600 text-white text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                      -5% OFF
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-walnut-light leading-relaxed mb-4 font-light">
                  Aprovação imediata do pedido e envio prioritário com QR Code seguro gerado na hora.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 pt-2 border-t border-emerald-200/50">
                <FaPix className="text-base text-[#304C53]" />
                <span>Desconto automático aplicado no checkout</span>
              </div>
            </div>

            {/* Payment Method 3: Carteiras Digitais & Boleto */}
            <div className="p-5 rounded-3xl bg-cream border border-cream-dark flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs">
                    <SiMercadopago />
                  </div>
                  <h4 className="text-xs font-bold text-midnight">Carteiras & Boleto</h4>
                </div>
                <p className="text-[11px] text-walnut-light leading-relaxed mb-4 font-light">
                  Pague com Apple Pay, saldo do Mercado Pago ou Boleto Bancário registrado.
                </p>
              </div>

              <div className="flex items-center gap-3 text-xl text-walnut-light pt-2 border-t border-cream-dark">
                <FaCcApplePay className="text-2xl hover:text-midnight transition-colors" title="Apple Pay" />
                <SiMercadopago className="hover:text-[#009ee3] transition-colors" title="Mercado Pago" />
                <FaBarcode className="text-lg hover:text-midnight transition-colors" title="Boleto Bancário" />
              </div>
            </div>

          </div>

          {/* Security Guarantee Strip */}
          <div className="mt-8 pt-6 border-t border-cream-warm flex flex-wrap items-center justify-center gap-8 text-xs text-walnut-light">
            <div className="flex items-center gap-2">
              <FaLock className="text-[#304C53]" />
              <span>Criptografia SSL 256 bits</span>
            </div>
            <div className="flex items-center gap-2">
              <FaShieldAlt className="text-amber" />
              <span>Garantia de Entrega ou Reembolso</span>
            </div>
            <div className="flex items-center gap-2">
              <FaTruck className="text-sand-taupe" />
              <span>30 Dias para Troca sem Custo</span>
            </div>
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

export default Cart;
