import { useState, useEffect, useContext } from "react";
import { getProducts } from "../api/products";
import { addToCart } from "../api/cart";
import { AuthContext } from "../context/AuthContext";

function Home() {
  const { user } = useContext(AuthContext);
  const [products, setProducts]   = useState([]);
  const [countdown, setCountdown] = useState({ hours: "00", mins: "00", secs: "00" });

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data);
      } catch (error) {
        console.error("Error loading products:", error);
      }
    };
    loadProducts();

    const target = Date.now() + 8 * 60 * 60 * 1000;
    const timer = setInterval(() => {
      const diff  = Math.max(0, Math.floor((target - Date.now()) / 1000));
      const hours = String(Math.floor(diff / 3600)).padStart(2, "0");
      const mins  = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
      const secs  = String(diff % 60).padStart(2, "0");
      setCountdown({ hours, mins, secs });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const calculateDiscountedPrice = (price, discount) =>
    (price * (100 - discount)) / 100;

  const handleAddToCart = async (product) => {
    try {
      await addToCart({ user_id: user?.id, product_id: product.id, quantity: 1 });
      alert(`${product.name} agregado al carrito`);
    } catch (error) {
      alert("No se pudo agregar al carrito");
    }
  };

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="page page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <span className="hero-badge">✨ Nuevos lanzamientos 2026</span>
          <h1>
            Tech que <strong>transforma</strong>
            <br />
            <strong className="hero-highlight">tu mundo</strong>
          </h1>
          <p>
            Descubre los productos más avanzados con envío gratis y garantía
            extendida en toda Colombia.
          </p>
          <div className="hero-actions">
            <a href="/shop" className="btn btn-primary btn-lg">Ver productos</a>
            <a href="/shop" className="btn btn-secondary btn-lg">Ver ofertas →</a>
          </div>
          <div className="hero-stats">
            <div><h3>+12K</h3><p>Clientes felices</p></div>
            <div><h3>500+</h3><p>Productos</p></div>
            <div><h3>4.9★</h3><p>Valoración</p></div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-product-card">
            <span className="label">cancelacion de ruido</span>
            <div className="hero-icon">🎧</div>
            <h3>Headphones Pro X</h3>
            <p className="hero-price">$349,000</p>
            <span className="badge">✓ Envío gratis</span>
          </div>
        </div>
      </section>

      {/* Flash Offer */}
      <section className="flash-offer">
        <div className="flash-content">
          <span className="flash-label">⚡ OFERTA FLASH</span>
          <h2>Hasta 40% OFF en Smart TVs</h2>
          <p>Solo por tiempo limitado — Termina pronto</p>
          <div className="countdown">
            <div><strong>{countdown.hours}</strong><span>horas</span></div>
            <div><strong>{countdown.mins}</strong><span>min</span></div>
            <div><strong>{countdown.secs}</strong><span>seg</span></div>
          </div>
          <a href="/shop" className="btn btn-outline">Aprovechar oferta →</a>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="featured-section">
        <div className="section-head">
          <h2>Productos destacados</h2>
          <a href="/shop" className="text-link">Ver todos →</a>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => {
            const onSale     = product.is_on_sale;
            const finalPrice = onSale
              ? calculateDiscountedPrice(product.price, product.discount_percentage)
              : product.price;

            return (
              <article key={product.id} className="product-card">
                {onSale && (
                  <span className="product-tag">-{product.discount_percentage}%</span>
                )}
                <div className="product-img">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name}
                      onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  ) : null}
                  <div className="product-img-placeholder"
                    style={{ display: product.image_url ? "none" : "flex" }}>
                    📦
                  </div>
                </div>
                <p className="product-brand">Categoría {product.category_id}</p>
                <h3>{product.name}</h3>
                {product.description && (
                  <p className="product-description">{product.description}</p>
                )}
                <div className="price-row">
                  <strong>${finalPrice.toFixed(0)}</strong>
                  {onSale && <span className="old-price">${product.price}</span>}
                </div>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: "8px" }}
                  onClick={() => handleAddToCart(product)}
                >
                  + Agregar
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;
