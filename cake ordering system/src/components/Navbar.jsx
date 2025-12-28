import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO / TITLE */}
        <h1 className="nav-logo">ONLINE CAKE SHOP</h1>

        {/* MENU */}
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/category">Category</Link></li>
         
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
