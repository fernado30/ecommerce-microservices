import { useState, useEffect } from "react";
import { getAllOrders, updateOrderStatus } from "../api/admin";
import { deleteOrder } from "../api/orders";

const STATUSES = [
  { value: "pendiente",  label: "🕐 Pendiente"  },
  { value: "preparando", label: "📦 Preparando" },
  { value: "enviado",    label: "🚚 Enviado"    },
  { value: "entregado",  label: "✅ Entregado"  },
  { value: "cancelado",  label: "❌ Cancelado"  },
];

const STATUS_CONFIG = {
  pendiente:  { cls: "status-pendiente"  },
  preparando: { cls: "status-preparando" },
  enviado:    { cls: "status-enviado"    },
  entregado:  { cls: "status-entregado"  },
  cancelado:  { cls: "status-cancelado"  },
};

function AdminOrders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null); // order id being updated

  useEffect(() => {
    loadAllOrders();
  }, []);

  const loadAllOrders = async () => {
    try {
      setLoading(true);
      const res = await getAllOrders();
      setOrders(res.data);
    } catch (err) {
      console.error("Error loading orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (orderId) => {
    if (!window.confirm(`¿Eliminar el pedido #${orderId}?`)) return;
    try {
      await deleteOrder(orderId);
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
    } catch (err) {
      alert("No se pudo eliminar el pedido");
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error("Error updating status:", err);
      alert("No se pudo actualizar el estado");
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="empty-state">
        <span className="empty-icon">⏳</span>
        <p>Cargando pedidos…</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Todos los Pedidos</h2>

      {orders.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🧾</span>
          <p>No hay pedidos registrados.</p>
        </div>
      ) : (
        orders.map((order) => {
          const statusCfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pendiente;
          return (
            <div key={order.id} className="admin-order-card">
              <div className="admin-order-header">
                <span><strong>Pedido #{order.id}</strong></span>
                <span>👤 {order.username}</span>

                {/* Badge de estado */}
                <span className={`order-status-badge ${statusCfg.cls}`}>
                  {STATUSES.find((s) => s.value === order.status)?.label || "🕐 Pendiente"}
                </span>

                {/* Selector de estado — solo admin */}
                <div className="status-select-wrap">
                  <select
                    className="status-select"
                    value={order.status || "pendiente"}
                    disabled={updating === order.id}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  {updating === order.id && (
                    <span className="status-updating">Guardando…</span>
                  )}
                </div>

                <span className="admin-order-total">
                  ${Number(order.total).toFixed(2)}
                </span>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(order.id)}
                >
                  🗑️ Eliminar
                </button>
              </div>

              {order.items && order.items.length > 0 && (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cantidad</th>
                      <th>Precio unitario</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>#{item.product_id}</td>
                        <td>{item.quantity}</td>
                        <td>${Number(item.price).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default AdminOrders;
