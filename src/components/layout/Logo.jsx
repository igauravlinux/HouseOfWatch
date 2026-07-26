import { Link, NavLink } from "react-router-dom";

function Logo() {
  return (
    <Link
      to="/"
      className="flex flex-col items-center leading-none"
    >
      <h1 className="text-3xl font-bold tracking-[0.35em] text-zinc-300">
        HOW
      </h1>

      <span className="mt-1 text-[10px] uppercase tracking-[0.45em] text-zinc-300">
        House Of Watch
      </span>
    </Link>
  );
}

export default Logo;