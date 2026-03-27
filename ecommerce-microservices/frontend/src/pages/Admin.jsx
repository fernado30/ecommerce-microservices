import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import AdminProducts from "./AdminProducts";
import AdminCategories from "./AdminCategories";
import AdminOrders from "./AdminOrders";

function Admin() {
  const [activeTab, setActiveTab] = useState("products");
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user || user.role !== "admin") {
    return (
      <div className="access-denied">
        <span className="denied-icon">🔒</span>
        <h2>Acceso restringido</h2>
        <p>Esta área es exclusiva para administradores.</p>
        <button className="btn btn-primary" onClick={() => navigate("/login")}>
          Ir al login
        </button>
      </div>
    );
  }

  return (
    <div className="page page-admin">
      <div className="admin-header">
        <h1>⚙️ Panel de Administración</h1>
        <div className="admin-header-right">
          <span>Bienvenido, {user.username}</span>
          <button className="btn btn-danger btn-sm" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`admin-tab-btn ${activeTab === "products" ? "active" : ""}`}
          onClick={() => setActiveTab("products")}
        >
          📦 Productos
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "categories" ? "active" : ""}`}
          onClick={() => setActiveTab("categories")}
        >
          🏷️ Categorías
        </button>
        <button
          className={`admin-tab-btn ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          🧾 Pedidos
        </button>
      </div>

      <div className="admin-content">
        {activeTab === "products"   && <AdminProducts />}
        {activeTab === "categories" && <AdminCategories />}
        {activeTab === "orders"     && <AdminOrders />}
      </div>
    </div>
  );
}

export default Admin;
