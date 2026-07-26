import { RiStarFill, RiStarHalfFill, RiStarLine } from "react-icons/ri";

function StarRating({ rating = 0, size = "sm", showValue = false }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  const sizeClass = size === "sm" ? "h-3.5 w-3.5" : size === "md" ? "h-4.5 w-4.5" : "h-5 w-5";

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<RiStarFill key={i} className={`${sizeClass} text-cyan-500`} />);
    } else if (i === fullStars && hasHalf) {
      stars.push(<RiStarHalfFill key={i} className={`${sizeClass} text-cyan-500`} />);
    } else {
      stars.push(<RiStarLine key={i} className={`${sizeClass} text-zinc-600`} />);
    }
  }

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">{stars}</div>
      {showValue && (
        <span className="ml-1 text-sm text-zinc-400">({rating})</span>
      )}
    </div>
  );
}

export default StarRating;
