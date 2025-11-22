import { useState, useEffect } from "react";

export default function RecipeForm({ onSubmit, onCancel, recipeToEdit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Entree");
  const [ingredients, setIngredients] = useState([""]);
  const [difficulty, setDifficulty] = useState(1);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [createdAt, setCreatedAt] = useState("");

  const card = {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
    marginBottom: "20px",
  };

  const input = {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  };

  const btn = {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    marginRight: "10px",
    color: "white",
  };

  useEffect(() => {
    if (recipeToEdit) {
      setName(recipeToEdit.name || "");
      setCategory(recipeToEdit.category || "Entree");
      setIngredients(recipeToEdit.ingredients.length ? recipeToEdit.ingredients : [""]);
      setDifficulty(recipeToEdit.difficulty || 1);
      setDescription(recipeToEdit.description || "");
      setImage(recipeToEdit.image || null);
      setCreatedAt(recipeToEdit.createdAt || new Date().toLocaleString());
    } else {
      setCreatedAt(new Date().toLocaleString());
    }
  }, [recipeToEdit]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const addIngredient = () => setIngredients([...ingredients, ""]);
  const removeIngredient = (index) => {
    if (ingredients.length === 1) return; 
    setIngredients(ingredients.filter((_, i) => i !== index));
  };
  const changeIngredient = (value, index) => {
    setIngredients(ingredients.map((ing, i) => (i === index ? value : ing)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      id: recipeToEdit?.id || Date.now(),
      name,
      category,
      ingredients: ingredients.filter((i) => i.trim() !== ""),
      difficulty,
      description,
      image,
      createdAt: recipeToEdit?.createdAt || new Date().toLocaleString(), // add created date
    });

    if (!recipeToEdit) {
      setName("");
      setCategory("Entree");
      setIngredients([""]);
      setDifficulty(1);
      setDescription("");
      setImage(null);
      setCreatedAt(new Date().toLocaleString());
    }
  };

  return (
    <form style={card} onSubmit={handleSubmit}>
      <h2>{recipeToEdit ? "Modifier la recette" : "Ajouter une recette"}</h2>

      {/* nom */}
      <input
        style={input}
        placeholder="Nom de la recette"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      {/* categorie */}
      <select
        style={input}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Entree</option>
        <option>Plat</option>
        <option>Dessert</option>
        <option>Boisson</option>
      </select>

      {/* ingredients */}
      <label><strong>Ingrédients :</strong></label>
      {ingredients.map((ing, i) => (
        <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "5px" }}>
          <input
            style={{ ...input, flex: 1 }}
            value={ing}
            placeholder={`Ingrédient ${i + 1}`}
            onChange={(e) => changeIngredient(e.target.value, i)}
          />
          {ingredients.length > 1 && (
            <button
              type="button"
              style={{ ...btn, background: "#e74c3c" }}
              onClick={() => removeIngredient(i)}
            >
              X
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        style={{ ...btn, background: "#2ecc71", marginBottom: "10px" }}
        onClick={addIngredient}
      >
        ➕ Ajouter un ingrédient
      </button>

      {/* difficulte */}
      <label><strong>Difficulté: {difficulty}/5</strong></label>
      <input
        type="range"
        min="1"
        max="5"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      {/* description */}
      <textarea
        style={{ ...input, height: "80px" }}
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* image */}
      <label><strong>Image :</strong></label>
      <input type="file" accept="image/*" onChange={handleImage} />
      {image && (
        <img
          src={image}
          alt="preview"
          style={{ width: "100%", marginTop: "10px", borderRadius: "10px" }}
        />
      )}

      {/* created date */}
      <p><strong>Créé:</strong> {createdAt}</p>

      {/* boutons */}
      <div style={{ marginTop: "15px" }}>
        <button type="submit" style={{ ...btn, background: "#3498db" }}>
          {recipeToEdit ? "Modifier" : "Ajouter"}
        </button>
        {onCancel && (
          <button
            type="button"
            style={{ ...btn, background: "gray" }}
            onClick={onCancel}
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
