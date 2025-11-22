import React from "react";

function Aide() {
  return (
    <aside style={styles.card}>
      <h3 style={styles.title}>Aide rapide</h3>
      <div style={styles.textContainer}>
        <p style={styles.text}>
          • Cliquez sur « <strong>Créer une nouvelle recette</strong> » pour ouvrir le formulaire.
        </p>
        <p style={styles.text}>• Pagination affichée en bas de la liste.</p>
      </div>
    </aside>
  );
}

const styles = {
  card: {
    width: "260px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    backgroundColor: "#fff",
    height: "fit-content",
    marginLeft: "auto", 
    boxShadow: "0px 4px 10px rgba(0,0,0,0.08)",
  },
  title: {
    fontSize: "20px",
    marginBottom: "12px",
    textAlign: "left",
  },
  textContainer: { textAlign: "left" },
  text: { fontSize: "16px", marginBottom: "6px" },
};

export default Aide;
