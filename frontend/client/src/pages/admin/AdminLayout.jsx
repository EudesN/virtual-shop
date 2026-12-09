import { Link, NavLink, Outlet } from 'react-router-dom';
import { LuArrowLeft, LuLayers, LuLayoutDashboard, LuShirt, LuTag } from 'react-icons/lu';
import { useCatalog } from '../../context/CatalogContext';
import { API_ENABLED } from '../../services/api';
import Logo from '../../components/Logo';

const LINKS = [
  { to: '/admin', end: true, label: 'Visão geral', icon: LuLayoutDashboard },
  { to: '/admin/produtos', label: 'Produtos', icon: LuShirt },
  { to: '/admin/categorias', label: 'Categorias', icon: LuLayers },
  { to: '/admin/marcas', label: 'Marcas', icon: LuTag },
];

export default function AdminLayout() {
  const { source } = useCatalog();
  return (
    <div className="min-h-screen bg-surface lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-ink text-white lg:min-h-screen lg:border-0">
        <div className="flex h-16 items-center px-6">
          <Logo tone="light" suffix="Admin" />
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">
          {LINKS.map(({ to, end, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-white/15' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
          <Link to="/" className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/70 hover:text-white lg:mt-6">
            <LuArrowLeft className="h-4 w-4" /> Voltar à loja
          </Link>
        </nav>
      </aside>
      <main className="min-w-0 p-4 md:p-8">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs ring-1 ring-line">
          <span className={`h-2 w-2 rounded-full ${source === 'api' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          {source === 'api' ? 'Conectado à API (backend Spring)' : API_ENABLED ? 'API indisponível — usando dados locais' : 'Modo demonstração — dados salvos no navegador'}
        </p>
        <Outlet />
      </main>
    </div>
  );
}
