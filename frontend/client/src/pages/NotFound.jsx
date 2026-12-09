import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center py-24 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Página não encontrada</h1>
      <p className="mt-2 max-w-sm text-ink-muted">O endereço pode ter mudado ou a página foi removida.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary">Ir para o início</Link>
        <Link to="/produtos" className="btn-outline">Ver produtos</Link>
      </div>
    </div>
  );
}
