import React from "react";
import { useParams, Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Tshirt",
    description:
      "SWIFTLY(Swiftly) Women's Cotton Printed Round Neck Full Sleeve Tshirts",
    image: "/src/images/img1.webp",
  },
  {
    id: 2,
    name: "Product 2",
    description: "Details about Product 2",
    image: "https://via.placeholder.com/250x200?text=Product+2",
  },
  {
    id: 3,
    name: "Product 3",
    description: "Details about Product 3",
    image: "https://via.placeholder.com/250x200?text=Product+3",
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p style={{ textAlign: "center" }}>Product not found</p>;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "40px",
        padding: "40px",
        flexWrap: "wrap",
      }}
    >
      {/* Left: Details */}
      <div style={{ maxWidth: "300px", textAlign: "left" }}>
        <h2 style={{ color: "#db2020" }}>{product.name}</h2>
        <p>{product.description}</p>
        <Link to="/" style={{ textDecoration: "none" }}>
          <button
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              border: "none",
              borderRadius: "6px",
              background: "#db2020",
              color: "white",
              cursor: "pointer",
            }}
          >
            order
          </button>
        </Link>
      </div>

      {/* Right: Image */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          style={{
            borderRadius: "8px",
            width: "250px",
            height: "200px",
            objectFit: "cover",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </div>
  );
};

export default ProductDetails;
