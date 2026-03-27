import { useEffect, useState, useContext } from "react";
import { getCategories } from "../api/categories";
import { getProducts } from "../api/products";
import { addToCart } from "../api/cart";
import { AuthContext } from "../context/AuthContext";

function Shop() {
  const { user } = useContext(AuthContext);
  const [categories, setCategories]             = useState([]);
  const [products, setProducts]                 = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const categoriesRes = await getCategories();
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
      try {
        const productsRes = await getProducts();
        setProducts(productsRes.data);
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };
    load();
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category_id === selectedCategory)
    : products;

  const handleAdd = async (product) => {
    try {
      await addToCart({ user_id: user?.id, product_id: product.id, quantity: 1 });
      alert(`${product.name} agregado al carrito`);
    } catch (err) {
      alert("No se pudo agregar el producto al carrito");
    }
  };

  return (
    <div className="page page-shop">
      <aside className="shop-sidebar">
        <h2>Categorías</h2>
        <button
          className={`category-button${!selectedCategory ? " active" : ""}`}
          onClick={() => setSelectedCategory(null)}
        >
          🏷️ Todas
        </button>
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category.id}>
              <button
                className={`category-button${selectedCategory === category.id ? " active" : ""}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="shop-products">
        <div className="products-top">
          <h2>Productos</h2>
          <span className="product-count">{filteredProducts.length} items</span>
        </div>
        <p>
          {selectedCategory
            ? `Filtrando: ${categories.find((c) => c.id === selectedCategory)?.name || ""}`
            : "Explora todos los productos"}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <p>No hay productos en esta categoría.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-img">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name}
                      onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  ) : null}
                  <div className="product-img-placeholder"
                    style={{ display: product.image_url ? "none" : "flex" }}>
                    🛍️
                  </div>
                </div>
                <p className="product-brand">Categoría {product.category_id}</p>
                <h3>{product.name}</h3>
                {product.description && (
                  <p className="product-description">{product.description}</p>
                )}
                <div className="price-row">
                  <strong>${Number(product.price).toFixed(2)}</strong>
                </div>
                <button className="btn btn-primary" style={{ marginTop: "8px" }}
                  onClick={() => handleAdd(product)}>
                  + Agregar al carrito
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Shop;
