import React from "react";
import RecipeItem from "./RecipeItem";

export default function RecipeList({ recipes, onEdit, onDelete, onDuplicate }) {
  return (
    <div>
      {recipes.length === 0 && <p>Aucune recette trouvée.</p>}

      {recipes.map((recipe) => (
        <RecipeItem
          key={recipe.id}
          recipe={recipe}
          onEdit={onEdit}
          onDelete={onDelete}
          onDuplicate={onDuplicate}
        />
      ))}
    </div>
  );
}
