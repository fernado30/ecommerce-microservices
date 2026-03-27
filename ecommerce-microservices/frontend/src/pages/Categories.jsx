import { useState, useEffect } from "react";
import { getCategories } from "../api/categories";

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getCategories();
        setCategories(response.data);
      } catch (error) {
        console.error("Failed to load categories", error);
      }
    };
    load();
  }, []);

  return (
    <div>
      <h1>Categories</h1>
      <ul>
        {categories.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Categories;
