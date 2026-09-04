import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Footer from '../../components/Footer';
import { 
  FaCheckCircle, 
  FaPlus, 
  FaCreditCard, 
  FaLock, 
  FaCheck, 
  FaTrashAlt, 
  FaBarcode, 
  FaBuilding, 
  FaHome 
} from 'react-icons/fa';
import { FaPix } from 'react-icons/fa6';
import { FiArrowRight } from 'react-icons/fi';

const initialSavedAddresses = [
  {
    id: 1,
    tag: 'Casa (Principal)',
    icon: 'home',
    fullName: 'Maria Clara Vasconcellos',
    cpf: '123.456.789-00',
    phone: '(11) 98765-4321',
    cep: '01423-001',
    street: 'Alameda Gabriel Monteiro da Silva',
    number: '1420',
    complement: 'Apto 121 - Bloco B',
    neighborhood: 'Jardins',
    city: 'São Paulo',
    state: 'SP',
    isDefault: true
  },
  {
    id: 2,
    tag: 'Escritório & Studio',
    icon: 'building',
    fullName: 'Maria Clara Vasconcellos',
    cpf: '123.456.789-00',
    phone: '(11) 98765-4321',
    cep: '04538-133',
    street: 'Avenida Brigadeiro Faria Lima',
    number: '3477',
    complement: 'Conjunto 1402',
    neighborhood: 'Itaim Bibi',
    city: 'São Paulo',
    state: 'SP',
    isDefault: false
  }
];

