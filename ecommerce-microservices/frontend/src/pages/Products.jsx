import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { addToCart } from "../api/cart";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      }
    };
    load();
  }, []);

  const handleAdd = async (product) => {
    try {
      await addToCart({ user_id: 1, product_id: product.id, quantity: 1 });
      alert(`${product.name} added to cart`);
    } catch (error) {
      console.error("Add to cart failed", error);
      alert("Add to cart failed");
    }
  };

  return (
    <div>
      <h1>Products</h1>
      {products.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price}
              <button
                onClick={() => handleAdd(product)}
                style={{ marginLeft: "10px" }}
              >
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Products;
