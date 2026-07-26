import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
function NavLinks() {
  return (
    <ul className="flex items-center gap-8">
      {navLinks.map((link) => (
        <li key={link.id}>
          <NavLink
            to={link.path}
            className={({ isActive }) =>
              `captelize tracking-wider transition duration-300 ${
                isActive
                  ? "text-zinc-400"
                  : "text-white hover:text-zinc-400"
              }`
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

export default NavLinks;