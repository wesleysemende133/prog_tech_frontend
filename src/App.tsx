import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProviders } from './context/AppProviders';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { SellerProducts } from './pages/SellerProducts';
import { Cart } from './pages/Cart';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { DeliveryPanel } from './pages/DeliveryPanel';

export function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Rotas Públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Rotas Protegidas para Vendedores / Admin */}
            <Route
              path="/seller/products"
              element={
                <ProtectedRoute allowedRoles={['SELLER', 'ADMIN']}>
                  <SellerProducts />
                </ProtectedRoute>
              }
            />

            {/* Rotas Protegidas para Entregadores / Admin / Vendedores */}
            <Route
              path="/deliveries"
              element={
                <ProtectedRoute allowedRoles={['DELIVERY', 'ADMIN', 'SELLER']}>
                  <DeliveryPanel />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProviders>
  );
}

export default App;