import { RiSearchLine, RiShoppingBagLine, RiMenuLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart";

function MobileIcons({ onMenuToggle, onSearchClick }) {
  const { cartCount } = useCart();

  return (
    <div className="flex items-center gap-4">
      {/* Search */}
      <button
        onClick={onSearchClick}
        className="text-white hover:opacity-70 transition-all"
        aria-label="Search"
      >
        <RiSearchLine className="h-5 w-5" />
      </button>

      {/* Cart */}
      <Link
        to="/cart"
        className="relative text-white hover:opacity-70 transition-all"
        aria-label="Cart"
      >
        <RiShoppingBagLine className="h-5 w-5" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-neutral-900">
            {cartCount}
          </span>
        )}
      </Link>

      {/* Hamburger */}
      <button
        onClick={onMenuToggle}
        className="text-white hover:opacity-70 transition-all"
        aria-label="Menu"
      >
        <RiMenuLine className="h-6 w-6" />
      </button>
    </div>
  );
}

export default MobileIcons;