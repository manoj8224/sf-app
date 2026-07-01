import React, { useState } from "react";
import { Search, Star, Heart, ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";

// Determine if a product should be treated as completely out of stock
const isProductOutOfStock = (product) => {
  const variants = Array.isArray(product.variants) ? product.variants : [];

  const isVariantAvailable = (v) => {
    const qty = typeof v.stockQuantity === "number" ? v.stockQuantity : null;
    if (v.availabilityStatus === "OUT_OF_STOCK") return false;
    if (qty !== null && qty <= 0) return false;
    return true;
  };

  if (variants.length > 0) {
    // Only mark product as out of stock if *all* variants are unavailable
    return !variants.some(isVariantAvailable);
  }

  const v = product.selectedVariant || {};
  const qty = typeof v.stockQuantity === "number" ? v.stockQuantity : null;

  if (v.availabilityStatus === "OUT_OF_STOCK") return true;
  if (qty !== null && qty <= 0) return true;

  const productQty = typeof product.stockQuantity === "number" ? product.stockQuantity : null;
  if (product.availabilityStatus === "OUT_OF_STOCK") return true;
  if (productQty !== null && productQty <= 0) return true;

  return false;
};

// Get the price to display based on variant stock status
const getDisplayPrice = (product) => {
  const variants = Array.isArray(product.variants) ? product.variants : [];

  const isVariantAvailable = (v) => {
    const qty = typeof v.stockQuantity === "number" ? v.stockQuantity : null;
    if (v.availabilityStatus === "OUT_OF_STOCK") return false;
    if (qty !== null && qty <= 0) return false;
    return true;
  };

  if (variants.length > 0) {
    // Check if first variant is in stock
    if (isVariantAvailable(variants[0])) {
      return variants[0].price || product.price;
    }
    // If first variant is out of stock, check second variant
    if (variants.length > 1 && isVariantAvailable(variants[1])) {
      return variants[1].price || product.price;
    }
    // Both out of stock or only one variant, show first variant price
    return variants[0].price || product.price;
  }

  // No variants, use product price
  return product.price;
};

// Get the MRP to display based on variant stock status
const getDisplayMRP = (product) => {
  const variants = Array.isArray(product.variants) ? product.variants : [];

  const isVariantAvailable = (v) => {
    const qty = typeof v.stockQuantity === "number" ? v.stockQuantity : null;
    if (v.availabilityStatus === "OUT_OF_STOCK") return false;
    if (qty !== null && qty <= 0) return false;
    return true;
  };

  if (variants.length > 0) {
    // Check if first variant is in stock
    if (isVariantAvailable(variants[0])) {
      return Math.round(variants[0].mrp || variants[0].price * 1.2);
    }
    // If first variant is out of stock, check second variant
    if (variants.length > 1 && isVariantAvailable(variants[1])) {
      return Math.round(variants[1].mrp || variants[1].price * 1.2);
    }
    // Both out of stock or only one variant, show first variant MRP
    return Math.round(variants[0].mrp || variants[0].price * 1.2);
  }

// No variants, use product MRP
  return Math.round(product.mrp || product.price * 1.2);
};

// Get the total stock quantity for a product for sorting purposes
const getProductStockQuantity = (product) => {
  if (product.isActive === false) return -1; // Inactive products at the very end
  if (isProductOutOfStock(product)) return 0;

  const variants = Array.isArray(product.variants) ? product.variants : [];
  
  if (variants.length > 0) {
    return variants.reduce((sum, v) => {
      if (v.availabilityStatus === "OUT_OF_STOCK") return sum;
      const qty = typeof v.stockQuantity === "number" ? v.stockQuantity : 0;
      return sum + Math.max(0, qty);
    }, 0);
  }

  const v = product.selectedVariant || {};
  if (v.availabilityStatus === "OUT_OF_STOCK") return 0;
  if (typeof v.stockQuantity === "number") return Math.max(0, v.stockQuantity);

  if (product.availabilityStatus === "OUT_OF_STOCK") return 0;
  if (typeof product.stockQuantity === "number") return Math.max(0, product.stockQuantity);

  // If IN_STOCK but no explicit quantity, treat as high availability
  return 9999;
};

// IMPORTANT: This component must be top-level (not nested inside ProductsPage).
// If it's nested, React remounts it on every ProductsPage render, which resets scrollLeft.
const CategorySection = ({ title, products, onViewProduct, onToggleWishlist, wishlist, cart, onAddToCart, onUpdateQuantity, forceGrid = false }) => {
  const scrollRef = React.useRef(null);

  // Determine if arrows should be shown
  const showArrows = !forceGrid && products.length > 3;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="category-section">
      <h2 className="category-section-title">{title}</h2>
      <div className={forceGrid ? "products-grid-wrapper" : "products-slider-container"}>
        {showArrows && (
          <button className="slider-arrow left" onClick={() => scroll('left')}>
            <ChevronLeft size={24} />
          </button>
        )}
        <div className={`products-page-grid ${!showArrows && !forceGrid ? 'left-aligned' : ''} ${forceGrid ? 'wrap-grid' : ''}`} ref={!forceGrid ? scrollRef : null}>
          {products.map((product) => {
            const hasSingleVariant = Array.isArray(product.variants) && product.variants.length === 1;
            const singleVariant = hasSingleVariant ? product.variants[0] : null;
            const singleVariantId = singleVariant ? (singleVariant.id || singleVariant.variantId || singleVariant.variant_id) : null;

            const normalizeId = (id) => String(id ?? "").trim();
            const productIdNorm = normalizeId(product.id) || normalizeId(product.productId);
            const isWishlisted = Array.isArray(wishlist)
              ? wishlist.some((item) => {
                  const itemProdId = normalizeId(item?.id) || normalizeId(item?.productId) || normalizeId(item?.product_id);
                  return itemProdId === productIdNorm;
                })
              : false;

            const cartItem = singleVariantId && Array.isArray(cart)
              ? cart.find((item) => {
                  const itemVariantId = item.variantId || item.id || item.cartItemId;
                  return String(itemVariantId) === String(singleVariantId);
                })
              : null;

            return (
            <div className={`p-card-vertical ${product.isActive === false || isProductOutOfStock(product) ? 'disabled' : ''}`} key={product.id}>
              <div className="p-card-image" onClick={() => {
                if (product.isActive !== false && !isProductOutOfStock(product)) {
                  onViewProduct(product);
                }
              }} style={{ cursor: product.isActive === false || isProductOutOfStock(product) ? 'not-allowed' : 'pointer' }}>
                <img src={product.img} alt={product.name} />
                {product.badgeLeft && (
                  <span className="p-badge left-badge">{product.badgeLeft}</span>
                )}
                {product.badgeRight && (
                  <span
                    className={`p-badge right-badge ${product.badgeRight === "PREMIUM" ? "premium" : ""}`}
                  >
                    {product.badgeRight}
                  </span>
                )}
                <button
                  className={`p-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
                >
                  <Heart
                    size={18}
                    fill={isWishlisted ? "#7C3225" : "none"}
                    color={isWishlisted ? "#7C3225" : "#4A4A4A"}
                  />
                </button>
                {product.isActive === false && (
                  <div className="p-out-of-stock-label" data-label="Not Available" />
                )}
                {product.isActive !== false && isProductOutOfStock(product) && (
                  <div className="p-out-of-stock-label" data-label="Out of Stock" />
                )}
              </div>
              <div className="p-card-info">
                <div className="p-card-meta">
                  <span className="p-cat">{(typeof product.category === 'string' ? product.category : (product.category?.name || 'Product')).toUpperCase()}</span>
                  <span className="p-rating">
                    <Star size={12} fill="#FFC107" color="#FFC107" />{" "}
                    {product.rating}
                  </span>
                </div>
                <h3 className="p-title">{product.name}</h3>
                <p className="p-desc">{product.desc}</p>
                
                <div className="p-card-footer">
                  <div className="p-price-block">
                    {Array.isArray(product.variants) && product.variants.length === 2 ? (
                      // Show both variants with prices and sizes - horizontally
                      <div className="p-variants-list">
                        {product.variants.map((variant, idx) => {
                          // Try to get meaningful variant label from various possible fields
                          let variantLabel = '';
                          
                          // Priority: size, weight, amount, capacity, quantity, name, type
                          if (variant.size) variantLabel = variant.size;
                          else if (variant.weight) variantLabel = variant.weight;
                          else if (variant.amount) variantLabel = variant.amount;
                          else if (variant.capacity) variantLabel = variant.capacity;
                          else if (variant.quantity) variantLabel = variant.quantity;
                          else if (variant.variantName) variantLabel = variant.variantName;
                          else if (variant.name) variantLabel = variant.name;
                          else if (variant.type) variantLabel = variant.type;
                          else if (variant.title) variantLabel = variant.title;
                          else variantLabel = `Variant ${idx + 1}`;
                          
                          return (
                          <div key={idx} className="p-variant-item-horizontal">
                            <div className="p-variant-content">
                              <div className="p-price-row">
                                <span className="p-mrp">₹{Math.round(variant.mrp || variant.price * 1.2)}</span>
                                <span className="p-price">₹{variant.price}</span>
                              </div>
                              {variantLabel && <div className="p-variant-label">{variantLabel}</div>}
                            </div>
                          </div>
                          );
                        })}
                      </div>
                    ) : (
                      // Show single price
                      <div>
                        <div className="p-price-row">
                          <span className="p-mrp">₹{getDisplayMRP(product)}</span>
                          <span className="p-price">₹{getDisplayPrice(product)}</span>
                        </div>
                        {Array.isArray(product.variants) && product.variants.length === 1 && (() => {
                          const variant = product.variants[0];
                          let variantLabel = '';
                          if (variant.size) variantLabel = variant.size;
                          else if (variant.weight) variantLabel = variant.weight;
                          else if (variant.amount) variantLabel = variant.amount;
                          else if (variant.capacity) variantLabel = variant.capacity;
                          else if (variant.quantity) variantLabel = variant.quantity;
                          else if (variant.variantName) variantLabel = variant.variantName;
                          else if (variant.name) variantLabel = variant.name;
                          else if (variant.type) variantLabel = variant.type;
                          else if (variant.title) variantLabel = variant.title;
                          return variantLabel && <div className="p-variant-label" style={{ marginTop: '4px' }}>{variantLabel}</div>;
                        })()}
                      </div>
                    )}
                    {(!isProductOutOfStock(product) && product.selectedVariant?.stockQuantity > 0 && product.selectedVariant?.stockQuantity <= 10) && (
                      <div className="p-stock-warning">
                        <small>Only {product.selectedVariant.stockQuantity} left!</small>
                      </div>
                    )}
                  </div>
                  <div className="p-card-buttons">
                    {/* Show disabled View Details if product is inactive or out of stock */}
                    {product.isActive === false || isProductOutOfStock(product) ? (
                      <button className="p-view-btn" disabled style={{ backgroundColor: '#888', cursor: 'not-allowed' }}>
                        View Details
                      </button>
                    ) : (
                      /* Single-variant products: show Add to Cart, then quantity controls once added */
                      hasSingleVariant ? (
                        cartItem ? (
                          onUpdateQuantity ? (
                            <div className="p-qty-controls">
                              <button
                                className="quantity-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onUpdateQuantity(cartItem.cartItemId, cartItem.quantity - 1);
                                }}
                                disabled={cartItem.quantity <= 1}
                              >
                                <Minus size={14} />
                              </button>
                              <span className="quantity">{cartItem.quantity}</span>
                              <button
                                className="quantity-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onUpdateQuantity(cartItem.cartItemId, cartItem.quantity + 1);
                                }}
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          ) : (
                            <button 
                              className="p-view-btn" 
                              style={{ backgroundColor: '#1AA60B', color: '#fff' }}
                            >
                              ADDED TO CART
                            </button>
                          )
                        ) : (
                          <button 
                            className="p-view-btn" 
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(product, singleVariant, 1);
                            }}
                            style={{ backgroundColor: '#1AA60B', color: '#fff' }}
                          >
                            Add to Cart
                          </button>
                        )
                      ) : (
                        <button className="p-view-btn" onClick={() => onViewProduct(product)}>
                          View Details
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
          })}
        </div>
        {showArrows && (
          <button className="slider-arrow right" onClick={() => scroll('right')}>
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </div>
  );
};

// Products are now fetched from API and passed via props.
const ProductsPage = ({ activeCategory, setActiveCategory, onViewProduct, searchQuery, setSearchQuery, wishlist, onToggleWishlist, products = ["All"], categories = ["All"], cart = [], onAddToCart, onUpdateQuantity }) => {

  const groupedProducts = categories.filter(c => c !== "All").reduce((acc, cat) => {
    const filtered = products
      .filter(p => (p.category === cat || (p.category?.name === cat)) && p.name?.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => getProductStockQuantity(b) - getProductStockQuantity(a));
    if (filtered.length > 0) acc[cat] = filtered;
    return acc;
  }, {});

  return (
    <div className="products-page">
      {/* Header Area */}
      <div className="products-page-header">
        <h1 className="products-page-title" style={{ marginBottom: 0 }}>Our Products</h1>
        <div className="title-divider"></div>
        <div className="landing-title-divider" style={{ marginBottom: "18px" }}>
          <span className="diamond"></span>
        </div>
        <p className="products-page-subtitle">
          Browse our collection of premium, naturally sourced products.
        </p>
      </div>

      {/* Grouped Products */}
      <div className="products-sections-wrapper">
        {activeCategory === "All" ? (
          Object.entries(groupedProducts).map(([cat, products]) => (
            <CategorySection
              key={cat}
              title={`${cat} Collection`}
              products={products}
              onViewProduct={onViewProduct}
              onToggleWishlist={onToggleWishlist}
              wishlist={wishlist}
              cart={cart}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))
        ) : (
          <CategorySection
            title={`${activeCategory} Selection`}
            products={products
              .filter(p => (p.category === activeCategory || p.category?.name === activeCategory) && p.name?.toLowerCase().includes(searchQuery.toLowerCase()))
              .sort((a, b) => getProductStockQuantity(b) - getProductStockQuantity(a))
            }
            onViewProduct={onViewProduct}
            onToggleWishlist={onToggleWishlist}
            wishlist={wishlist}
            cart={cart}
            onAddToCart={onAddToCart}
            onUpdateQuantity={onUpdateQuantity}
            forceGrid={true}
          />
        )}
      </div>

      {/* Coming Soon Section */}
      <section className="coming-soon-section text-center">
        <h2 className="coming-soon-title">Coming Soon</h2>
        <div className="title-divider-white" style={{ marginBottom: '15px' }}>
          <span className="diamond-white"></span>
        </div>
        <p className="coming-soon-subtitle-new">Exciting New Products Launching Soon</p>

        <div className="coming-soon-grid-new">
          <div className="coming-card-new">
            <img src="/4a.jpg" alt="Healthy Bowls" className="coming-img-new" />
            <div className="coming-card-content">
              <h3 className="coming-title-new">Healthy Bowls</h3>
              <div className="card-divider-new"></div>
              <p className="coming-desc-new">Pure &amp; Unprocessed</p>
            </div>
            <button className="btn-product coming-btn" style={{ backgroundColor: '#2e6b27' }}>View Product &gt;</button>
          </div>
          <div className="coming-card-new">
            <img src="/4b.jpg" alt="Cold Pressed Juice" className="coming-img-new" />
            <div className="coming-card-content">
              <h3 className="coming-title-new">Cold Pressed Juice</h3>
              <div className="card-divider-new"></div>
              <p className="coming-desc-new">Crunchy &amp; Nutritious</p>
            </div>
            <button className="btn-product coming-btn" style={{ backgroundColor: '#b5580a' }}>View Product &gt;</button>
          </div>
        </div>
      </section>

      {/* Heritage Banner */}
      <section className="heritage-banner-section">
        <h2 className="heritage-banner-text">"Purity is not just a claim, it's our heritage."</h2>
      </section>
    </div>
  );
};

export default ProductsPage;
