import React from "react";

export default function RecipeItem({ recipe, onEdit, onDelete, onDuplicate }) {
  const card = {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    background: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    maxWidth: "400px",
  };

  const header = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  };

  const category = {
    backgroundColor: "#f0f0f0",
    color: "#3498db",
    padding: "2px 8px",
    borderRadius: "6px",
    fontWeight: "bold",
    fontSize: "12px",
  };

  const description = {
    color: "#666",
    marginBottom: "8px",
    textAlign: "left",
  };

  const ingredientsContainer = {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginBottom: "8px",
  };

  const ingredientBox = {
    backgroundColor: "#f0f0f0",
    border: "1px solid #4b4848ff",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
  };

  const difficulty = {
    marginBottom: "8px",
    textAlign: "left",
  };

  const createdAt = {
    fontSize: "12px",
    color: "#999",
    marginBottom: "10px",
    textAlign: "left",
  };

  const btnContainer = {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
  };

  const btn = {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "12px",
  };

  const renderDifficulty = (level) => "🔥".repeat(level);

  return (
    <div style={card}>
      {recipe.image && (
              <img
                src={recipe.image}
                alt={recipe.name}
                style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: "12px", marginBottom: "10px" }}
              />
            )}
      {/* name and category */}
      <div style={header}>
        <h3 style={{ margin: 0 }}>{recipe.name}</h3>
        <span style={category}>{recipe.category}</span>
      </div>

      {/* description */}
      <p style={description}>{recipe.description}</p>

      {/* ingredients */}
      <div style={ingredientsContainer}>
        {recipe.ingredients.map((i, idx) => (
          <div key={idx} style={ingredientBox}>
            {i}
          </div>
        ))}
      </div>

      {/* difficulty */}
      <div style={difficulty}>
        <strong>Difficulté: </strong>{renderDifficulty(recipe.difficulty)}
      </div>

      {/* created date */}
      <div style={createdAt}>
        <strong>Créé:</strong> {recipe.createdAt}
      </div>

      {/* buttons */}
      <div style={btnContainer}>
        <button
          onClick={() => onEdit(recipe)}
          style={{ ...btn, background: "#f1f1f1", color: "#333" }}
        >
          ✏️ Modifier
        </button>
        <button
          onClick={() => onDuplicate(recipe)}
          style={{ ...btn, background: "#5834fc", color: "#fff" }}
        >
          📄 Dupliquer
        </button>
        <button
          onClick={() => onDelete(recipe.id)}
          style={{ ...btn, background: "#e74c3c", color: "#fff" }}
        >
          🗑️ Supprimer
        </button>
      </div>
    </div>
  );
}