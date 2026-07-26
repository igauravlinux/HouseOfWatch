import { NavLink, Link } from "react-router-dom";
import { RiCloseLine, RiUserLine, RiHeartLine, RiLogoutBoxRLine } from "react-icons/ri";
import { navLinks } from "../../data/navLinks";
import useAuth from "../../hooks/useAuth";

function MobileMenu({ isOpen, onClose }) {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Slide Panel */}
      <div
        className={`fixed top-0 right-0 z-[70] h-full w-80 max-w-[85vw] bg-neutral-950 border-l border-neutral-800 transform transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-800">
          <span className="text-lg font-semibold text-zinc-200 tracking-wider">Menu</span>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-800 transition-colors"
          >
            <RiCloseLine className="h-6 w-6 text-zinc-400" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="p-6 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3.5 text-[15px] tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-500 font-medium"
                    : "text-zinc-300 hover:bg-neutral-900 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Divider */}
        <div className="mx-6 border-t border-neutral-800" />

        {/* Auth Links */}
        <div className="p-6 space-y-1">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 px-4 py-3 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-500 text-sm font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="text-xs text-zinc-500">{user?.email}</p>
                </div>
              </div>
              <Link
                to="/profile"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-zinc-300 hover:bg-neutral-900 hover:text-white transition-all"
              >
                <RiUserLine className="h-5 w-5" /> Profile
              </Link>
              <Link
                to="/wishlist"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-zinc-300 hover:bg-neutral-900 hover:text-white transition-all"
              >
                <RiHeartLine className="h-5 w-5" /> Wishlist
              </Link>
              <button
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-red-400 hover:bg-neutral-900 hover:text-red-300 transition-all"
              >
                <RiLogoutBoxRLine className="h-5 w-5" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={onClose}
                className="block text-center rounded-xl border border-cyan-500/50 px-4 py-3 text-sm font-semibold uppercase tracking-wider text-cyan-500 hover:bg-cyan-500/10 transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={onClose}
                className="block text-center rounded-xl bg-cyan-500 px-4 py-3 text-sm font-semibold uppercase tracking-wider text-neutral-900 hover:bg-cyan-400 transition-all mt-3"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default MobileMenu;