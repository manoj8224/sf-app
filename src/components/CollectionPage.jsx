import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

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

const getProductVariantLabel = (product) => {
  const variant = product?.selectedVariant || product?.variants?.[0];
  return variant?.variantName || variant?.name || variant?.label || product?.variantName || "";
};

const getVariantId = (variant) => String(variant?.id || variant?.variantId || variant?.variant_id || variant?.label || "");

const getVariantLabel = (variant) => variant?.variantName || variant?.name || variant?.label || "Standard";

const getVariantSizeValue = (variant) => {
  const label = getVariantLabel(variant).toLowerCase();
  const match = label.match(/(\d+(?:\.\d+)?)\s*(kg|g|ltr|liter|litre|l|ml)\b/);

  if (!match) return Number.POSITIVE_INFINITY;

  const value = Number(match[1]);
  const unit = match[2];

  if (unit === "kg") return value * 1000;
  if (unit === "ltr" || unit === "liter" || unit === "litre" || unit === "l") return value * 1000;
  return value;
};

const sortVariantsBySize = (variants) =>
  [...variants].sort((a, b) => {
    const sizeDiff = getVariantSizeValue(a) - getVariantSizeValue(b);
    if (sizeDiff !== 0) return sizeDiff;
    return (a?.price || 0) - (b?.price || 0);
  });

const getVariantImage = (variant) =>
  variant?.images?.[0]?.imageUrl ||
  variant?.images?.[0]?.url ||
  variant?.imageUrl ||
  variant?.image ||
  "";

const CollectionPage = ({
  collectionName,
  products = [],
  onViewProduct,
  onAddToCart,
  onContinueShopping,
}) => {
  const config = getCollectionConfig(collectionName);
  const [selectedVariantIds, setSelectedVariantIds] = useState({});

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
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {filteredProducts.map((product) => {
              const variants = sortVariantsBySize(Array.isArray(product.variants) ? product.variants : []);
              const selectedVariant =
                variants.find((variant) => getVariantId(variant) === selectedVariantIds[product.id]) ||
                product.selectedVariant ||
                variants[0] ||
                null;
              const selectedVariantId = getVariantId(selectedVariant);
              const displayImage = product.img || product.image || getVariantImage(selectedVariant || variants[0]) || "/wild_honey.png";
              const displayPrice = selectedVariant?.price || product.price || 0;
              const strikedPrice = selectedVariant?.mrp || product.mrp || displayPrice * 1.2;
              const isUnavailable =
                product.isActive === false ||
                product.availabilityStatus === "OUT_OF_STOCK" ||
                selectedVariant?.availabilityStatus === "OUT_OF_STOCK";
              const productWithVariant = { ...product, selectedVariant };

              return (
                <article
                  key={product.id}
                  tabIndex={0}
                  role="link"
                  onClick={() => onViewProduct && onViewProduct(productWithVariant)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onViewProduct && onViewProduct(productWithVariant);
                    }
                  }}
                  className="group flex h-full min-h-[420px] cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/80 shadow-[0_12px_34px_rgba(124,50,37,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(124,50,37,0.15)] focus:outline-none focus:ring-2 focus:ring-[#7C3225] focus:ring-offset-2"
                >
                  <img
                    src={displayImage}
                    alt={product.name}
                    className="h-44 w-full object-contain object-center p-3"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#f8efe8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7C3225]">
                        {getProductCategoryLabel(product, config.badge)}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-[#2f241f]">{product.name}</h3>

                    <div className="mt-auto pt-4">
                      {variants.length > 0 ? (
                        <div className="mb-3 grid grid-cols-2 gap-2">
                          {variants.map((variant) => {
                            const variantId = getVariantId(variant);
                            const isSelected = variantId === selectedVariantId;

                            return (
                              <button
                                key={variantId || getVariantLabel(variant)}
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setSelectedVariantIds((prev) => ({
                                    ...prev,
                                    [product.id]: variantId,
                                  }));
                                }}
                                className={`min-h-9 rounded-md border px-2 py-1.5 text-center text-xs font-semibold leading-tight transition-colors ${isSelected
                                  ? "border-[#7C3225] bg-[rgba(124,50,37,0.1)] text-[#7C3225]"
                                  : "border-[#EBEBEB] bg-white text-black hover:border-[#7C3225] hover:text-[#7C3225]"
                                  }`}
                              >
                                {getVariantLabel(variant)}
                              </button>
                            );
                          })}
                        </div>
                      ) : getProductVariantLabel(product) ? (
                        <p className="mb-3 text-xs font-medium leading-5 text-[#6b5b4f]">
                          {getProductVariantLabel(product)}
                        </p>
                      ) : null}

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-col items-start leading-none">
                          <span className="text-xl font-bold text-[#7C3225]">&#8377;{Math.round(displayPrice)}</span>
                          <span className="mt-1 text-sm font-semibold text-[#9a8a7e] line-through">
                            &#8377;{Math.round(strikedPrice)}
                          </span>
                        </div>
                        <button
                          type="button"
                          className={`pd-add-to-cart min-w-20 justify-center px-4 py-2 text-xs ${isUnavailable ? "out-of-stock" : ""}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            if (isUnavailable) return;
                            if (onAddToCart) {
                              onAddToCart(productWithVariant, selectedVariant, 1);
                            }
                          }}
                          disabled={isUnavailable}
                          style={isUnavailable ? { backgroundColor: "#888", cursor: "not-allowed" } : {}}
                        >
                          {product.isActive === false
                            ? "NOT AVAILABLE"
                            : isUnavailable
                              ? "OUT OF STOCK"
                              : "ADD"} <ChevronRight size={18} />
                        </button>

                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
