import { Outlet, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Cart from './pages/Cart';
import Home from './pages/Home';
import Landing from './pages/Landing';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Orders from './pages/Orders';
import ProductDetail from './pages/ProductDetail';
import Register from './pages/Register';
import SellerNewProduct from './pages/SellerNewProduct';

// Páginas internas ficam num contentor com largura limitada; a landing ocupa a largura toda.
function PageShell() {
  return (
    <div className="wrap page">
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route element={<PageShell />}>
          <Route path="loja" element={<Home />} />
          <Route path="produto/:id" element={<ProductDetail />} />
          <Route path="carrinho" element={<Cart />} />
          <Route path="pedidos" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="vender" element={<ProtectedRoute roles={['seller', 'admin']}><SellerNewProduct /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
      {/* Ecrãs de autenticação: página inteira, sem cabeçalho nem rodapé */}
      <Route path="entrar" element={<Login />} />
      <Route path="criar-conta" element={<Register />} />
    </Routes>
  );
}
