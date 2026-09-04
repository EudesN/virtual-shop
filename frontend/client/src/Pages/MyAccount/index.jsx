import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Newsletter from '../../components/Newsletter';
import Footer from '../../components/Footer';
import { 
  FaUser, 
  FaBoxOpen, 
  FaMapMarkerAlt, 
  FaCreditCard, 
  FaTag, 
  FaWallet, 
  FaCrown, 
  FaPlus, 
  FaCheck, 
  FaTrashAlt, 
  FaSignOutAlt, 
  FaCopy, 
  FaTruck, 
  FaCoins
} from 'react-icons/fa';

export const MyAccount = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabFromUrl = searchParams.get('tab') || 'visao-geral';
  
  const [activeTab, setActiveTab] = useState(activeTabFromUrl);

  const {
    currentUser,
    addresses,
    cards,
    coupons,
    orders,
    logout,
    updateProfile,
    addAddress,
    removeAddress,
    setDefaultAddress,
    addCard,
    removeCard,
    setDefaultCard,
    addWalletBalance
  } = useAuth();

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    cpf: currentUser.cpf,
    birthDate: currentUser.birthDate,
    currentPassword: '',
    newPassword: ''
  });
  const [profileFeedback, setProfileFeedback] = useState(false);

  // Address Modal/Form State
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    tag: '',
    fullName: currentUser.name,
    cpf: currentUser.cpf,
    phone: currentUser.phone,
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: 'São Paulo',
    state: 'SP'
  });

  // Card Modal/Form State
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [newCard, setNewCard] = useState({
    holderName: '',
    number: '',
    expiry: '',
    cvv: '',
    brand: 'Mastercard Black'
  });

  // Add Funds Modal
  const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const [fundAmount, setFundAmount] = useState('150');

  // Coupon Copied State
  const [copiedCouponId, setCopiedCouponId] = useState(null);

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    setSearchParams({ tab: tabKey });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
      cpf: profileForm.cpf,
      birthDate: profileForm.birthDate
    });
    setProfileFeedback(true);
    setTimeout(() => setProfileFeedback(false), 3000);
  };

  const handleCreateAddress = (e) => {
    e.preventDefault();
    if (!newAddress.street || !newAddress.number || !newAddress.cep) {
      alert('Preencha os campos obrigatórios do endereço.');
      return;
    }
    addAddress({
      tag: newAddress.tag || 'Novo Endereço',
      fullName: newAddress.fullName,
      cpf: newAddress.cpf,
      phone: newAddress.phone,
      cep: newAddress.cep,
      street: newAddress.street,
      number: newAddress.number,
      complement: newAddress.complement,
      neighborhood: newAddress.neighborhood,
      city: newAddress.city,
      state: newAddress.state
    });
    setShowAddAddressModal(false);
    setNewAddress({
      tag: '',
      fullName: currentUser.name,
      cpf: currentUser.cpf,
      phone: currentUser.phone,
      cep: '',
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: 'São Paulo',
      state: 'SP'
    });
  };

  const handleCreateCard = (e) => {
    e.preventDefault();
    if (!newCard.number || !newCard.holderName || !newCard.expiry) {
      alert('Preencha todos os campos do cartão.');
      return;
    }
    const cleanNumber = newCard.number.replace(/\D/g, '');
    const last4 = cleanNumber.slice(-4) || '7788';
    addCard({
      holderName: newCard.holderName.toUpperCase(),
      last4,
      brand: newCard.brand,
      expiry: newCard.expiry
    });
    setShowAddCardModal(false);
    setNewCard({
      holderName: '',
      number: '',
      expiry: '',
      cvv: '',
      brand: 'Mastercard Black'
    });
  };

  const handleAddFunds = (e) => {
    e.preventDefault();
    if (Number(fundAmount) > 0) {
      addWalletBalance(Number(fundAmount));
      setShowAddFundsModal(false);
      alert(`R$ ${Number(fundAmount).toFixed(2)} adicionados com sucesso à sua carteira Clothes Store!`);
    }
  };

  const handleCopyCoupon = (coupon) => {
    navigator.clipboard.writeText(coupon.code);
    setCopiedCouponId(coupon.id);
    setTimeout(() => setCopiedCouponId(null), 2500);
  };

  const tabs = [
    { key: 'visao-geral', label: 'Visão Geral', icon: FaCrown },
    { key: 'perfil', label: 'Dados Pessoais', icon: FaUser },
    { key: 'pedidos', label: 'Meus Pedidos', icon: FaBoxOpen, count: orders.length },
    { key: 'enderecos', label: 'Endereços Salvos', icon: FaMapMarkerAlt, count: addresses.length },
    { key: 'carteira', label: 'Carteira & Cartões', icon: FaCreditCard, count: cards.length },
    { key: 'cupons', label: 'Meus Cupons', icon: FaTag, count: coupons.length },
  ];

  return (
    <div className="bg-cream min-h-screen py-8">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-sand-taupe font-semibold mb-6">
          <Link to="/" className="hover:text-midnight transition-colors">Início</Link>
          <span>&gt;</span>
          <span className="text-midnight">Painel do Cliente & Minha Conta</span>
        </nav>

        {/* Page Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block mb-1">
              Atelier Privé
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight">
              Minha Conta & Preferências
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-sand-taupe">
              Membro desde <b>{currentUser.joinedDate}</b>
            </span>
          </div>
        </div>

        {/* Main Grid: Sidebar Tabs + Active Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* ===================== SIDEBAR TABS (3-4 cols) ===================== */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
            
            {/* User Mini Card */}
            <div className="bg-white p-6 rounded-4xl border border-cream-dark shadow-warm text-center hover-lift transition-all">
              <div className="relative w-20 h-20 mx-auto mb-3">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="w-full h-full rounded-full object-cover border-2 border-amber shadow-sm"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-midnight-soft text-[#AFE0E7] flex items-center justify-center text-xs shadow-xs">
                  <FaCrown />
                </div>
              </div>

              <h2 className="font-editorial text-lg font-bold text-midnight leading-snug">
                {currentUser.name}
              </h2>
              <span className="text-xs text-sand-taupe block mb-2">{currentUser.email}</span>
              
              <div className="inline-block bg-cream px-3 py-1 rounded-full border border-cream-dark">
                <span className="text-[10px] font-display font-bold text-gold uppercase tracking-wider">
                  {currentUser.memberTier}
                </span>
              </div>
            </div>

            {/* Navigation Tabs Menu */}
            <div className="bg-white p-4 rounded-4xl border border-cream-dark shadow-xs space-y-1">
              {tabs.map((t) => {
                const Icon = t.icon;
                const isActive = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => handleTabChange(t.key)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-midnight-soft text-amber border-b-2 border-gold shadow-md'
                        : 'text-walnut-light hover:bg-cream hover:text-midnight'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`text-sm ${isActive ? 'text-[#AFE0E7]' : 'text-sand-taupe'}`} />
                      <span>{t.label}</span>
                    </div>
                    {typeof t.count === 'number' && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-cream text-sand-taupe border border-cream-dark'
                      }`}>
                        {t.count}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="pt-2 border-t border-cream-warm mt-2">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <FaSignOutAlt className="text-sm" />
                  <span>Sair da Conta</span>
                </button>
              </div>
            </div>

          </aside>

          {/* ===================== MAIN CONTENT AREA (8-9 cols) ===================== */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-6">
            
            {/* ================= TAB 1: VISÃO GERAL (OVERVIEW) ================= */}
            {activeTab === 'visao-geral' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* VIP Welcome Banner */}
                <div className="bg-gradient-to-r from-walnut to-walnut text-white p-6 sm:p-8 rounded-4xl shadow-md relative overflow-hidden">
                  <div className="relative z-10 max-w-lg">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-cyan-light block mb-1">
                      Clube Exclusivo Clothes Store
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-extrabold mb-2">
                      Bem-vinda de volta, {currentUser.firstName}!
                    </h3>
                    <p className="text-xs text-sand font-light leading-relaxed mb-6">
                      Você possui <b>{currentUser.memberPoints} pontos</b> acumulados e acesso antecipado aos lançamentos de alfaiataria e couro italiano.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleTabChange('cupons')}
                        className="px-5 py-2.5 bg-amber hover:bg-[#A55B34] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm"
                      >
                        Ver Cupons VIP
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabChange('pedidos')}
                        className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-full transition-colors cursor-pointer border border-white/20"
                      >
                        Acompanhar Pedidos
                      </button>
                    </div>
                  </div>
                </div>

                {/* Balance & Quick Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Card 1: Carteira Clothes Store */}
                  <div className="bg-white p-5 rounded-3xl border border-cream-dark shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sand-taupe">
                          Saldo em Carteira
                        </span>
                        <div className="w-7 h-7 rounded-full bg-cream text-[#304C53] flex items-center justify-center text-xs">
                          <FaWallet />
                        </div>
                      </div>
                      <span className="font-display text-xl text-midnight font-black block">
                        R$ {currentUser.walletBalance.toFixed(2)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddFundsModal(true)}
                      className="mt-4 text-[11px] font-bold text-amber hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>+ Recarregar Saldo</span>
                    </button>
                  </div>

                  {/* Card 2: Cashback Acumulado */}
                  <div className="bg-white p-5 rounded-3xl border border-cream-dark shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sand-taupe">
                          Cashback Acumulado
                        </span>
                        <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center text-xs">
                          <FaCoins />
                        </div>
                      </div>
                      <span className="font-display text-xl font-black text-emerald-700 block">
                        R$ {currentUser.cashbackBalance.toFixed(2)}
                      </span>
                    </div>

                    <span className="mt-4 text-[10px] text-sand-taupe font-semibold">
                      Uso automático no próximo checkout
                    </span>
                  </div>

                  {/* Card 3: Endereços e Segurança */}
                  <div className="bg-white p-5 rounded-3xl border border-cream-dark shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sand-taupe">
                          Endereço Padrão
                        </span>
                        <div className="w-7 h-7 rounded-full bg-cream text-amber flex items-center justify-center text-xs">
                          <FaMapMarkerAlt />
                        </div>
                      </div>
                      <span className="text-xs font-bold text-midnight block truncate">
                        {addresses[0]?.street}, {addresses[0]?.number}
                      </span>
                      <span className="text-[10px] text-sand-taupe">{addresses[0]?.neighborhood} - {addresses[0]?.city}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTabChange('enderecos')}
                      className="mt-4 text-[11px] font-bold text-midnight hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Gerenciar Endereços &rarr;</span>
                    </button>
                  </div>

                </div>

                {/* Recent Order Preview */}
                <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
                  <div className="flex items-center justify-between pb-4 border-b border-cream-warm mb-4">
                    <h4 className="font-editorial text-lg font-bold text-midnight">Último Pedido Realizado</h4>
                    <button
                      type="button"
                      onClick={() => handleTabChange('pedidos')}
                      className="text-xs font-bold text-amber hover:underline cursor-pointer"
                    >
                      Ver Todos os Pedidos ({orders.length}) &rarr;
                    </button>
                  </div>

                  {orders[0] && (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-3xl bg-cream border border-cream-dark">
                      <div className="flex items-center gap-4">
                        <img 
                          src={orders[0].items[0]?.image} 
                          alt={orders[0].items[0]?.name}
                          className="w-14 h-16 rounded-xl object-cover border border-cream-dark" 
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-midnight">{orders[0].id}</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${orders[0].statusColor}`}>
                              {orders[0].status}
                            </span>
                          </div>
                          <p className="text-xs text-walnut-light font-bold mt-0.5">{orders[0].items[0]?.name}</p>
                          <span className="text-[10px] text-sand-taupe">Código de Rastreio: {orders[0].trackingCode}</span>
                        </div>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="text-xs text-sand-taupe block">Total</span>
                        <span className="text-sm font-black text-midnight">R$ {orders[0].total.toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ================= TAB 2: DADOS PESSOAIS (PROFILE) ================= */}
            {activeTab === 'perfil' && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs animate-fade-in">
                <div className="pb-4 border-b border-cream-warm mb-6">
                  <h3 className="font-editorial text-xl font-bold text-midnight">
                    Informações do Usuário & Perfil
                  </h3>
                  <p className="text-xs text-sand-taupe font-light">
                    Mantenha seus dados atualizados para entregas pontuais e notas fiscais.
                  </p>
                </div>

                {profileFeedback && (
                  <div className="mb-6 p-4 rounded-2xl bg-[#304C53] text-white text-xs font-bold flex items-center gap-2">
                    <FaCheck className="text-[#AFE0E7]" />
                    <span>Dados cadastrais atualizados com sucesso!</span>
                  </div>
                )}

                <form onSubmit={handleProfileSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Nome Completo */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        E-mail
                      </label>
                      <input
                        type="email"
                        required
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight"
                      />
                    </div>

                    {/* Telefone */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Telefone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight"
                      />
                    </div>

                    {/* CPF */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        CPF
                      </label>
                      <input
                        type="text"
                        value={profileForm.cpf}
                        onChange={(e) => setProfileForm({ ...profileForm, cpf: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight"
                      />
                    </div>

                    {/* Data de Nascimento */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">
                        Data de Nascimento
                      </label>
                      <input
                        type="date"
                        value={profileForm.birthDate}
                        onChange={(e) => setProfileForm({ ...profileForm, birthDate: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-xs font-bold text-midnight"
                      />
                    </div>

                  </div>

                  <div className="pt-4 border-t border-cream-warm flex items-center justify-end">
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md cursor-pointer"
                    >
                      Salvar Alterações
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* ================= TAB 3: ENDEREÇOS (ADDRESSES) ================= */}
            {activeTab === 'enderecos' && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs animate-fade-in">
                <div className="flex items-center justify-between pb-4 border-b border-cream-warm mb-6">
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-midnight">
                      Endereços de Faturamento & Entrega
                    </h3>
                    <p className="text-xs text-sand-taupe font-light">
                      Cadastre e gerencie múltiplos destinos para suas encomendas.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddAddressModal(true)}
                    className="px-4 py-2 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <FaPlus className="text-[9px]" />
                    <span>Novo Endereço</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      className={`p-5 rounded-3xl border-2 flex flex-col justify-between ${
                        addr.isDefault ? 'border-[#2C2523] bg-cream' : 'border-cream-dark bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-extrabold text-midnight">{addr.tag}</span>
                          {addr.isDefault && (
                            <span className="bg-midnight-soft text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                              Padrão
                            </span>
                          )}
                        </div>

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

                      <div className="mt-4 pt-3 border-t border-cream-dark flex items-center justify-between">
                        {!addr.isDefault ? (
                          <button
                            type="button"
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-[11px] font-bold text-amber hover:underline cursor-pointer"
                          >
                            Tornar Padrão
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-700">✓ Endereço Principal</span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          className="text-sand-taupe hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          title="Excluir endereço"
                        >
                          <FaTrashAlt size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ================= TAB 4: CARTEIRA & CARTÕES (WALLET & CARDS) ================= */}
            {activeTab === 'carteira' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Wallet Balance Card */}
                <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cream-warm">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#304C53] text-[#AFE0E7] flex items-center justify-center text-2xl shadow-sm">
                        <FaWallet />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-sand-taupe block">
                          Carteira Clothes Store
                        </span>
                        <h4 className="font-editorial text-2xl sm:text-3xl font-black text-midnight">
                          R$ {currentUser.walletBalance.toFixed(2)}
                        </h4>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddFundsModal(true)}
                      className="px-6 py-3 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer shadow-md"
                    >
                      + Adicionar Saldo
                    </button>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-walnut-light">
                    <span>Cashback pendente para resgate: <b className="text-emerald-700">R$ {currentUser.cashbackBalance.toFixed(2)}</b></span>
                    <span className="text-[11px] text-sand-taupe">O saldo pode ser utilizado como forma de pagamento integral ou parcial.</span>
                  </div>
                </div>

                {/* Saved Credit Cards */}
                <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
                  <div className="flex items-center justify-between pb-4 border-b border-cream-warm mb-6">
                    <div>
                      <h3 className="font-editorial text-xl font-bold text-midnight">
                        Cartões Registrados
                      </h3>
                      <p className="text-xs text-sand-taupe font-light">
                        Gerencie seus cartões de crédito salvos para compras com 1-clique.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddCardModal(true)}
                      className="px-4 py-2 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <FaPlus className="text-[9px]" />
                      <span>Novo Cartão</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cards.map((card) => (
                      <div 
                        key={card.id} 
                        className={`p-5 rounded-3xl border-2 flex flex-col justify-between ${
                          card.isDefault ? 'border-[#2C2523] bg-cream' : 'border-cream-dark bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-extrabold text-midnight">{card.brand}</span>
                            {card.isDefault && (
                              <span className="bg-midnight-soft text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                                Principal
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-sm font-bold text-midnight tracking-widest my-2">
                            •••• •••• •••• {card.last4}
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-sand-taupe uppercase font-bold">
                            <span>{card.holderName}</span>
                            <span>Val: {card.expiry}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-cream-dark flex items-center justify-between">
                          {!card.isDefault ? (
                            <button
                              type="button"
                              onClick={() => setDefaultCard(card.id)}
                              className="text-[11px] font-bold text-amber hover:underline cursor-pointer"
                            >
                              Tornar Principal
                            </button>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-700">✓ Cartão Padrão</span>
                          )}

                          <button
                            type="button"
                            onClick={() => removeCard(card.id)}
                            className="text-sand-taupe hover:text-rose-600 transition-colors p-1 cursor-pointer"
                            title="Remover cartão"
                          >
                            <FaTrashAlt size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ================= TAB 5: MEUS CUPONS (COUPONS) ================= */}
            {activeTab === 'cupons' && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs animate-fade-in">
                <div className="pb-4 border-b border-cream-warm mb-6">
                  <h3 className="font-editorial text-xl font-bold text-midnight">
                    Meus Cupons & Vouchers Exclusivos
                  </h3>
                  <p className="text-xs text-sand-taupe font-light">
                    Copie os códigos promocionais e aplique diretamente na sacola de compras.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {coupons.map((coupon) => (
                    <div 
                      key={coupon.id} 
                      className="p-5 rounded-3xl bg-cream border border-cream-dark flex flex-col justify-between relative overflow-hidden"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <span className="bg-midnight-soft text-[#FAF8F5] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mb-2">
                            {coupon.type}
                          </span>
                          <h4 className="text-sm font-bold text-midnight">{coupon.title}</h4>
                          <p className="text-[11px] text-sand-taupe mt-1 font-light">{coupon.expiresIn}</p>
                        </div>

                        {coupon.discountPercent > 0 && (
                          <span className="text-xl font-black text-amber">
                            -{coupon.discountPercent}%
                          </span>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-cream-dark flex items-center justify-between">
                        <div className="font-mono text-xs font-bold text-midnight bg-white px-3 py-1 rounded-full border border-cream-dark">
                          {coupon.code}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyCoupon(coupon)}
                          className={`px-3 py-1 text-xs font-bold rounded-full transition-colors flex items-center gap-1 cursor-pointer ${
                            copiedCouponId === coupon.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-midnight-soft hover:bg-amber text-white'
                          }`}
                        >
                          {copiedCouponId === coupon.id ? <FaCheck className="text-[9px]" /> : <FaCopy className="text-[9px]" />}
                          <span>{copiedCouponId === coupon.id ? 'Copiado!' : 'Copiar'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ================= TAB 6: MEUS PEDIDOS (ORDERS) ================= */}
            {activeTab === 'pedidos' && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs animate-fade-in">
                <div className="pb-4 border-b border-cream-warm mb-6">
                  <h3 className="font-editorial text-xl font-bold text-midnight">
                    Histórico de Pedidos ({orders.length})
                  </h3>
                  <p className="text-xs text-sand-taupe font-light">
                    Acompanhe o status de entrega e notas fiscais de cada pedido.
                  </p>
                </div>

                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="p-5 rounded-3xl border border-cream-dark bg-cream space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-cream-dark">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-midnight">{ord.id}</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${ord.statusColor}`}>
                              {ord.status}
                            </span>
                          </div>
                          <span className="text-[11px] text-sand-taupe">{ord.date}</span>
                        </div>

                        <div className="text-left sm:text-right">
                          <span className="text-xs font-black text-midnight">R$ {ord.total.toFixed(2)}</span>
                          <span className="text-[10px] text-sand-taupe block">Rastreio: {ord.trackingCode}</span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="divide-y divide-[#EAE5DF]/60">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="pt-2 first:pt-0 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <img src={item.image} alt={item.name} className="w-12 h-14 rounded-lg object-cover border border-cream-dark" />
                              <div>
                                <h5 className="text-xs font-bold text-midnight">{item.name}</h5>
                                <span className="text-[10px] text-sand-taupe">Cor: {item.color} • Tam: {item.size}</span>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-midnight">R$ {item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => alert(`Rastreando encomenda ${ord.trackingCode} via Correios Express...`)}
                          className="text-xs font-bold text-amber hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <FaTruck className="text-xs" />
                          <span>Rastrear Entrega</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </main>

        </div>

        {/* ================= MODAL: ADICIONAR NOVO ENDEREÇO ================= */}
        {showAddAddressModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-lg w-full border border-cream-dark shadow-2xl">
              <h3 className="font-editorial text-xl font-bold text-midnight mb-4">Adicionar Novo Endereço</h3>
              <form onSubmit={handleCreateAddress} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-midnight mb-1">Apelido (ex: Trabalho)</label>
                    <input 
                      type="text" 
                      value={newAddress.tag} 
                      onChange={(e) => setNewAddress({ ...newAddress, tag: e.target.value })}
                      placeholder="Casa, Studio..." 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-midnight mb-1">CEP *</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.cep} 
                      onChange={(e) => setNewAddress({ ...newAddress, cep: e.target.value })}
                      placeholder="00000-000" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-midnight mb-1">Rua / Logradouro *</label>
                  <input 
                    type="text" 
                    required
                    value={newAddress.street} 
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    placeholder="Nome da rua" 
                    className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-midnight mb-1">Número *</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.number} 
                      onChange={(e) => setNewAddress({ ...newAddress, number: e.target.value })}
                      placeholder="123" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block font-bold text-midnight mb-1">Complemento</label>
                    <input 
                      type="text" 
                      value={newAddress.complement} 
                      onChange={(e) => setNewAddress({ ...newAddress, complement: e.target.value })}
                      placeholder="Apto 101" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-midnight mb-1">Bairro *</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.neighborhood} 
                      onChange={(e) => setNewAddress({ ...newAddress, neighborhood: e.target.value })}
                      placeholder="Bairro" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-midnight mb-1">Cidade *</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.city} 
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      placeholder="São Paulo" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43]" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-midnight mb-1">UF *</label>
                    <input 
                      type="text" 
                      required
                      maxLength={2}
                      value={newAddress.state} 
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value.toUpperCase() })}
                      placeholder="SP" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark text-center font-bold" 
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-cream-warm">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-midnight-soft hover:bg-amber text-white font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Salvar Endereço
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddAddressModal(false)}
                    className="px-5 py-2.5 bg-cream hover:bg-[#EAE5DF] text-midnight font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: ADICIONAR NOVO CARTÃO ================= */}
        {showAddCardModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-md w-full border border-cream-dark shadow-2xl">
              <h3 className="font-editorial text-xl font-bold text-midnight mb-4">Cadastrar Novo Cartão</h3>
              <form onSubmit={handleCreateCard} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-midnight mb-1">Número do Cartão *</label>
                  <input 
                    type="text" 
                    required
                    maxLength={19}
                    value={newCard.number} 
                    onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
                    placeholder="0000 0000 0000 0000" 
                    className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark font-bold" 
                  />
                </div>

                <div>
                  <label className="block font-bold text-midnight mb-1">Nome Impresso no Cartão *</label>
                  <input 
                    type="text" 
                    required
                    value={newCard.holderName} 
                    onChange={(e) => setNewCard({ ...newCard, holderName: e.target.value.toUpperCase() })}
                    placeholder="NOME COMO NO CARTÃO" 
                    className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark uppercase font-bold" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-midnight mb-1">Validade *</label>
                    <input 
                      type="text" 
                      required
                      maxLength={5}
                      value={newCard.expiry} 
                      onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                      placeholder="MM/AA" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark text-center font-bold" 
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-midnight mb-1">CVV *</label>
                    <input 
                      type="text" 
                      required
                      maxLength={4}
                      value={newCard.cvv} 
                      onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                      placeholder="123" 
                      className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark text-center font-bold" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-midnight mb-1">Bandeira</label>
                  <select
                    value={newCard.brand}
                    onChange={(e) => setNewCard({ ...newCard, brand: e.target.value })}
                    className="w-full px-3 py-2 rounded-full bg-cream border border-cream-dark font-bold"
                  >
                    <option value="Mastercard Black">Mastercard Black</option>
                    <option value="Visa Infinite">Visa Infinite</option>
                    <option value="American Express Platinum">American Express Platinum</option>
                    <option value="Elo Nanquim">Elo Nanquim</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-cream-warm">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-midnight-soft hover:bg-amber text-white font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Salvar Cartão
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddCardModal(false)}
                    className="px-5 py-2.5 bg-cream hover:bg-[#EAE5DF] text-midnight font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: ADICIONAR FUNDOS NA CARTEIRA ================= */}
        {showAddFundsModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-md w-full border border-cream-dark shadow-2xl text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#304C53] text-[#AFE0E7] flex items-center justify-center text-2xl mx-auto mb-3">
                <FaWallet />
              </div>
              <h3 className="font-editorial text-xl font-bold text-midnight mb-1">Adicionar Saldo à Carteira</h3>
              <p className="text-xs text-sand-taupe mb-4">Escolha um valor para recarregar sua carteira virtual Clothes Store:</p>

              <form onSubmit={handleAddFunds} className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {['100', '250', '500'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setFundAmount(val)}
                      className={`py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                        fundAmount === val ? 'bg-midnight-soft text-white border-[#2C2523]' : 'bg-cream text-midnight border-cream-dark'
                      }`}
                    >
                      + R$ {val}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Confirmar Recarga de R$ {fundAmount}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddFundsModal(false)}
                    className="px-5 py-3 bg-cream text-midnight text-xs font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Newsletter Component */}
        <div className="mt-14">
          <Newsletter />
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default MyAccount;
