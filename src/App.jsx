import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import OrderSummary from './pages/OrderSummary';
import Cart from './components/Cart';
import ThemeToggle from './components/ThemeToggle';
import './index.css';
import AdminPanel from './pages/AdminPanel';


function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [theme, setTheme] = useState('light');

  const addToCart = (item) => {
    const exists = cart.find(c => c.id === item.id);
    if (exists) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const clearCart = () => setCart([]);

  return (
    <div className={`app ${theme}`}>
      <Navbar setPage={setPage} />


      <div className="container">
        {page === 'home' && <Home />}
        {page === 'menu' && <Menu addToCart={addToCart} />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
        {page === 'summary' && <OrderSummary cart={cart} />}
        {page === 'admin' && <AdminPanel />}

      </div>
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <Cart cart={cart} clearCart={clearCart} goToSummary={() => setPage('summary')} />
    </div>
  );
}

export default App;
