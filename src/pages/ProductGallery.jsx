import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Product 1",
    image: "https://via.placeholder.com/150?text=Product+1",
  },
  {
    id: 2,
    name: "Product 2",
    image: "https://via.placeholder.com/150?text=Product+2",
  },
  {
    id: 3,
    name: "Product 3",
    image: "https://via.placeholder.com/150?text=Product+3",
  },
];

const ProductGallery = () => {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2 style={{ marginBottom: "30px", color: "#db2020" }}>
        Product Gallery
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
