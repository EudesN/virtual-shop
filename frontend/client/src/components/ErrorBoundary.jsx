import { Component } from 'react';

/**
 * Captura erros de renderização para a tela não ficar em branco.
 * Precisa ser uma classe: React ainda não tem hook para isso.
 * Envolve as rotas em App.jsx; `resetKey` (a rota atual) limpa o erro ao navegar.
 */
export default class ErrorBoundary extends Component {
  state = { error: null, key: this.props.resetKey };

  static getDerivedStateFromError(error) {
    return { error };
  }

  static getDerivedStateFromProps(props, state) {
    return props.resetKey !== state.key ? { error: null, key: props.resetKey } : null;
  }

  componentDidCatch(error, info) {
    // Em produção, aqui seria o lugar de enviar o erro para um serviço como Sentry.
    console.error('Erro na interface:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container grid min-h-[60vh] place-items-center py-16 text-center">
        <div className="max-w-md">
          <span className="tag bg-brand text-white">Erro</span>
          <h1 className="mt-4 text-2xl font-semibold">Esta página não carregou</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Algo falhou ao montar a tela. Recarregue a página; se continuar, volte para o início e tente de novo.
          </p>
          {import.meta.env.DEV && (
            <pre className="mt-4 overflow-x-auto rounded-lg bg-surface p-3 text-left text-xs text-red-700">{String(this.state.error)}</pre>
          )}
          <div className="mt-6 flex justify-center gap-2">
            <button onClick={() => window.location.reload()} className="btn-primary">Recarregar página</button>
            <a href="/" className="btn-outline">Ir para o início</a>
          </div>
        </div>
      </div>
    );
  }
}
