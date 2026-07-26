import { Link } from "react-router-dom";
import { RiHeartLine, RiHeartFill, RiShoppingBagLine, RiStarFill } from "react-icons/ri";
import useCart from "../../hooks/useCart";
import useWishlist from "../../hooks/useWishlist";

function ProductCard({ product }) {
  const { addItem: addToCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  const imageUrl = product.imageUrl || product.image || "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80";

  return (
    <Link
      to={`/watches/${product.id}`}
      className="group relative block overflow-hidden rounded-2xl bg-neutral-900/60 border border-neutral-800/50 backdrop-blur-sm transition-all duration-500 hover:border-cyan-500/30 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)]"
    >
      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900/80 backdrop-blur-sm border border-neutral-700/50 transition-all duration-300 hover:border-cyan-500/50 hover:scale-110"
        aria-label="Toggle wishlist"
      >
        {wishlisted ? (
          <RiHeartFill className="h-5 w-5 text-red-500" />
        ) : (
          <RiHeartLine className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors" />
        )}
      </button>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-neutral-800/30">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center gap-2 bg-cyan-500/90 backdrop-blur-sm py-3.5 text-sm font-semibold uppercase tracking-wider text-neutral-900 transition-colors hover:bg-cyan-400"
          >
            <RiShoppingBagLine className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        {product.brand && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-500/80 mb-1.5">
            {product.brand}
          </p>
        )}
        <h3 className="text-sm font-medium text-zinc-200 line-clamp-1 group-hover:text-white transition-colors">
          {product.name}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-lg font-bold text-white">
            ₹{(product.price || 0).toLocaleString("en-IN")}
          </p>

          {product.rating && (
            <div className="flex items-center gap-1">
              <RiStarFill className="h-3.5 w-3.5 text-cyan-500" />
              <span className="text-xs text-zinc-400">{product.rating}</span>
            </div>
          )}
        </div>

        {product.originalPrice && product.originalPrice > product.price && (
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs text-zinc-500 line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
            <span className="text-xs font-semibold text-emerald-400">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
