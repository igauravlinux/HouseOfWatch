import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { RiSearchLine, RiCloseLine } from "react-icons/ri";
import { searchProducts } from "../../services/api";

function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) {
      setResults([]);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchProducts(query);
        setResults(res.data?.content || res.data || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-neutral-950/95 backdrop-blur-xl animate-fadeIn"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-2xl mt-24 mx-4 animate-slideDown"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="relative">
          <RiSearchLine className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search luxury watches..."
            className="w-full rounded-2xl border border-neutral-700/50 bg-neutral-900/80 py-5 pl-14 pr-14 text-lg text-white placeholder-zinc-500 outline-none focus:border-cyan-500/50 transition-colors"
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full hover:bg-neutral-800 transition-colors"
          >
            <RiCloseLine className="h-5 w-5 text-zinc-400" />
          </button>
        </div>

        {/* Results */}
        {query.trim() && (
          <div className="mt-3 max-h-[50vh] overflow-y-auto rounded-2xl border border-neutral-800/50 bg-neutral-900/90 backdrop-blur-sm">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-700 border-t-cyan-500" />
              </div>
            ) : results.length > 0 ? (
              <div className="divide-y divide-neutral-800/50">
                {results.slice(0, 8).map((product) => (
                  <Link
                    key={product.id}
                    to={`/watches/${product.id}`}
                    onClick={onClose}
                    className="flex items-center gap-4 p-4 hover:bg-neutral-800/50 transition-colors"
                  >
                    <img
                      src={product.imageUrl || product.image || "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=80&q=80"}
                      alt={product.name}
                      className="h-16 w-16 rounded-xl object-cover bg-neutral-800"
                    />
                    <div className="flex-1 min-w-0">
                      {product.brand && (
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-500/70">
                          {product.brand}
                        </p>
                      )}
                      <p className="text-sm text-zinc-200 truncate">{product.name}</p>
                      <p className="text-sm font-bold text-white mt-0.5">
                        ₹{(product.price || 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-zinc-500">No watches found for "{query}"</p>
              </div>
            )}
          </div>
        )}

        {/* Hint */}
        {!query.trim() && (
          <p className="mt-4 text-center text-sm text-zinc-600">
            Start typing to search watches, brands, collections...
          </p>
        )}
      </div>
    </div>
  );
}

export default SearchOverlay;
