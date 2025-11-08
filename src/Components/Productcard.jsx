import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        border: "1px solid #db2020",
        padding: "10px",
        borderRadius: "10px",
        textAlign: "center",
        width: "180px",
        background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <Link
        to={`/product/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img
          src={product.image}
          alt={product.name}
          width="150"
          height="150"
          style={{ borderRadius: "8px" }}
        />
        <h4 style={{ marginTop: "10px" }}>{product.name}</h4>
      </Link>
    </div>
  );
};

export default ProductCard;
