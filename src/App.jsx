import React, { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import CategoryFilter from "./components/CategoryFilter";
import "./styles.css";


const App = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);

  const fetchProducts = async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    setProducts(data);
    setFiltered(data);
  };

  const fetchCategories = async () => {
    const res = await fetch("https://fakestoreapi.com/products/categories");
    const data = await res.json();
    setCategories(data);
  };

  const handleFilter = (category) => {
    if (category === "all") setFiltered(products);
    else setFiltered(products.filter((p) => p.category === category));
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  return (
    <div className="app">
      <h1>🛍️ Fake Store</h1>
      <CategoryFilter categories={categories} onFilter={handleFilter} />
      <button onClick={fetchProducts}>Recargar Productos 🔄</button>
      <ProductList products={filtered} />
    </div>
  );
};

export default App;
