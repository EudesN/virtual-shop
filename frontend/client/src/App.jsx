import { Component } from 'react'
import './App.css'
import Header from './components/Header'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Home from './Pages/Home'
import HelpCenter from './Pages/HelpCenter'
import ProductListing from './Pages/ProductListing'
import ProductDetails from './Pages/ProductDetails'
import Auth from './Pages/Auth'
import Cart from './Pages/Cart'
import Checkout from './Pages/Checkout'
import MyAccount from './Pages/MyAccount'
import MyList from './Pages/MyList'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '40px auto', background: '#fff5f5', border: '1px solid #feb2b2', borderRadius: '16px' }}>
          <h2 style={{ color: '#c53030', marginBottom: '16px' }}>⚠️ Erro durante a renderização:</h2>
          <pre style={{ background: '#2d3748', color: '#fff', padding: '16px', borderRadius: '8px', overflowX: 'auto', fontSize: '13px' }}>
            {this.state.error && this.state.error.toString()}
          </pre>
          <details style={{ marginTop: '16px', color: '#4a5568' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Ver detalhes do Stack Trace</summary>
            <pre style={{ marginTop: '8px', fontSize: '11px', whiteSpace: 'pre-wrap' }}>
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </pre>
          </details>
          <button 
            onClick={() => window.location.reload()} 
            style={{ marginTop: '20px', padding: '10px 20px', background: '#BB6C43', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Recarregar Página
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/verify-email';

  return (
    <>
      {!isAuthPage && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/carrinho" element={<Cart />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/minha-conta" element={<MyAccount />} />
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/minha-lista" element={<MyList />} />
        <Route path="/favoritos" element={<MyList />} />
        <Route path="/wishlist" element={<MyList />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/verify-email" element={<Auth />} />
        <Route path="/help-center" element={<HelpCenter />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            <BrowserRouter>
              <AppContent />
            </BrowserRouter>
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}



