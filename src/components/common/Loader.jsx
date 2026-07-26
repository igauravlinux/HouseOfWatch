function Loader({ size = "md", text = "Loading..." }) {
  const sizeClasses = {
    sm: "h-6 w-6 border-2",
    md: "h-10 w-10 border-3",
    lg: "h-16 w-16 border-4",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-neutral-700 border-t-cyan-500`}
      />
      {text && (
        <p className="text-sm text-zinc-400 tracking-wide animate-pulse">{text}</p>
      )}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/50 overflow-hidden animate-pulse">
      <div className="aspect-square bg-neutral-800/50" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-16 bg-neutral-800 rounded" />
        <div className="h-4 w-3/4 bg-neutral-800 rounded" />
        <div className="h-5 w-24 bg-neutral-800 rounded" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export default Loader;
