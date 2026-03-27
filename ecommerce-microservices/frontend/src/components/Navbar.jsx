import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar({ darkMode, onToggleDarkMode }) {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" onClick={closeMenu}>
        🛍️ <span>ShopTech</span>
      </Link>

      <div className={`navbar-links${menuOpen ? " open" : ""}`}>
        <Link to="/" className="nav-link" onClick={closeMenu}>🏠 Inicio</Link>
        <Link to="/shop" className="nav-link" onClick={closeMenu}>🛒 Tienda</Link>
        <Link to="/cart" className="nav-link" onClick={closeMenu}>🧺 Carrito</Link>
        <Link to="/orders" className="nav-link" onClick={closeMenu}>📦 Pedidos</Link>
        {user && user.role === "admin" && (
          <Link to="/admin" className="nav-link" onClick={closeMenu}>⚙️ Admin</Link>
        )}
      </div>

      <div className="navbar-actions">
        <button className="btn btn-secondary btn-sm" onClick={onToggleDarkMode}>
          {darkMode ? "☀️" : "🌙"}
        </button>
        {user ? (
          <>
            <span className="navbar-username">{user.username}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => { logout(); closeMenu(); }}>
              Salir
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm" onClick={closeMenu}>
            Iniciar sesión
          </Link>
        )}
        <button
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
