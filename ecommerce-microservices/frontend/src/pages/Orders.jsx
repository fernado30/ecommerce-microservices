import { useEffect, useState, useCallback, useContext } from "react";
import { getOrders, deleteOrder } from "../api/orders";
import { AuthContext } from "../context/AuthContext";

const STATUS_CONFIG = {
  pendiente:  { label: "Pendiente",  emoji: "🕐", cls: "status-pendiente"  },
  preparando: { label: "Preparando", emoji: "📦", cls: "status-preparando" },
  enviado:    { label: "Enviado",    emoji: "🚚", cls: "status-enviado"    },
  entregado:  { label: "Entregado",  emoji: "✅", cls: "status-entregado"  },
  cancelado:  { label: "Cancelado",  emoji: "❌", cls: "status-cancelado"  },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pendiente;
  return (
    <span className={`order-status-badge ${cfg.cls}`}>
      {cfg.emoji} {cfg.label}
    </span>
  );
}

function Orders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = async (order) => {
    if (!window.confirm(`¿Eliminar el pedido #${order.id}?`)) return;
    try {
      await deleteOrder(order.id);
      setOrders((prev) => prev.filter((o) => o.id !== order.id));
    } catch (err) {
      alert("No se pudo eliminar el pedido");
    }
  };

  const loadOrders = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const res = await getOrders(user?.id);
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to load orders", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // carga inicial
  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // refresco automático cada 20 segundos
  useEffect(() => {
    const interval = setInterval(() => loadOrders(true), 20000);
    return () => clearInterval(interval);
  }, [loadOrders]);

  if (loading) {
    return (
      <div className="page-orders">
        <div className="empty-state">
          <span className="empty-icon">⏳</span>
          <p>Cargando pedidos…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-orders">
      <div className="orders-page-header">
        <h1>📦 Mis Pedidos</h1>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => loadOrders(true)}
          disabled={refreshing}
        >
          {refreshing ? "⏳ Actualizando…" : "🔄 Actualizar estados"}
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>Aún no tienes pedidos realizados.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-id">Pedido #{order.id}</span>
                <StatusBadge status={order.status} />
                <span className="order-total-badge">
                  ${Number(order.total).toFixed(2)}
                </span>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(order)}
                >
                  🗑️ Eliminar
                </button>
              </div>

              {order.items && order.items.length > 0 && (
                <table className="order-items-table">
                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>Producto #{item.product_id}</td>
                        <td>Cantidad: {item.quantity}</td>
                        <td>${Number(item.price).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
