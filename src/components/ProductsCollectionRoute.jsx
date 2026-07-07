import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CollectionPage from "./CollectionPage";

// This route component bridges your existing CollectionPage (which expects filtered products)
// with react-router path params like /products/:collectionName.
export default function ProductsCollectionRoute({ products, onViewProduct, onAddToCart }) {
  const { collectionName } = useParams();
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    const normalized = String(collectionName || "").trim().toLowerCase();
    if (!Array.isArray(products)) return [];

    // Mirror CollectionPage's alias approach by using product.category/categoryName and product.name.
    // For correctness, we keep it simple and explicit for your 3 collections.
    if (normalized === "honey") {
      return products.filter((p) => {
        const cat = String(p?.category || p?.categoryName || "").trim().toLowerCase();
        const name = String(p?.name || "").trim().toLowerCase();
        return cat.includes("honey") || name.includes("honey") || cat.includes("carb");
      });
    }

    if (normalized === "ghee") {
      return products.filter((p) => {
        const cat = String(p?.category || p?.categoryName || "").trim().toLowerCase();
        const name = String(p?.name || "").trim().toLowerCase();
        return (
          cat.includes("ghee") ||
          cat.includes("bisc") ||
          name.includes("ghee")
        );
      });
    }

    if (normalized === "chikki") {
      return products.filter((p) => {
        const cat = String(p?.category || p?.categoryName || "").trim().toLowerCase();
        const name = String(p?.name || "").trim().toLowerCase();
        return cat.includes("chikki") || name.includes("chikki");
      });
    }

    return products;
  }, [collectionName, products]);

  return (
    <CollectionPage
      collectionName={collectionName}
      products={filteredProducts}
      onViewProduct={onViewProduct}
      onAddToCart={onAddToCart}
      onContinueShopping={() => navigate("/products")}
    />
  );
}

