import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductGallery from "./pages/ProductGallery";
import ProductDetails from "./pages/ProductDetails";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductGallery />} />
      <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  );
};

export default App;
