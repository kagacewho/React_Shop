import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './pages/layout';
import NoMatch from './pages/noMatch';
import Shop from './pages/shop';
import Checkout from './pages/checkout';
import Product from './pages/product';
import Cart from './pages/cart';
import { ROUTES } from './utils/constants';
import Login from './pages/login';
import Register from './pages/register';
import OrderSuccess from './pages/orderSuccess';
import Account from './pages/account';

const staticProducts = [
  { 
    id: 1, 
    name: 'Balenciaga', 
    price: 1.656, 
    description: 'Small Le City Moto leather shoulder bag',
    photo: 'https://cdn-images.farfetch-contents.com/32/34/63/36/32346336_62294557_1000.jpg'
  },
  { 
    id: 2, 
    name: 'Anti Social Social Club', 
    price: 358, 
    description: 'Logo-embroidered hoodie',
    photo: 'https://cdn-images.farfetch-contents.com/32/50/71/60/32507160_62731220_1000.jpg'
  },
  { 
    id: 3, 
    name: 'Rick Owens', 
    price: 982, 
    description: 'lace-up sneakers',
    photo: 'https://cdn-images.farfetch-contents.com/33/12/73/57/33127357_63665478_1000.jpg'
  },
  { 
    id: 4, 
    name: 'Rick Owens', 
    price: 865, 
    description: 'Cotton flared jeans',
    photo: 'https://cdn-images.farfetch-contents.com/30/68/76/41/30687641_62231974_1000.jpg'
  },
  { 
    id: 5, 
    name: 'MM6 Maison Margiela', 
    price: 510, 
    description: 'Сurb-chain cuff bracelet',
    photo: 'https://cdn-images.farfetch-contents.com/30/43/64/38/30436438_59431227_1000.jpg'
  },
  { 
    id: 6, 
    name: 'Cartier Eyewear', 
    price: 954, 
    description: 'Panthère rimless glasses',
    photo: 'https://cdn-images.farfetch-contents.com/32/20/22/68/32202268_62179849_1000.jpg'
  },
];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(staticProducts);
  const [filters, setFilters] = useState({ name: '', sortBy: '-created' });

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsAuthenticated(!!user);
  }, []);

  function handleLogin(auth) {
    setIsAuthenticated(auth);
  }

  function handleLogout(auth) {
    setIsAuthenticated(auth);
  }

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(id, change) {
    setCart(prev => prev.map(p => {
      if (p.id === id) {
        const newQty = (p.quantity || 1) + change;
        return newQty > 0 ? { ...p, quantity: newQty } : null;
      }
      return p;
    }).filter(Boolean));
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function applyFilters(e) {
    e.preventDefault();
    let filtered = staticProducts.filter((p) => 
      p.name.toLowerCase().includes(filters.name.toLowerCase())
    );
    if (filters.sortBy === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === '-price') {
      filtered.sort((a, b) => b.price - a.price);
    }
    setProducts(filtered);
  }

  const cartTotalItems = cart.reduce((acc, p) => acc + (p.quantity || 1), 0);

  return (
    <Routes>
      <Route path="/" element={<Layout isAuthenticated={isAuthenticated} cartLength={cartTotalItems} />}>
        <Route index element={<Shop products={products} filters={filters} setFilters={setFilters} onApplyFilters={applyFilters} />} />
        <Route path={`${ROUTES.PRODUCT}/:id`} element={<Product products={products} cart={cart} onAddToCart={addToCart} onRemoveFromCart={removeFromCart} />} />
        <Route path={ROUTES.CART} element={<Cart cart={cart} onUpdateQuantity={updateQuantity} onRemoveFromCart={removeFromCart} />} />

        {isAuthenticated ? (
          <>
            <Route path={ROUTES.CHECKOUT} element={<Checkout cart={cart} onClearCart={clearCart} />} />
            <Route path={ROUTES.ORDER_SUCCESS} element={<OrderSuccess />} />
            <Route path={ROUTES.ACCOUNT} element={<Account onLogout={handleLogout} />} />
          </>
        ) : (
          <>
            <Route path={ROUTES.LOGIN} element={<Login onLogin={handleLogin} />} />
            <Route path={ROUTES.REGISTER} element={<Register onLogin={handleLogin} />} />
          </>
        )}

        <Route path="*" element={<NoMatch />} />
      </Route>
    </Routes>
  );
}

export default App;