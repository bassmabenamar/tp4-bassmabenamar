import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    pages.push(p);
  }

  return (
    <div style={styles.row}>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          style={p === currentPage ? styles.btnActive : styles.btn}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

const styles = {
  row: { marginTop: "16px", display: "flex", gap: "6px" },

  btn: {
    padding: "4px 10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  },

  btnActive: {
    padding: "4px 10px",
    borderRadius: "4px",
    border: "1px solid #007bff",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  },
};
