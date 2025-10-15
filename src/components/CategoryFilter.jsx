import React from "react";

const CategoryFilter = ({ categories, onFilter }) => {
  return (
    <div className="filter">
      <select onChange={(e) => onFilter(e.target.value)}>
        <option value="all">Todas las categorías</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
