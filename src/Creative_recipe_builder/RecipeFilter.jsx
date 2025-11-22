import React from "react";

export default function RecipeFilter({ filterName, setFilterName, filterCategory, setFilterCategory }) {
  return (
    <div style={{ marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
      {/* search by name */}
      <input
        type="text"
        placeholder="Rechercher..."
        value={filterName}
        onChange={(e) => setFilterName(e.target.value)}
        style={{
          marginTop:"23px",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          flex: 1
        }}
      />

      {/* filter by category */}
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        style={{
          marginTop:"23px",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      >
        <option value="">Toutes les categories</option>
        <option value="Entree">Entree</option>
        <option value="Plat">Plat</option>
        <option value="Dessert">Dessert</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}
