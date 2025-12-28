
import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Register from './pages/Register';
import Login from './pages/Login';
import Category from './pages/Category';
import About from './pages/About ';




function App() {
return (
<Router>
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/cart" element={<Cart />} />
<Route path="/checkout" element={<Checkout />} />
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/about" element={<About />} />
<Route path="/category" element={<Category />} />

</Routes>
<Footer />
</Router>
);
}
export default App;


