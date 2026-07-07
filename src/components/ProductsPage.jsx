import React from "react";
import { ArrowRight } from "lucide-react";

const COLLECTIONS = [
  {
    id: "honey",
    label: "Honey",
    tagline: "Nature's liquid gold",
    description:
      "Raw, unfiltered honey sourced from pristine forests and local beekeepers — wild, tulsi, and multiflora varieties.",
    image: "/wild_honey.png",
    accent: "#C8860A",
    gradientFrom: "#FFF8E7",
    gradientTo: "#FDE9A2",
    badge: "🍯 Pure & Raw",
  },
  {
    id: "ghee",
    label: "Ghee",
    tagline: "Crafted the ancient way",
    description:
      "Slow-churned from A2 milk, our bilona ghee carries the richness of tradition in every golden drop.",
    image: "/ghee_pic.png",
    accent: "#B5580A",
    gradientFrom: "#FFF4ED",
    gradientTo: "#FDDCB5",
    badge: "🥛 A2 Bilona",
  },
  {
    id: "chikki",
    label: "Chikki",
    tagline: "Wholesome crunch, every bite",
    description:
      "Traditional chikkis made with jaggery and hand-selected nuts — no preservatives, just honest ingredients.",
    image: "/chikki_pic.png",
    accent: "#5A7A2A",
    gradientFrom: "#F3FAE8",
    gradientTo: "#D4EDAA",
    badge: "🌾 No Preservatives",
  },
];

/**
 * ProductsPage — Collections landing page.
 * @param {function} onSelectCollection - Called with the collection id (e.g. "honey") when a card is clicked.
 */
const ProductsPage = ({ onSelectCollection }) => {
  return (
    <div className="min-h-screen bg-[#FDF9F1] pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-[#7C3225] px-6 py-20 text-center">
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)" }}
        />

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#F5C97A]">
          Svasthya Fresh
        </p>
        <h1
          className="font-serif text-4xl font-bold text-white sm:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Our Collections
        </h1>
        <div className="mx-auto mt-4 h-px w-16 bg-[#F5C97A] opacity-60" />
        <p className="mx-auto mt-5 max-w-xl text-base text-white/75 leading-relaxed">
          Explore our range of premium, naturally sourced products — each collection curated with purity and care.
        </p>
      </div>

      {/* Collection Cards */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectCollection && onSelectCollection(col.id)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/70 text-left shadow-[0_8px_40px_rgba(124,50,37,0.10)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(124,50,37,0.20)] focus:outline-none focus:ring-2 focus:ring-[#7C3225] focus:ring-offset-2 cursor-pointer"
              style={{ minHeight: "480px" }}
            >
              {/* Image area */}
              <div
                className="relative h-72 w-full overflow-hidden"
                style={{
                  background: `linear-gradient(145deg, ${col.gradientFrom} 0%, ${col.gradientTo} 100%)`,
                }}
              >
                <img
                  src={col.image}
                  alt={col.label}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span
                  className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-md"
                  style={{ backgroundColor: col.accent }}
                >
                  {col.badge}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <p
                  className="mb-1 text-xs font-semibold uppercase tracking-[0.18em]"
                  style={{ color: col.accent }}
                >
                  {col.tagline}
                </p>
                <h2
                  className="text-2xl font-bold text-[#2f241f]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {col.label}
                </h2>
                <div
                  className="my-3 h-0.5 w-10 rounded-full"
                  style={{ backgroundColor: col.accent, opacity: 0.5 }}
                />
                <p className="flex-1 text-sm leading-6 text-[#6b5b4f]">{col.description}</p>

                <div
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 group-hover:gap-3 group-hover:pl-6"
                  style={{ backgroundColor: col.accent }}
                >
                  Explore {col.label}
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <section className="heritage-banner-section">
        <h2 className="heritage-banner-text">"Purity is not just a claim, it's our heritage."</h2>
      </section>
    </div>
  );
};

export default ProductsPage;
