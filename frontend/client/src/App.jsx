import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MiniCart from './components/layout/MiniCart';
import { Spinner } from './components/ui';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastProvider } from './context/ToastContext';
import { CatalogProvider } from './context/CatalogContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrdersProvider } from './context/OrdersContext';

const Home = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const Product = lazy(() => import('./pages/Product'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'));
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const AccountLayout = lazy(() => import('./pages/account/AccountLayout'));
const Profile = lazy(() => import('./pages/account/Profile'));
const Orders = lazy(() => import('./pages/account/Orders'));
const OrderDetail = lazy(() => import('./pages/account/OrderDetail'));
const Addresses = lazy(() => import('./pages/account/Addresses'));
const Security = lazy(() => import('./pages/account/Security'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Help = lazy(() => import('./pages/Help'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('./pages/admin/Products'));
const AdminTaxonomy = lazy(() => import('./pages/admin/Taxonomy'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/** Limpa o erro da tela quando a pessoa navega para outra rota. */
function RoutedErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}

/** Exige login; envia para /login guardando a rota de origem. */
function RequireAuth({ admin = false }) {
  const { user, isAdmin } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  if (admin && !isAdmin) return <Navigate to="/" replace />;
  return <Outlet />;
}

function StoreLayout() {
  return (
    <>
      <Header />
      <MiniCart />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

const Loading = () => (
  <div className="grid min-h-[60vh] place-items-center text-ink-muted">
    <Spinner className="h-6 w-6" />
  </div>
);

export default function App() {
  return (
    <ToastProvider>
      <CatalogProvider>
        <AuthProvider>
          <OrdersProvider>
            <WishlistProvider>
              <CartProvider>
                <BrowserRouter>
                  <ScrollToTop />
                  <RoutedErrorBoundary>
                  <Suspense fallback={<Loading />}>
                    <Routes>
                      <Route element={<StoreLayout />}>
                        <Route index element={<Home />} />
                        <Route path="produtos" element={<Catalog />} />
                        <Route path="produto/:id" element={<Product />} />
                        <Route path="carrinho" element={<Cart />} />
                        <Route path="favoritos" element={<Wishlist />} />
                        <Route path="ajuda" element={<Help />} />
                        <Route element={<RequireAuth />}>
                          <Route path="pedido/:id/confirmacao" element={<OrderConfirmation />} />
                          <Route path="minha-conta" element={<AccountLayout />}>
                            <Route index element={<Profile />} />
                            <Route path="pedidos" element={<Orders />} />
                            <Route path="pedidos/:id" element={<OrderDetail />} />
                            <Route path="enderecos" element={<Addresses />} />
                            <Route path="seguranca" element={<Security />} />
                          </Route>
                        </Route>
                        <Route path="*" element={<NotFound />} />
                      </Route>

                      <Route path="login" element={<Login />} />
                      <Route path="cadastro" element={<Register />} />
                      <Route path="recuperar-senha" element={<ForgotPassword />} />

                      <Route element={<RequireAuth />}>
                        <Route path="checkout" element={<Checkout />} />
                      </Route>

                      <Route element={<RequireAuth admin />}>
                        <Route path="admin" element={<AdminLayout />}>
                          <Route index element={<AdminDashboard />} />
                          <Route path="produtos" element={<AdminProducts />} />
                          <Route path="categorias" element={<AdminTaxonomy kind="category" />} />
                          <Route path="marcas" element={<AdminTaxonomy kind="brand" />} />
                        </Route>
                      </Route>
                    </Routes>
                  </Suspense>
                  </RoutedErrorBoundary>
                </BrowserRouter>
              </CartProvider>
            </WishlistProvider>
          </OrdersProvider>
        </AuthProvider>
      </CatalogProvider>
    </ToastProvider>
  );
}
