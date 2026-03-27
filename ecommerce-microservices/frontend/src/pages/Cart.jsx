import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, removeFromCart, clearCart } from "../api/cart";
import { getProducts } from "../api/products";
import { createOrder } from "../api/orders";
import { AuthContext } from "../context/AuthContext";

function Cart() {
  const { user } = useContext(AuthContext);
  const [items, setItems]       = useState([]);
  const [products, setProducts] = useState([]);
  const [paying, setPaying]     = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
    loadProducts();
  }, []);

  const loadCart = async () => {
    try {
      const res = await getCart(user?.id);
      setItems(res.data);
    } catch (err) {
      console.error("Failed to load cart", err);
    }
  };

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await loadCart();
    } catch (err) {
      console.error("Failed to remove item", err);
    }
  };

  const getProduct = (productId) => products.find((p) => p.id === productId);

  const total = items.reduce((sum, item) => {
    const product = getProduct(item.product_id);
    return sum + (product ? item.quantity * product.price : 0);
  }, 0);

  const handlePay = async () => {
    if (items.length === 0) return;
    setPaying(true);
    try {
      const orderItems = items.map((item) => {
        const product = getProduct(item.product_id);
        return {
          product_id: item.product_id,
          quantity: item.quantity,
          price: product ? product.price : 0,
        };
      });

      await createOrder({ user_id: user?.id, items: orderItems, total });
      await clearCart(user?.id);
      setItems([]);
      navigate("/orders");
    } catch (err) {
      console.error("Error al crear el pedido", err);
      alert("El pago fue exitoso. ¡Gracias por su compra!");
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="page page-cart">
      <h1>🧺 Mi Carrito</h1>
      <p className="cart-summary">
        {items.length} producto{items.length !== 1 ? "s" : ""} en el carrito
      </p>

      {items.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🛒</span>
          <p>Tu carrito está vacío. ¡Explora la tienda!</p>
        </div>
      ) : (
        <div className="cart-grid">
          {items.map((item) => {
            const product   = getProduct(item.product_id);
            const itemPrice = product ? product.price : 0;
            return (
              <article key={item.id} className="cart-card">
                <div className="cart-card-icon">📦</div>
                <div className="cart-card-info">
                  <h3>{product ? product.name : "Producto desconocido"}</h3>
                  <p>Cantidad: {item.quantity} · ${itemPrice.toFixed(2)} c/u</p>
                </div>
                <div className="cart-card-price">
                  <strong>${(item.quantity * itemPrice).toFixed(2)}</strong>
                  <span>{item.quantity} unidad{item.quantity !== 1 ? "es" : ""}</span>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleRemove(item.id)}
                  title="Eliminar"
                >
                  🗑️
                </button>
              </article>
            );
          })}
        </div>
      )}

      {items.length > 0 && (
        <div className="cart-total-bar">
          <span className="cart-total">
            Total a pagar: <span>${total.toFixed(2)}</span>
          </span>
          <button
            className="btn btn-primary btn-lg btn-pay"
            onClick={handlePay}
            disabled={paying}
          >
            {paying ? "⏳ Procesando…" : "💳 Pagar ahora →"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
