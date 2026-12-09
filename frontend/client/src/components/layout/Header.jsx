import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LuChevronRight,
  LuHeart,
  LuLayoutDashboard,
  LuLogOut,
  LuMapPin,
  LuMenu,
  LuPackage,
  LuSearch,
  LuShoppingBag,
  LuUser,
} from 'react-icons/lu';
import SearchBox from './SearchBox';
import { Drawer } from '../ui';
import Logo from '../Logo';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useCatalog } from '../../context/CatalogContext';

const ANNOUNCEMENTS = [
  'Frete grátis acima de R$ 299 para todo o Brasil',
  '5% OFF pagando com Pix',
  'Primeira compra? Use o cupom BEMVINDO10',
  'Até 10x sem juros no cartão',
  'Troca grátis em até 30 dias',
];

function IconButton({ label, count, onClick, to, children }) {
  const cls = 'relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-surface';
  const badge = count > 0 && (
    <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>
  );
  return to ? (
    <Link to={to} aria-label={label} className={cls}>
      {children}
      {badge}
    </Link>
  ) : (
    <button onClick={onClick} aria-label={label} className={cls}>
      {children}
      {badge}
    </button>
  );
}

function AccountMenu() {
  const { user, logout, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fn = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  if (!user)
    return (
      <Link to="/login" className="flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3 transition hover:bg-surface">
        <LuUser className="h-5 w-5" />
        <span className="hidden text-left text-xs leading-tight lg:block">
          Olá, faça seu login
          <br />
          <b>ou cadastre-se</b>
        </span>
      </Link>
    );

  const links = [
    { to: '/minha-conta', label: 'Meus dados', icon: LuUser },
    { to: '/minha-conta/pedidos', label: 'Meus pedidos', icon: LuPackage },
    { to: '/minha-conta/enderecos', label: 'Endereços', icon: LuMapPin },
    { to: '/favoritos', label: 'Favoritos', icon: LuHeart },
    ...(isAdmin ? [{ to: '/admin', label: 'Painel administrativo', icon: LuLayoutDashboard }] : []),
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 transition hover:bg-surface"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
          {user.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
        </span>
        <span className="hidden text-left text-xs leading-tight lg:block">
          Olá, {user.name.split(' ')[0]}
          <br />
          <b>Minha conta</b>
        </span>
      </button>
      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-40 w-60 animate-fade-in rounded-2xl border border-line bg-white p-2 shadow-pop">
          {links.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-surface">
              <Icon className="h-4 w-4 text-ink-muted" /> {label}
            </Link>
          ))}
          <button
            onClick={() => {
              logout();
              setOpen(false);
              navigate('/');
            }}
            className="mt-1 flex w-full items-center gap-3 rounded-xl border-t border-line px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
          >
            <LuLogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { totals, openDrawer } = useCart();
  const { ids } = useWishlist();
  const { categories } = useCatalog();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [msg, setMsg] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, search } = useLocation();

  useEffect(() => {
    const t = setInterval(() => setMsg((m) => (m + 1) % ANNOUNCEMENTS.length), 4000);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearInterval(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Fecha menu/busca ao trocar de rota (ajuste de estado durante o render).
  const [lastRoute, setLastRoute] = useState(pathname + search);
  if (lastRoute !== pathname + search) {
    setLastRoute(pathname + search);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  const navItems = [
    { to: '/produtos?ordenar=novidades', label: 'Novidades' },
    ...categories.map((c) => ({ to: `/produtos?categoria=${c.slug}`, label: c.name })),
  ];

  return (
    <>
      <div className="bg-ink text-white/90">
        <div className="container flex h-9 items-center justify-between gap-4 text-xs">
          <p key={msg} aria-live="polite" className="animate-fade-in truncate">{ANNOUNCEMENTS[msg]}</p>
          <div className="hidden shrink-0 items-center gap-5 text-white/60 md:flex">
            <Link to="/ajuda#entrega" className="hover:text-white">Rastrear pedido</Link>
            <Link to="/ajuda" className="hover:text-white">Central de ajuda</Link>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-30 border-b bg-white/90 backdrop-blur-md transition-shadow ${scrolled ? 'border-transparent shadow-card' : 'border-line'}`}>
        <div className="container flex h-16 items-center gap-3 md:h-[72px] md:gap-8">
          <button onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="-ml-2 grid h-10 w-10 place-items-center rounded-full hover:bg-surface lg:hidden">
            <LuMenu className="h-5 w-5" />
          </button>
          <Logo compact />
          <div className="hidden max-w-xl flex-1 md:block">
            <SearchBox />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <div className="md:hidden">
              <IconButton label="Buscar" onClick={() => setSearchOpen((s) => !s)}>
                <LuSearch className="h-5 w-5" />
              </IconButton>
            </div>
            <div className="max-md:hidden">
              <AccountMenu />
            </div>
            <IconButton label="Favoritos" to="/favoritos" count={ids.length}>
              <LuHeart className="h-5 w-5" />
            </IconButton>
            <IconButton label="Abrir carrinho" onClick={openDrawer} count={totals.count}>
              <LuShoppingBag className="h-5 w-5" />
            </IconButton>
          </div>
        </div>

        {searchOpen && (
          <div className="container animate-fade-in pb-3 md:hidden">
            <SearchBox autoFocus onDone={() => setSearchOpen(false)} />
          </div>
        )}

        {/* Celular/tablet: faixa com rolagem lateral. Desktop: itens centralizados */}
        <nav className="border-t border-line" aria-label="Categorias">
          <div className="no-scrollbar container flex h-11 items-center gap-1 overflow-x-auto whitespace-nowrap text-sm font-medium lg:justify-center lg:overflow-visible">
            {navItems.map((n) => {
              const active = pathname + search === n.to;
              return (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={`relative shrink-0 px-3 py-2.5 transition hover:text-ink ${active ? 'text-ink after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:bg-ink' : 'text-ink-soft'}`}
                >
                  {n.label}
                </NavLink>
              );
            })}
            <Link to="/produtos?ofertas=1" className="ml-2 mr-4 shrink-0 tag bg-brand text-white hover:bg-brand-600 lg:mr-0">
              Ofertas
            </Link>
          </div>
        </nav>
      </header>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} side="left" title="Menu" width="max-w-xs">
        <div className="border-b border-line p-5">
          {user ? (
            <Link to="/minha-conta" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-bold text-brand-700">{user.name[0]}</span>
              <span className="text-sm">
                Olá, <b>{user.name.split(' ')[0]}</b>
                <br />
                <span className="text-ink-muted">Ver minha conta</span>
              </span>
            </Link>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="btn-primary btn-sm flex-1">Entrar</Link>
              <Link to="/cadastro" className="btn-outline btn-sm flex-1">Criar conta</Link>
            </div>
          )}
        </div>
        <ul className="p-2">
          {[...navItems, { to: '/produtos?ofertas=1', label: 'Ofertas' }].map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium hover:bg-surface">
                {n.label} <LuChevronRight className="h-4 w-4 text-ink-muted" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-line p-2">
          {user && (
            <Link to="/minha-conta/pedidos" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm hover:bg-surface">
              <LuPackage className="h-4 w-4" /> Meus pedidos
            </Link>
          )}
          <Link to="/ajuda" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm hover:bg-surface">
            Central de ajuda
          </Link>
        </div>
      </Drawer>
    </>
  );
}
