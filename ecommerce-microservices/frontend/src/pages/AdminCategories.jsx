import { useState, useEffect } from "react";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../api/categories";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName]             = useState("");
  const [editingId, setEditingId]   = useState(null);
  const [editName, setEditName]     = useState("");
  const [saving, setSaving]         = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Ingresa un nombre para la categoría");
      return;
    }
    try {
      await createCategory({ name: name.trim() });
      setName("");
      await loadCategories();
    } catch (error) {
      alert("No se pudo agregar la categoría");
    }
  };

  const startEdit = (category) => {
    setEditingId(category.id);
    setEditName(category.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  const handleSaveEdit = async (id) => {
    if (!editName.trim()) return;
    setSaving(id);
    try {
      await updateCategory(id, { name: editName.trim() });
      setEditingId(null);
      await loadCategories();
    } catch (error) {
      alert("No se pudo actualizar la categoría");
    } finally {
      setSaving(null);
    }
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`¿Eliminar la categoría "${category.name}"?`)) return;
    try {
      await deleteCategory(category.id);
      await loadCategories();
    } catch (error) {
      alert("No se pudo eliminar la categoría");
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Gestionar Categorías</h2>

      <div className="admin-form-card">
        <h3>Nueva categoría</h3>
        <form onSubmit={handleAddCategory}>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Nombre de la categoría</label>
              <input
                className="form-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Electrónica, Ropa, Deportes…"
              />
            </div>
            <div className="form-field" style={{ maxWidth: "130px" }}>
              <label className="form-label">&nbsp;</label>
              <button type="submit" className="btn btn-success">+ Agregar</button>
            </div>
          </div>
        </form>
      </div>

      {categories.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🏷️</span>
          <p>No hay categorías creadas aún.</p>
        </div>
      ) : (
        <div>
          <h3 style={{ fontSize: ".85rem", color: "var(--c-text-3)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: "12px" }}>
            {categories.length} categoría{categories.length !== 1 ? "s" : ""}
          </h3>
          {categories.map((category) => (
            <div key={category.id} className="category-item" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {editingId === category.id ? (
                <>
                  <input
                    className="form-input"
                    style={{ flex: 1 }}
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveEdit(category.id);
                      if (e.key === "Escape") cancelEdit();
                    }}
                    autoFocus
                  />
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => handleSaveEdit(category.id)}
                    disabled={saving === category.id}
                  >
                    {saving === category.id ? "⏳" : "✓ Guardar"}
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={cancelEdit}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <span style={{ flex: 1 }}>🏷️ {category.name}</span>
                  <button className="btn btn-secondary btn-sm" onClick={() => startEdit(category)}>
                    ✏️ Editar
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(category)}>
                    🗑️ Eliminar
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminCategories;
