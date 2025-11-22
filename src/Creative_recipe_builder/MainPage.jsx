import React, { useState } from "react";
import RecipeList from "./RecipeList";
import RecipeForm from "./RecipeFor";
import RecipeFilter from "./RecipeFilter";
import Pagination from "./Pagination";
import Aide from "./Aide";
import photo1 from "../assets/1.jpg";
import photo2 from "../assets/2.jpg";

const initialRecipes = [
  {
    id: 1,
    name: "Tacos Méditerranéens",
    category: "Plat",
    description: "Tacos légers et parfumés",
    image: photo1,
    createdAt: new Date().toLocaleDateString(),
    ingredients: ["Tortilla", "Poulet", "Légumes"],
  },
  {
    id: 2,
    name: "Smoothie Mangue",
    category: "Boisson",
    description: "Boisson fraîche et fruitée",
    image: photo2,
    createdAt: new Date().toLocaleDateString(),
    ingredients: ["Mangue", "Banane", "Yaourt"],
  },
];

export default function MainPage() {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [recipeToEdit, setRecipeToEdit] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const recipesPerPage = 2;

  const filteredRecipes = recipes.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || r.category === category)
  );

  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  const paginatedRecipes = filteredRecipes.slice(
    (currentPage - 1) * recipesPerPage,
    currentPage * recipesPerPage
  );

  const handleSave = (recipe) => {
    const exists = recipes.find((r) => r.id === recipe.id);
    if (exists) {
      setRecipes(recipes.map((r) => (r.id === recipe.id ? recipe : r)));
    } else {
      setRecipes([...recipes, recipe]);
    }
    setShowForm(false);
  };

  const handleDelete = (id) =>
    setRecipes(recipes.filter((r) => r.id !== id));

  const handleDuplicate = (recipe) =>
    setRecipes([...recipes, { ...recipe, id: Date.now() }]);

  const handleEdit = (recipe) => {
    setRecipeToEdit(recipe);
    setShowForm(true);
  };

  const styles = {
    container: { maxWidth: "1100px", margin: "0 auto", padding: "20px" },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "16px",
    },
    title: { fontSize: "28px", fontWeight: "bold" },
    createButton: {
      backgroundColor: "#3498db",
      color: "white",
      padding: "10px 16px",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      fontSize: "14px",
    },
    listTitle: { marginBottom: "10px", fontSize: "22px", fontWeight: "bold" },
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🍽️ Creative Recipe Builder</h1>

       
       <RecipeFilter
  filterName={search}
  setFilterName={setSearch}
  filterCategory={category}
  setFilterCategory={setCategory}
/>


        <button
          style={styles.createButton}
          onClick={() => {
            setRecipeToEdit(null);
            setShowForm(true);
          }}
        >
          + Créer une nouvelle recette
        </button>
      </header>

     <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
      <RecipeList
        recipes={paginatedRecipes}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onDuplicate={handleDuplicate}
      />

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
      </div>

      <Aide />
      </div>

      {showForm && (
        <RecipeForm
          recipeToEdit={recipeToEdit}
          onSubmit={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
