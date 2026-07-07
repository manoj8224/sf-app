import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

const normalizeCollectionName = (value = "") => String(value || "").trim().toLowerCase();

const COLLECTION_CONFIGS = {
  honey: {
    title: "Honey Collection",
    subtitle: "Raw, unfiltered honey sourced from pristine forests and local beekeepers.",
    badge: "Honey",
    accent: "from-amber-400/20 to-yellow-500/10",
    accentColor: "#C8860A",
    emoji: "🍯",
    // API categories that map to honey
    aliases: ["honey", "honeys", "Honey"],
  },
  ghee: {
    title: "Ghee Collection",
    subtitle: "Slow-churned A2 bilona ghee — rich, aromatic, and crafted for everyday nourishment.",
    badge: "Ghee",
    accent: "from-amber-500/15 to-orange-500/10",
    accentColor: "#B5580A",
    emoji: "🥛",
    // API categories that map to ghee
    aliases: ["ghee", "ghees", "busicuits", "biscuits", "biscuit"],
  },
  chikki: {
    title: "Chikki Collection",
    subtitle: "Traditional crunch and wholesome ingredients — no preservatives, just honest goodness.",
    badge: "Chikki",
    accent: "from-emerald-500/15 to-lime-500/10",
    accentColor: "#5A7A2A",
    emoji: "🌾",
    aliases: ["chikki", "chikkis"],
  },
};

const getCollectionConfig = (collectionName) => {
  const normalized = normalizeCollectionName(collectionName);
  return COLLECTION_CONFIGS[normalized] || COLLECTION_CONFIGS.honey;
};

const getProductCategoryLabel = (product, fallback) => {
  const rawCategory =
    typeof product?.category === "string"
      ? product.category
      : product?.category?.name;
  const normalized = normalizeCollectionName(rawCategory);

  if (normalized === "carbs") return "Honey";
  if (normalized === "busicuits" || normalized === "biscuits" || normalized === "biscuit") return "Ghee";

  return rawCategory || fallback;
};

const CollectionPage = ({
  collectionName,
  products = [],
  onViewProduct,
  onAddToCart,
  onContinueShopping,
}) => {
  const config = getCollectionConfig(collectionName);

  const filteredProducts = (Array.isArray(products) ? products : []).filter((product) => {
    const rawCat = product?.category || product?.categoryName || "";
    const categoryValue = (typeof rawCat === "string" ? rawCat : (rawCat?.name || "")).trim().toLowerCase();
    const productName = String(product?.name || "").trim().toLowerCase();
    // Match if the product's category is listed in this collection's aliases
    return (
      config.aliases.includes(categoryValue) ||
      productName.includes(normalizeCollectionName(collectionName))
    );
  });

  return (
    <div className="min-h-screen bg-[#fffaf6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header banner */}
        <div
          className={`rounded-[2rem] border border-white/70 bg-gradient-to-br ${config.accent} p-6 shadow-[0_20px_80px_rgba(124,50,37,0.12)] backdrop-blur-xl sm:p-8`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-4xl">{config.emoji}</span>
              <div>
                <h1 className="text-3xl font-semibold text-[#2f241f] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {config.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-[#6b5b4f] sm:text-base">{config.subtitle}</p>
              </div>
            </div>
            <button
              onClick={onContinueShopping}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: config.accentColor }}
            >
              ← Back to collections
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-[1.5rem] border border-dashed border-[#d8b79b] bg-white/70 p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-[#7C3225]">No products available in this collection yet.</h2>
            <p className="mt-2 text-sm text-[#6b5b4f]">Please check back soon for fresh arrivals.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex h-full min-h-[560px] flex-col overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/80 shadow-[0_16px_50px_rgba(124,50,37,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(124,50,37,0.16)]"
              >
                <img
                  src={product.img || product.image || "/wild_honey.png"}
                  alt={product.name}
                  className="h-64 w-full object-contain object-center p-4"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full bg-[#f8efe8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3225]">
                      {getProductCategoryLabel(product, config.badge)}
                    </span>
                    <span className="text-sm font-medium text-[#7C3225]">₹{product.price || 0}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#2f241f]">{product.name}</h3>
                  <p className="collection-card-desc mt-3 text-sm leading-6 text-[#6b5b4f]">{product.desc || "Naturally sourced and lovingly prepared for your home."}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <button
                      type="button"
                      className={`pd-add-to-cart ${(product.isActive === false || product.availabilityStatus === "OUT_OF_STOCK") ? "out-of-stock" : ""}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        if (product.isActive === false || product.availabilityStatus === "OUT_OF_STOCK") return;
                        if (onAddToCart) {
                          onAddToCart(product, product.selectedVariant || product.variants?.[0], 1);
                        }
                      }}
                      disabled={product.isActive === false || product.availabilityStatus === "OUT_OF_STOCK"}
                      style={(product.isActive === false || product.availabilityStatus === "OUT_OF_STOCK") ? { backgroundColor: "#888", cursor: "not-allowed" } : {}}
                    >
                      {product.isActive === false
                        ? "NOT AVAILABLE"
                        : product.availabilityStatus === "OUT_OF_STOCK"
                          ? "OUT OF STOCK"
                          : "ADD TO CART"} <ChevronRight size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onViewProduct(product)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C3225] transition-colors duration-200 group-hover:text-[#5c2418]"
                    >
                      View details
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
