import { Link } from "react-router-dom";
import Container from "../components/common/Container";

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 text-center">
      <Container>
        <h1 className="text-8xl font-extralight text-amber-500">404</h1>
        <h2 className="text-2xl font-light text-white mt-4">Timepiece Not Found</h2>
        <p className="text-sm text-zinc-500 mt-2 max-w-md mx-auto">
          The page or watch specification you are looking for has been moved or does not exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-amber-500 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-neutral-950 hover:bg-amber-400 transition-all"
        >
          Return to Home
        </Link>
      </Container>
    </div>
  );
}

export default NotFound;
