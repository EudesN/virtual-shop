import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const initialUserData = {
  id: 'usr_89214',
  name: 'Maria Clara Vasconcellos',
  firstName: 'Maria Clara',
  email: 'maria.clara@aurelune.com',
  phone: '(11) 98765-4321',
  cpf: '123.456.789-00',
  birthDate: '1994-06-18',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  walletBalance: 450.00,
  cashbackBalance: 68.50,
  memberTier: 'Membro VIP Atelier',
  memberPoints: 1840,
  joinedDate: 'Fevereiro de 2024'
};

const initialAddresses = [
  {
    id: 1,
    tag: 'Casa (Principal)',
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

const initialCards = [
  {
    id: 1,
    holderName: 'MARIA C VASCONCELLOS',
    last4: '4892',
    brand: 'Mastercard Black',
    expiry: '08/29',
    isDefault: true
  },
  {
    id: 2,
    holderName: 'MARIA C VASCONCELLOS',
    last4: '1034',
    brand: 'Visa Infinite',
    expiry: '11/30',
    isDefault: false
  }
];

const initialCoupons = [
  {
    id: 'c1',
    code: 'AURELUNE10',
    discountPercent: 10,
    title: '10% OFF em toda a coleção Atelier',
    minOrderValue: 200,
    expiresIn: 'Válido até 31/12/2026',
    type: 'Geral'
  },
  {
    id: 'c2',
    code: 'VIP20',
    discountPercent: 20,
    title: '20% OFF Exclusivo Membro VIP',
    minOrderValue: 500,
    expiresIn: 'Válido por mais 15 dias',
    type: 'VIP'
  },
  {
    id: 'c3',
    code: 'FRETEGRATIS',
    discountPercent: 0,
    title: 'Frete Cortesia para todo o Brasil',
    minOrderValue: 150,
    expiresIn: 'Válido até o fim do mês',
    type: 'Frete'
  }
];

const initialOrders = [
  {
    id: '#AUR-2026-8941',
    date: '28 de Agosto, 2026',
    status: 'Em Transporte',
    statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
    total: 850.00,
    itemsCount: 2,
    trackingCode: 'BR984712034SP',
    items: [
      {
        name: 'Trench Coat Oversized Sand',
        color: 'Sand',
        size: 'M',
        price: 850.00,
        image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=300&q=80'
      }
    ]
  },
  {
    id: '#AUR-2026-7210',
    date: '14 de Julho, 2026',
    status: 'Entregue',
    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    total: 620.00,
    itemsCount: 1,
    trackingCode: 'BR712903841SP',
    items: [
      {
        name: 'Vestido Midi Linho Natural & Seda',
        color: 'Off-White',
        size: 'P',
        price: 620.00,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80'
      }
    ]
  }
];

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentUser, setCurrentUser] = useState(initialUserData);
  const [addresses, setAddresses] = useState(initialAddresses);
  const [cards, setCards] = useState(initialCards);
  const [coupons, setCoupons] = useState(initialCoupons);
  const [orders, setOrders] = useState(initialOrders);

  const login = (userData) => {
    setIsLoggedIn(true);
    if (userData) {
      setCurrentUser(prev => ({ ...prev, ...userData }));
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser(prev => ({
      ...prev,
      ...updatedFields,
      firstName: updatedFields.name ? updatedFields.name.split(' ')[0] : prev.firstName
    }));
  };

  const addAddress = (newAddr) => {
    const id = Date.now();
    const created = { ...newAddr, id, isDefault: addresses.length === 0 };
    setAddresses([...addresses, created]);
  };

  const removeAddress = (id) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  const setDefaultAddress = (id) => {
    setAddresses(addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    })));
  };

  const addCard = (newCard) => {
    const id = Date.now();
    const created = { ...newCard, id, isDefault: cards.length === 0 };
    setCards([...cards, created]);
  };

  const removeCard = (id) => {
    setCards(cards.filter(c => c.id !== id));
  };

  const setDefaultCard = (id) => {
    setCards(cards.map(c => ({
      ...c,
      isDefault: c.id === id
    })));
  };

  const addWalletBalance = (amount) => {
    setCurrentUser(prev => ({
      ...prev,
      walletBalance: prev.walletBalance + Number(amount)
    }));
  };

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      currentUser,
      addresses,
      cards,
      coupons,
      orders,
      login,
      logout,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addCard,
      removeCard,
      setDefaultCard,
      addWalletBalance
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider');
  }
  return context;
};

export default AuthContext;
