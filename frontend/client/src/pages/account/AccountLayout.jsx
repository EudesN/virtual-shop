import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LuHeart, LuLock, LuLogOut, LuMapPin, LuPackage, LuUser, LuAward } from 'react-icons/lu';
import { useAuth } from '../../context/AuthContext';

const LINKS = [
  { to: '/minha-conta', end: true, label: 'Meus dados', icon: LuUser },
  { to: '/minha-conta/pedidos', label: 'Pedidos', icon: LuPackage },
  { to: '/minha-conta/enderecos', label: 'Endereços', icon: LuMapPin },
  { to: '/favoritos', label: 'Favoritos', icon: LuHeart },
  { to: '/minha-conta/seguranca', label: 'Segurança', icon: LuLock },
];

export default function AccountLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="container py-8">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-lg font-extrabold text-brand-700">
          {user.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Olá, {user.name.split(' ')[0]}</h1>
          <p className="text-sm text-ink-muted">{user.email}</p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-surface px-4 py-3 text-sm">
          <LuAward className="h-5 w-5 text-brand" />
          <span><b>{user.points || 0}</b> pontos de fidelidade</span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0" aria-label="Minha conta">
          {LINKS.map(({ to, end, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${isActive ? 'bg-ink text-white' : 'hover:bg-surface max-lg:border max-lg:border-line'}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 max-lg:border max-lg:border-line"
          >
            <LuLogOut className="h-4 w-4" /> Sair
          </button>
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
