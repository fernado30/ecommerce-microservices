import { useState, useEffect } from "react";
import { getProducts, createProduct } from "../api/products";
import { getCategories } from "../api/categories";
import { deleteProduct, updateProductSale, setProductImageUrl, setProductDescription, setProductName, setProductCategory } from "../api/admin";

function AdminProducts() {
  const [products, setProducts]       = useState([]);
  const [categories, setCategories]   = useState([]);
  const [formData, setFormData]       = useState({ name: "", price: "", category_id: "", description: "" });
  const [urlDraft, setUrlDraft]       = useState({});
  const [descDraft, setDescDraft]     = useState({});
  const [nameDraft, setNameDraft]     = useState({});
  const [catDraft, setCatDraft]       = useState({});
  const [saving, setSaving]           = useState(null);
  const [savingDesc, setSavingDesc]   = useState(null);
  const [savingName, setSavingName]   = useState(null);
  const [savingCat, setSavingCat]     = useState(null);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
      const urlDrafts  = {};
      const descDrafts = {};
      const nameDrafts = {};
      const catDrafts  = {};
      res.data.forEach((p) => {
        urlDrafts[p.id]  = p.image_url || "";
        descDrafts[p.id] = p.description || "";
        nameDrafts[p.id] = p.name || "";
        catDrafts[p.id]  = p.category_id || "";
      });
      setUrlDraft(urlDrafts);
      setDescDraft(descDrafts);
      setNameDraft(nameDrafts);
      setCatDraft(catDrafts);
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error("Error loading categories:", err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category_id) {
      alert("Por favor completa todos los campos");
      return;
    }
    try {
      await createProduct({
        name: formData.name,
        price: parseFloat(formData.price),
        category_id: parseInt(formData.category_id),
        description: formData.description || null,
      });
      setFormData({ name: "", price: "", category_id: "", description: "" });
      loadProducts();
    } catch (err) {
      alert("No se pudo agregar el producto");
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("¿Eliminar este producto?")) {
      try {
        await deleteProduct(productId);
        loadProducts();
      } catch (err) {
        alert("No se pudo eliminar el producto");
      }
    }
  };

  const handleToggleSale = async (product) => {
    const newOnSale = !product.is_on_sale;
    try {
      await updateProductSale(product.id, {
        is_on_sale: newOnSale,
        discount_percentage: newOnSale ? 15 : 0,
      });
      loadProducts();
    } catch (err) {
      alert("No se pudo actualizar el estado de oferta");
    }
  };

  const handleChangeDiscount = async (product) => {
    const val = prompt("Ingresa el porcentaje de descuento (0-100):", product.discount_percentage);
    if (val !== null && val !== "") {
      const discount = parseInt(val);
      if (discount >= 0 && discount <= 100) {
        try {
          await updateProductSale(product.id, { is_on_sale: true, discount_percentage: discount });
          loadProducts();
        } catch (err) {
          alert("No se pudo actualizar el descuento");
        }
      }
    }
  };

  const handleSaveImageUrl = async (productId) => {
    setSaving(productId);
    try {
      await setProductImageUrl(productId, urlDraft[productId] || "");
      loadProducts();
    } catch (err) {
      alert("No se pudo guardar la URL de imagen");
    } finally {
      setSaving(null);
    }
  };

  const handleSaveCategory = async (productId, categoryId) => {
    setSavingCat(productId);
    try {
      await setProductCategory(productId, categoryId);
      loadProducts();
    } catch (err) {
      alert("No se pudo guardar la categoría");
    } finally {
      setSavingCat(null);
    }
  };

  const handleSaveName = async (productId) => {
    const name = (nameDraft[productId] || "").trim();
    if (!name) { alert("El nombre no puede estar vacío"); return; }
    setSavingName(productId);
    try {
      await setProductName(productId, name);
      loadProducts();
    } catch (err) {
      alert("No se pudo guardar el nombre");
    } finally {
      setSavingName(null);
    }
  };

  const handleSaveDescription = async (productId) => {
    setSavingDesc(productId);
    try {
      await setProductDescription(productId, descDraft[productId] || "");
      loadProducts();
    } catch (err) {
      alert("No se pudo guardar la descripción");
    } finally {
      setSavingDesc(null);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Gestionar Productos</h2>

      {/* Formulario agregar */}
      <div className="admin-form-card">
        <h3>Agregar nuevo producto</h3>
        <form onSubmit={handleAddProduct}>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Nombre</label>
              <input className="form-input" type="text" name="name"
                value={formData.name} onChange={handleChange} placeholder="Nombre del producto" />
            </div>
            <div className="form-field">
              <label className="form-label">Precio</label>
              <input className="form-input" type="number" name="price"
                value={formData.price} onChange={handleChange} placeholder="0.00" step="0.01" min="0" />
            </div>
            <div className="form-field">
              <label className="form-label">Categoría</label>
              <select className="form-select" name="category_id"
                value={formData.category_id} onChange={handleChange}>
                <option value="">Seleccionar</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row" style={{ marginTop: "12px" }}>
            <div className="form-field" style={{ flex: 3 }}>
              <label className="form-label">Descripción</label>
              <textarea className="form-input" name="description"
                value={formData.description} onChange={handleChange}
                placeholder="Descripción del producto (opcional)"
                rows={2} style={{ resize: "vertical" }} />
            </div>
            <div className="form-field" style={{ maxWidth: "130px" }}>
              <label className="form-label">&nbsp;</label>
              <button type="submit" className="btn btn-success">+ Agregar</button>
            </div>
          </div>
        </form>
      </div>

      {/* Tabla */}
      {products.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📦</span>
          <p>No hay productos disponibles.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: "80px" }}>Vista</th>
                <th>#</th>
                <th style={{ minWidth: "200px" }}>Nombre</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th style={{ minWidth: "280px" }}>URL de imagen</th>
                <th style={{ minWidth: "280px" }}>Descripción</th>
                <th>Oferta</th>
                <th>Descuento</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  {/* Preview de imagen */}
                  <td>
                    <div className="admin-product-thumb-wrap">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="admin-product-thumb"
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      ) : (
                        <div className="admin-product-thumb-placeholder">📦</div>
                      )}
                    </div>
                  </td>

                  <td>{product.id}</td>
                  <td>
                    <div className="image-url-field">
                      <input
                        className="form-input"
                        type="text"
                        value={nameDraft[product.id] ?? product.name}
                        onChange={(e) =>
                          setNameDraft((prev) => ({ ...prev, [product.id]: e.target.value }))
                        }
                        onKeyDown={(e) => { if (e.key === "Enter") handleSaveName(product.id); }}
                      />
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleSaveName(product.id)}
                        disabled={savingName === product.id}
                      >
                        {savingName === product.id ? "⏳" : "✓"}
                      </button>
                    </div>
                  </td>
                  <td>${Number(product.price).toFixed(2)}</td>
                  <td>
                    <select
                      className="form-select"
                      style={{ fontSize: ".82rem", padding: "6px 10px" }}
                      value={catDraft[product.id] ?? product.category_id}
                      disabled={savingCat === product.id}
                      onChange={(e) => {
                        const newCat = parseInt(e.target.value);
                        setCatDraft((prev) => ({ ...prev, [product.id]: newCat }));
                        handleSaveCategory(product.id, newCat);
                      }}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                    {savingCat === product.id && (
                      <span style={{ fontSize: ".72rem", color: "var(--c-text-3)" }}> ⏳</span>
                    )}
                  </td>

                  {/* Campo URL de imagen */}
                  <td>
                    <div className="image-url-field">
                      <input
                        className="form-input"
                        type="text"
                        placeholder="https://ejemplo.com/imagen.jpg"
                        value={urlDraft[product.id] ?? ""}
                        onChange={(e) =>
                          setUrlDraft((prev) => ({ ...prev, [product.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveImageUrl(product.id);
                        }}
                      />
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleSaveImageUrl(product.id)}
                        disabled={saving === product.id}
                      >
                        {saving === product.id ? "⏳" : "✓"}
                      </button>
                    </div>
                  </td>

                  {/* Campo descripción */}
                  <td>
                    <div className="desc-field">
                      <textarea
                        className="form-input"
                        placeholder="Descripción del producto..."
                        value={descDraft[product.id] ?? ""}
                        rows={2}
                        style={{ resize: "vertical", fontSize: ".8rem" }}
                        onChange={(e) =>
                          setDescDraft((prev) => ({ ...prev, [product.id]: e.target.value }))
                        }
                      />
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleSaveDescription(product.id)}
                        disabled={savingDesc === product.id}
                        style={{ marginTop: "4px", width: "100%" }}
                      >
                        {savingDesc === product.id ? "⏳" : "✓ Guardar"}
                      </button>
                    </div>
                  </td>

                  <td>
                    <button
                      className={`btn btn-sm ${product.is_on_sale ? "btn-primary" : "btn-secondary"}`}
                      onClick={() => handleToggleSale(product)}
                    >
                      {product.is_on_sale ? "✓ Activa" : "Activar"}
                    </button>
                  </td>
                  <td>
                    {product.is_on_sale ? (
                      <button className="btn btn-sm btn-secondary" onClick={() => handleChangeDiscount(product)}>
                        {product.discount_percentage}% ✏️
                      </button>
                    ) : (
                      <span className="badge-sale-off">—</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDeleteProduct(product.id)}>
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
