
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FaUser, 
  FaBoxOpen, 
  FaMapMarkerAlt, 
  FaCreditCard, 
  FaTag, 
  FaSignOutAlt, 
  FaWallet, 
  FaCrown,
  FaShieldAlt,
  FaChevronRight
} from 'react-icons/fa';

export const UserPopout = ({ onClose }) => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
    navigate('/login');
  };

  const navItems = [
    { label: 'Meu Perfil & Dados', icon: FaUser, path: '/minha-conta?tab=perfil' },
    { label: 'Meus Pedidos', icon: FaBoxOpen, path: '/minha-conta?tab=pedidos', badge: '1 a caminho' },
    { label: 'Endereços Salvos', icon: FaMapMarkerAlt, path: '/minha-conta?tab=enderecos' },
    { label: 'Carteira & Cartões', icon: FaCreditCard, path: '/minha-conta?tab=carteira' },
    { label: 'Meus Cupons & Benefícios', icon: FaTag, path: '/minha-conta?tab=cupons', badge: '3 disponíveis' },
  ];

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-3xl shadow-2xl border border-cream-dark p-5 z-50 animate-scale-reveal text-midnight-soft cursor-default">
      
      {/* User Header Info */}
      <div className="flex items-center gap-3 pb-4 border-b border-cream-warm">
        <div className="relative">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name} 
            className="w-12 h-12 rounded-full object-cover border-2 border-amber"
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-midnight-soft text-gold flex items-center justify-center text-[9px] shadow-xs">
            <FaCrown />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-gold block">
            {currentUser.memberTier}
          </span>
          <h4 className="text-xs font-bold text-midnight-soft truncate leading-tight">
            {currentUser.name}
          </h4>
          <span className="text-[10px] text-sand-taupe truncate block">
            {currentUser.email}
          </span>
        </div>
      </div>

      {/* Quick Wallet Balance Widget */}
      <div className="my-3.5 p-3 rounded-2xl bg-cream border border-cream-dark flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-teal text-teal-light flex items-center justify-center text-xs">
            <FaWallet />
          </div>
          <div>
            <span className="text-[9px] text-sand-taupe uppercase font-bold tracking-wider block">
              Saldo em Carteira
            </span>
            <span className="text-xs font-extrabold text-midnight-soft">
              R$ {currentUser.walletBalance.toFixed(2)}
            </span>
          </div>
        </div>

        <Link
          to="/minha-conta?tab=carteira"
          onClick={onClose}
          className="text-[10px] font-bold text-amber hover:underline"
        >
          Ver Extrato &rarr;
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="space-y-1 pt-1">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              to={item.path}
              onClick={onClose}
              className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-cream text-xs font-semibold text-walnut-light hover:text-midnight-soft transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-sm text-sand-taupe group-hover:text-amber transition-colors" />
                <span>{item.label}</span>
              </div>

              <div className="flex items-center gap-1.5">
                {item.badge && (
                  <span className="text-[9px] font-bold bg-cream text-amber border border-cream-dark px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                <FaChevronRight className="text-[9px] text-sand-stone group-hover:text-midnight-soft transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Footer: Logout & Full Account Link */}
      <div className="mt-3 pt-3 border-t border-cream-warm flex items-center justify-between">
        <Link
          to="/minha-conta"
          onClick={onClose}
          className="text-[11px] font-bold text-midnight-soft hover:text-amber transition-colors"
        >
          Acessar Minha Conta
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-600 hover:text-rose-700 transition-colors cursor-pointer"
        >
          <FaSignOutAlt className="text-xs" />
          <span>Sair</span>
        </button>
      </div>

    </div>
  );
};

export default UserPopout;
