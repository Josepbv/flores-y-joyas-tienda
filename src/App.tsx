import { Routes, Route } from 'react-router-dom';
import CatalogoPage from './pages/CatalogoPage/CatalogoPage';
import ProductoPage from './pages/ProductoPage/ProductoPage';
import CarritoPage from './pages/CarritoPage/CarritoPage';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import ConfirmacionPage from './pages/ConfirmacionPage/ConfirmacionPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import Layout from './components/Layout/Layout';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CatalogoPage />} />
        <Route path="/producto/:id" element={<ProductoPage />} />
        <Route path="/carrito" element={<CarritoPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/pedido-confirmado" element={<ConfirmacionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;