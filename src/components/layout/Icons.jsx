import { Link } from "react-router-dom";
import {
  RiSearchLine,
  RiHeartLine,
  RiShoppingBagLine,
  RiUserLine,
  RiLogoutBoxRLine,
} from "react-icons/ri";
import useAuth from "../../hooks/useAuth";
import useCart from "../../hooks/useCart";
import useWishlist from "../../hooks/useWishlist";
import { useState, useRef, useEffect } from "react";

function Icons({ onSearchClick }) {
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex items-center gap-6">
      {/* Search */}
      <button
        onClick={onSearchClick}
        className="relative cursor-pointer text-white hover:opacity-70 transition-all duration-300"
        aria-label="Search"
      >
        <RiSearchLine className="h-5 w-5" />
      </button>

      {/* Wishlist */}
      <Link
        to="/wishlist"
        className="relative cursor-pointer text-white hover:opacity-70 transition-all duration-300"
        aria-label="Wishlist"
      >
        <RiHeartLine className="h-5 w-5" />
        {wishlistCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-neutral-900">
            {wishlistCount}
          </span>
        )}
      </Link>

      {/* Cart */}
      <Link
        to="/cart"
        className="relative cursor-pointer text-white hover:opacity-70 transition-all duration-300"
        aria-label="Cart"
      >
        <RiShoppingBagLine className="h-5 w-5" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-neutral-900">
            {cartCount}
          </span>
        )}
      </Link>

      {/* User */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() =>
            isAuthenticated
              ? setUserMenuOpen(!userMenuOpen)
              : null
          }
          className="relative cursor-pointer text-white hover:opacity-70 transition-all duration-300"
          aria-label="User"
        >
          {isAuthenticated ? (
            <Link
              to="#"
              onClick={(e) => {
                e.preventDefault();
                setUserMenuOpen(!userMenuOpen);
              }}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-500 text-xs font-bold">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
            </Link>
          ) : (
            <Link to="/login">
              <RiUserLine className="h-5 w-5 text-white hover:opacity-70 transition-all duration-300" />
            </Link>
          )}
        </button>

        {/* User Dropdown */}
        {userMenuOpen && isAuthenticated && (
          <div className="absolute right-0 top-full mt-3 w-56 rounded-xl border border-neutral-800 bg-neutral-900/95 backdrop-blur-xl shadow-2xl py-2 animate-fadeIn z-50">
            <div className="px-4 py-3 border-b border-neutral-800">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
            </div>
            <Link
              to="/profile"
              onClick={() => setUserMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:bg-neutral-800/60 hover:text-white transition-colors"
            >
              <RiUserLine className="h-4 w-4" /> My Profile
            </Link>
            <Link
              to="/orders"
              onClick={() => setUserMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:bg-neutral-800/60 hover:text-white transition-colors"
            >
              <RiShoppingBagLine className="h-4 w-4" /> My Orders
            </Link>
            <div className="border-t border-neutral-800 mt-1 pt-1">
              <button
                onClick={() => {
                  setUserMenuOpen(false);
                  logout();
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-neutral-800/60 hover:text-red-300 transition-colors"
              >
                <RiLogoutBoxRLine className="h-4 w-4" /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Icons;