import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { RiFilter3Line, RiCloseLine } from "react-icons/ri";
import Container from "../components/common/Container";
import ProductCard from "../components/common/ProductCard";
import { SkeletonGrid } from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import { getAllProducts } from "../services/api";
import { SORT_OPTIONS } from "../utils/constants";

const DEMO_WATCHES = [
  {
    id: 1,
    name: "Chronograph Royal Oak 41mm",
    brand: "Audemars Piguet",
    price: 450000,
    originalPrice: 480000,
    rating: 4.9,
    category: "Luxury",
    imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
  },
  {
    id: 2,
    name: "Submariner Date Oystersteel",
    brand: "Rolex",
    price: 950000,
    rating: 5.0,
    category: "Diver",
    imageUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80",
  },
  {
    id: 3,
    name: "Speedmaster Professional Moonwatch",
    brand: "Omega",
    price: 620000,
    originalPrice: 650000,
    rating: 4.8,
    category: "Chronograph",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
  },
  {
    id: 4,
    name: "Nautilus Self-Winding Rose Gold",
    brand: "Patek Philippe",
    price: 1850000,
    rating: 5.0,
    category: "Luxury",
    imageUrl: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&q=80",
  },
  {
    id: 5,
    name: "Monaco Calibre 11 Automatic",
    brand: "TAG Heuer",
    price: 320000,
    rating: 4.7,
    category: "Chronograph",
    imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80",
  },
  {
    id: 6,
    name: "Santos de Cartier Large Model",
    brand: "Cartier",
    price: 580000,
    rating: 4.9,
    category: "Classic",
    imageUrl: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80",
  },
];

const BRANDS = ["Rolex", "Audemars Piguet", "Patek Philippe", "Omega", "TAG Heuer", "Cartier"];
const CATEGORIES = ["Luxury", "Chronograph", "Diver", "Classic", "Smart"];

function Watches() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get("brand") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const [priceMax, setPriceMax] = useState(searchParams.get("maxPrice") || 2000000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const fetchWatches = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedBrand) params.brand = selectedBrand;
        if (selectedCategory) params.category = selectedCategory;
        if (sortBy) params.sort = sortBy;

        const res = await getAllProducts(params);
        setProducts(res.data?.content || res.data || DEMO_WATCHES);
      } catch {
        // Fallback filter locally on demo data
        let filtered = [...DEMO_WATCHES];
        if (selectedBrand) filtered = filtered.filter((w) => w.brand === selectedBrand);
        if (selectedCategory) filtered = filtered.filter((w) => w.category === selectedCategory);
        filtered = filtered.filter((w) => w.price <= Number(priceMax));

        if (sortBy === "price_asc") filtered.sort((a, b) => a.price - b.price);
        if (sortBy === "price_desc") filtered.sort((a, b) => b.price - a.price);
        if (sortBy === "rating") filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));

        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    };

    fetchWatches();
  }, [selectedBrand, selectedCategory, sortBy, priceMax]);

  const clearFilters = () => {
    setSelectedBrand("");
    setSelectedCategory("");
    setSortBy("newest");
    setPriceMax(2000000);
    setSearchParams({});
  };

  return (
    <div className="py-12">
      <Container>
        {/* Title Header */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Luxury Timepiece Collection
          </h1>
          <p className="text-sm text-zinc-400 mt-2">
            Showing {products.length} authenticated precision watches
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 mb-8 backdrop-blur-md">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-xl bg-neutral-800 px-4 py-2 text-sm text-zinc-200"
          >
            <RiFilter3Line className="h-4 w-4" /> Filters
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-zinc-400">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl bg-neutral-950 border border-neutral-700/60 px-4 py-2 text-xs font-medium text-white outline-none focus:border-cyan-500"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {(selectedBrand || selectedCategory) && (
            <button
              onClick={clearFilters}
              className="text-xs font-medium text-cyan-500 hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-8 p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/60 h-fit sticky top-28">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-500 mb-4">
                Brands
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedBrand("")}
                  className={`block w-full text-left text-sm py-1.5 transition-colors ${
                    !selectedBrand ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  All Brands
                </button>
                {BRANDS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`block w-full text-left text-sm py-1.5 transition-colors ${
                      selectedBrand === b ? "text-cyan-400 font-semibold" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-neutral-800 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-500 mb-4">
                Category
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory("")}
                  className={`block w-full text-left text-sm py-1.5 transition-colors ${
                    !selectedCategory ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  All Categories
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCategory(c)}
                    className={`block w-full text-left text-sm py-1.5 transition-colors ${
                      selectedCategory === c ? "text-cyan-400 font-semibold" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-neutral-800 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-500 mb-4">
                Max Price (₹{(Number(priceMax)).toLocaleString("en-IN")})
              </h3>
              <input
                type="range"
                min="100000"
                max="3000000"
                step="50000"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full accent-cyan-500"
              />
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-3">
            {loading ? (
              <SkeletonGrid count={6} />
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No Watches Match Filters"
                description="Try clearing your brand or category selection to browse all timepieces."
                actionText="Reset Filters"
                actionLink="/watches"
              />
            )}
          </main>
        </div>
      </Container>
    </div>
  );
}

export default Watches;