export const Checkout = () => {
  const navigate = useNavigate();
  const {
    selectedItems,
    rawOriginalTotal,
    catalogDiscount,
    couponDiscount,
    shippingFee,
    finalTotal,
    appliedCoupon
  } = useCart();

  // Saved Addresses State
  const [addresses, setAddresses] = useState(initialSavedAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false);

  // New Address Form State
  const [newAddressForm, setNewAddressForm] = useState({
    tag: '',
    fullName: '',
    cpf: '',
    phone: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: 'SP',
    saveForFuture: true
  });

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState('credit-card'); // 'credit-card', 'pix', 'boleto'
  
  // Credit card form state
  const [cardForm, setCardForm] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
    installments: '1'
  });

  const [orderPlacedModal, setOrderPlacedModal] = useState(false);
  const [generatedOrderNumber, setGeneratedOrderNumber] = useState('');

  // Auto fill CEP simulation
  const handleCepBlur = (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length === 8) {
      setNewAddressForm((prev) => ({
        ...prev,
        street: 'Rua Oscar Freire',
        neighborhood: 'Cerqueira César',
        city: 'São Paulo',
        state: 'SP'
      }));
    }
  };

  const handleSaveNewAddress = (e) => {
    e.preventDefault();
    if (!newAddressForm.fullName || !newAddressForm.street || !newAddressForm.number || !newAddressForm.cep) {
      alert('Por favor, preencha todos os campos obrigatórios do endereço.');
      return;
    }

    const newId = Date.now();
    const createdAddress = {
      id: newId,
      tag: newAddressForm.tag || 'Novo Endereço',
      icon: 'home',
      fullName: newAddressForm.fullName,
      cpf: newAddressForm.cpf || '000.000.000-00',
      phone: newAddressForm.phone || '(11) 99999-9999',
      cep: newAddressForm.cep,
      street: newAddressForm.street,
      number: newAddressForm.number,
      complement: newAddressForm.complement,
      neighborhood: newAddressForm.neighborhood,
      city: newAddressForm.city,
      state: newAddressForm.state,
      isDefault: false
    };

    setAddresses([...addresses, createdAddress]);
    setSelectedAddressId(newId);
    setIsAddingNewAddress(false);
    setNewAddressForm({
      tag: '',
      fullName: '',
      cpf: '',
      phone: '',
      cep: '',
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      state: 'SP',
      saveForFuture: true
    });
  };

  const handleDeleteAddress = (id, e) => {
    e.stopPropagation();
    if (addresses.length <= 1) {
      alert('Você precisa ter pelo menos um endereço cadastrado.');
      return;
    }
    const filtered = addresses.filter((a) => a.id !== id);
    setAddresses(filtered);
    if (selectedAddressId === id) {
      setSelectedAddressId(filtered[0].id);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      alert('Sua sacola não possui itens selecionados.');
      navigate('/carrinho');
      return;
    }

    const orderNum = `#AUR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setGeneratedOrderNumber(orderNum);
    setOrderPlacedModal(true);
  };

  // Pix discount (5%)
  const pixDiscount = paymentMethod === 'pix' ? finalTotal * 0.05 : 0;
  const grandTotal = Math.max(0, finalTotal - pixDiscount);

  return (
    <div className="bg-cream min-h-screen py-8">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-sand-taupe font-semibold mb-6">
          <Link to="/" className="hover:text-midnight transition-colors">Início</Link>
          <span>&gt;</span>
          <Link to="/carrinho" className="hover:text-midnight transition-colors">Sacola</Link>
          <span>&gt;</span>
          <span className="text-midnight">Checkout & Pagamento Seguro</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block mb-1">
              Finalização Segura
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight">
              Checkout & Faturamento
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#304C53] bg-white px-3.5 py-1.5 rounded-full border border-cream-dark">
            <FaLock className="text-[10px]" />
            <span>Ambiente 100% Criptografado</span>
          </div>
        </div>

        {/* Main Grid: Left Form & Right Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* ===================== LEFT COLUMN: BILLING & PAYMENT (7-8 cols) ===================== */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            
            {/* SECTION 1: ENDEREÇO DE ENTREGA & FATURAMENTO (BILLING DETAILS) */}
            <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
              
              <div className="flex items-center justify-between pb-4 border-b border-cream-warm mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <div>
                    <h2 className="font-editorial text-lg sm:text-xl font-bold text-midnight">
                      Endereço de Faturamento & Entrega
                    </h2>
                    <p className="text-xs text-sand-taupe font-light">
                      Selecione um endereço pré-definido ou cadastre um novo destino.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAddingNewAddress(!isAddingNewAddress)}
                  className="px-3.5 py-1.5 bg-cream hover:bg-midnight-soft text-midnight hover:text-white border border-cream-dark text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FaPlus className="text-[10px]" />
                  <span>{isAddingNewAddress ? 'Ver Salvos' : 'Novo Endereço'}</span>
                </button>
              </div>

              {/* LIST OF PRE-SAVED ADDRESSES */}
              {!isAddingNewAddress && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.id;
                    return (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={`p-5 rounded-3xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                          isSelected
                            ? 'border-[#2C2523] bg-cream shadow-xs ring-2 ring-[#BB6C43]/20'
                            : 'border-cream-dark hover:border-[#CCB499] bg-white'
                        }`}
                      >
                        <div>
                          {/* Card Header: Tag & Radio check */}
                          <div className="flex items-center justify-between mb-2.5">
                            <div className="flex items-center gap-2">
                              {addr.icon === 'building' ? (
                                <FaBuilding className="text-xs text-amber" />
                              ) : (
                                <FaHome className="text-xs text-amber" />
                              )}
                              <span className="text-xs font-bold text-midnight">{addr.tag}</span>
                              {addr.isDefault && (
                                <span className="bg-midnight-soft text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                                  Padrão
                                </span>
                              )}
                            </div>

                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'bg-midnight-soft border-[#2C2523] text-white' : 'border-[#CCBEB1]'}`}>
                              {isSelected && <FaCheck className="text-[8px]" />}
                            </div>
                          </div>

                          {/* Recipient & Full Address */}
                          <p className="text-xs font-extrabold text-midnight mb-1">{addr.fullName}</p>
                          <p className="text-xs text-walnut-light font-light leading-relaxed">
                            {addr.street}, {addr.number} {addr.complement && `• ${addr.complement}`}
                          </p>
                          <p className="text-xs text-walnut-light font-light">
                            {addr.neighborhood} — {addr.city}/{addr.state}
                          </p>
                          <p className="text-xs text-sand-taupe font-semibold mt-1">
                            CEP: {addr.cep} • Tel: {addr.phone}
                          </p>
                        </div>

                        {/* Delete Address Option */}
                        <div className="mt-4 pt-2 border-t border-cream-dark flex items-center justify-between">
                          <span className="text-[10px] text-amber font-bold">
                            {isSelected ? '✓ Endereço Selecionado' : 'Clique para selecionar'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleDeleteAddress(addr.id, e)}
                            className="text-sand-taupe hover:text-rose-600 transition-colors p-1"
                            title="Excluir endereço"
                          >
                            <FaTrashAlt size={11} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* FORM TO ADD NEW BILLING ADDRESS */}
              {isAddingNewAddress && (
                <form onSubmit={handleSaveNewAddress} className="space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Apelido do Endereço */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Identificação (ex: Casa de Praia, Trabalho)
                      </label>
                      <input
                        type="text"
                        value={newAddressForm.tag}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, tag: e.target.value })}
                        placeholder="Ex: Residência Principal"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Nome Completo */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Nome Completo do Destinatário *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddressForm.fullName}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, fullName: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* CPF */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        CPF / CNPJ para Nota Fiscal *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddressForm.cpf}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, cpf: e.target.value })}
                        placeholder="000.000.000-00"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Telefone */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddressForm.phone}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, phone: e.target.value })}
                        placeholder="(11) 90000-0000"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* CEP */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        CEP (Busca Automática) *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={9}
                        value={newAddressForm.cep}
                        onBlur={handleCepBlur}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, cep: e.target.value })}
                        placeholder="00000-000"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Logradouro */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Rua / Avenida *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddressForm.street}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, street: e.target.value })}
                        placeholder="Nome da rua ou avenida"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Número */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Número *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddressForm.number}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, number: e.target.value })}
                        placeholder="123"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Complemento */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Complemento (Apto, Bloco, Sala)
                      </label>
                      <input
                        type="text"
                        value={newAddressForm.complement}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, complement: e.target.value })}
                        placeholder="Apto 42"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Bairro */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Bairro *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAddressForm.neighborhood}
                        onChange={(e) => setNewAddressForm({ ...newAddressForm, neighborhood: e.target.value })}
                        placeholder="Nome do bairro"
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                      />
                    </div>

                    {/* Cidade e Estado */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                          Cidade *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAddressForm.city}
                          onChange={(e) => setNewAddressForm({ ...newAddressForm, city: e.target.value })}
                          placeholder="São Paulo"
                          className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                          UF *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={2}
                          value={newAddressForm.state}
                          onChange={(e) => setNewAddressForm({ ...newAddressForm, state: e.target.value.toUpperCase() })}
                          placeholder="SP"
                          className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs text-midnight uppercase text-center font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-cream-warm">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
                    >
                      Salvar Endereço
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingNewAddress(false)}
                      className="px-5 py-2.5 bg-cream hover:bg-[#EAE5DF] text-midnight text-xs font-bold rounded-full transition-colors cursor-pointer border border-cream-dark"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              )}

            </div>

            {/* SECTION 2: FORMAS DE PAGAMENTO */}
            <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
              
              <div className="flex items-center gap-3 pb-4 border-b border-cream-warm mb-6">
                <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <div>
                  <h2 className="font-editorial text-lg sm:text-xl font-bold text-midnight">
                    Método de Pagamento
                  </h2>
                  <p className="text-xs text-sand-taupe font-light">
                    Selecione como deseja efetuar o pagamento do pedido.
                  </p>
                </div>
              </div>

              {/* Payment Method Selector Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                
                {/* Option 1: Cartão de Crédito */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit-card')}
                  className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-3 text-left ${
                    paymentMethod === 'credit-card'
                      ? 'border-[#2C2523] bg-cream shadow-xs ring-2 ring-[#BB6C43]/20'
                      : 'border-cream-dark hover:border-[#CCB499]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs shrink-0">
                    <FaCreditCard />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-midnight block">Cartão de Crédito</span>
                    <span className="text-[10px] text-sand-taupe">Até 10x sem juros</span>
                  </div>
                </button>

                {/* Option 2: PIX Instantâneo */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-3 text-left ${
                    paymentMethod === 'pix'
                      ? 'border-emerald-600 bg-emerald-50/50 shadow-xs ring-2 ring-emerald-600/20'
                      : 'border-cream-dark hover:border-emerald-300'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-[#304C53] text-[#AFE0E7] flex items-center justify-center text-xs shrink-0">
                    <FaPix />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-extrabold text-midnight">PIX</span>
                      <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 rounded">
                        -5% OFF
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-800 font-semibold">Aprovação Imediata</span>
                  </div>
                </button>

                {/* Option 3: Boleto Bancário */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('boleto')}
                  className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-3 text-left ${
                    paymentMethod === 'boleto'
                      ? 'border-[#2C2523] bg-cream shadow-xs ring-2 ring-[#BB6C43]/20'
                      : 'border-cream-dark hover:border-[#CCB499]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-midnight-soft text-white flex items-center justify-center text-xs shrink-0">
                    <FaBarcode />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-midnight block">Boleto Bancário</span>
                    <span className="text-[10px] text-sand-taupe">Vencimento em 3 dias</span>
                  </div>
                </button>

              </div>

              {/* PAYMENT DETAILS FORM */}
              {paymentMethod === 'credit-card' && (
                <div className="space-y-4 p-5 rounded-3xl bg-cream border border-cream-dark animate-fade-in">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                      Número do Cartão
                    </label>
                    <input
                      type="text"
                      maxLength={19}
                      value={cardForm.number}
                      onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                      placeholder="0000 0000 0000 0000"
                      className="w-full px-4 py-2.5 rounded-full bg-white border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Nome Impresso no Cartão
                      </label>
                      <input
                        type="text"
                        value={cardForm.name}
                        onChange={(e) => setCardForm({ ...cardForm, name: e.target.value.toUpperCase() })}
                        placeholder="NOME COMO ESTÁ NO CARTÃO"
                        className="w-full px-4 py-2.5 rounded-full bg-white border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight uppercase"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                          Validade
                        </label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardForm.expiry}
                          onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                          placeholder="MM/AA"
                          className="w-full px-4 py-2.5 rounded-full bg-white border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                          CVV
                        </label>
                        <input
                          type="text"
                          maxLength={4}
                          value={cardForm.cvv}
                          onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
                          placeholder="123"
                          className="w-full px-4 py-2.5 rounded-full bg-white border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight text-center"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Installment Options */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                      Opções de Parcelamento
                    </label>
                    <select
                      value={cardForm.installments}
                      onChange={(e) => setCardForm({ ...cardForm, installments: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-full bg-white border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight cursor-pointer"
                    >
                      <option value="1">1x de R$ {finalTotal.toFixed(2)} (sem juros)</option>
                      <option value="2">2x de R$ {(finalTotal / 2).toFixed(2)} (sem juros)</option>
                      <option value="3">3x de R$ {(finalTotal / 3).toFixed(2)} (sem juros)</option>
                      <option value="4">4x de R$ {(finalTotal / 4).toFixed(2)} (sem juros)</option>
                      <option value="5">5x de R$ {(finalTotal / 5).toFixed(2)} (sem juros)</option>
                      <option value="6">6x de R$ {(finalTotal / 6).toFixed(2)} (sem juros)</option>
                      <option value="10">10x de R$ {(finalTotal / 10).toFixed(2)} (sem juros)</option>
                    </select>
                  </div>
                </div>
              )}

              {paymentMethod === 'pix' && (
                <div className="p-6 rounded-3xl bg-emerald-50/60 border border-emerald-200/80 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto text-2xl shadow-xs">
                    <FaPix />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-950">Pagamento via PIX Instantâneo</h4>
                    <p className="text-xs text-emerald-800 mt-1 font-light leading-relaxed max-w-md mx-auto">
                      Você terá 5% de desconto imediato. O QR Code e a chave Copia e Cola serão gerados ao clicar em finalizar.
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-2xl border border-emerald-200 inline-block">
                    <span className="text-xs font-extrabold text-emerald-900">
                      Total com desconto PIX: <b>R$ {grandTotal.toFixed(2)}</b> (Economia de R$ {pixDiscount.toFixed(2)})
                    </span>
                  </div>
                </div>
              )}

              {paymentMethod === 'boleto' && (
                <div className="p-6 rounded-3xl bg-cream border border-cream-dark text-center space-y-3 animate-fade-in">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-cream-dark text-midnight flex items-center justify-center mx-auto text-2xl shadow-xs">
                    <FaBarcode />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-midnight">Boleto Bancário Registrado</h4>
                    <p className="text-xs text-walnut-light mt-1 font-light leading-relaxed max-w-md mx-auto">
                      O boleto será emitido após a confirmação. O prazo de compensação bancária é de 1 a 2 dias úteis.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* ===================== RIGHT COLUMN: ORDER SUMMARY (4-5 cols) ===================== */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-sm sticky top-24">
              
              <h3 className="font-editorial text-xl font-extrabold text-midnight mb-4 pb-3 border-b border-cream-warm">
                Itens da Compra ({selectedItems.length})
              </h3>

              {/* LIST OF PRODUCTS BEING PURCHASED */}
              <div className="divide-y divide-[#F2EFE9] max-h-[260px] overflow-y-auto pr-1 mb-6 space-y-3">
                {selectedItems.map((item) => (
                  <div key={`${item.id}-${item.color}-${item.size}`} className="pt-3 first:pt-0 flex items-center gap-3">
                    <div className="w-14 h-16 rounded-xl overflow-hidden bg-cream border border-cream-dark shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-midnight truncate">{item.name}</h4>
                      <p className="text-[10px] text-sand-taupe font-semibold mt-0.5">
                        Cor: {item.color} • Tam: {item.size} • Qtd: {item.quantity}
                      </p>
                      <span className="text-xs font-black text-midnight block mt-1">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* FINANCIAL VALUES SUMMARY */}
              <div className="space-y-3 text-xs text-walnut-light pt-4 border-t border-cream-warm pb-4">
                <div className="flex items-center justify-between">
                  <span>Valor dos Produtos:</span>
                  <span className="font-bold text-midnight">R$ {rawOriginalTotal.toFixed(2)}</span>
                </div>

                {catalogDiscount > 0 && (
                  <div className="flex items-center justify-between text-amber font-semibold">
                    <span>Desconto de Coleção:</span>
                    <span>- R$ {catalogDiscount.toFixed(2)}</span>
                  </div>
                )}

                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-700 font-semibold">
                    <span>Cupom ({appliedCoupon.code}):</span>
                    <span>- R$ {couponDiscount.toFixed(2)}</span>
                  </div>
                )}

                {paymentMethod === 'pix' && (
                  <div className="flex items-center justify-between text-emerald-700 font-bold">
                    <span>Desconto Especial PIX (5%):</span>
                    <span>- R$ {pixDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span>Frete:</span>
                  <span className="font-bold text-midnight">
                    {shippingFee === 0 ? 'Frete Cortesia (Grátis)' : `R$ ${shippingFee.toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* GRAND TOTAL */}
              <div className="pt-4 border-t border-cream-dark flex items-baseline justify-between mb-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-midnight block">
                    Total do Pedido
                  </span>
                  <span className="text-[10px] text-sand-taupe">
                    {paymentMethod === 'pix' ? 'À vista no PIX' : 'Em até 10x sem juros'}
                  </span>
                </div>
                <span className="text-2xl sm:text-3xl font-black text-midnight tracking-tight">
                  R$ {grandTotal.toFixed(2)}
                </span>
              </div>

              {/* CONFIRM ORDER BUTTON */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full py-4 bg-midnight-soft hover:bg-amber text-white font-extrabold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-xl flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
              >
                <FaLock className="text-xs" />
                <span>Confirmar & Finalizar Pedido</span>
                <FiArrowRight className="text-sm" />
              </button>

              <div className="mt-4 text-center">
                <Link to="/carrinho" className="text-xs text-sand-taupe hover:text-midnight font-bold underline">
                  &larr; Voltar para a Sacola
                </Link>
              </div>

            </div>

          </div>

        </div>

        {/* ORDER SUCCESS MODAL */}
        {orderPlacedModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-8 sm:p-10 rounded-4xl max-w-lg w-full border border-cream-dark shadow-2xl text-center">
              <div className="w-18 h-18 rounded-3xl bg-cream text-[#304C53] flex items-center justify-center mx-auto mb-4 border border-[#AFE0E7] shadow-sm">
                <FaCheckCircle className="text-3xl text-[#304C53]" />
              </div>
              
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block mb-1">
                Pagamento Autorizado
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-midnight mb-2">
                Pedido Concluído com Sucesso!
              </h2>
              
              <div className="p-4 bg-cream rounded-2xl border border-cream-dark my-4 text-left space-y-1.5 text-xs">
                <p className="flex justify-between">
                  <span className="text-sand-taupe">Número do Pedido:</span>
                  <b className="text-midnight">{generatedOrderNumber}</b>
                </p>
                <p className="flex justify-between">
                  <span className="text-sand-taupe">Total Pago:</span>
                  <b className="text-midnight">R$ {grandTotal.toFixed(2)}</b>
                </p>
                <p className="flex justify-between">
                  <span className="text-sand-taupe">Método:</span>
                  <b className="text-midnight uppercase">{paymentMethod === 'credit-card' ? 'Cartão de Crédito' : paymentMethod}</b>
                </p>
                <p className="flex justify-between">
                  <span className="text-sand-taupe">Previsão de Entrega:</span>
                  <b className="text-emerald-700">2 a 4 dias úteis</b>
                </p>
              </div>

              <p className="text-xs text-walnut-light leading-relaxed mb-6 font-light">
                Enviamos os detalhes do pedido e o código de rastreamento para o seu e-mail cadastrado.
              </p>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full py-3.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer shadow-md"
              >
                Voltar para a Loja Inicial
              </button>
            </div>
          </div>
        )}

      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
