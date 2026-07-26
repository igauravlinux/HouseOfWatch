import { Link } from "react-router-dom";

function EmptyState({ icon: Icon, title, description, actionText, actionLink }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 animate-fadeIn">
      {Icon && (
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-neutral-900/80 border border-neutral-800/50">
          <Icon className="h-10 w-10 text-zinc-600" />
        </div>
      )}
      <h3 className="text-xl font-semibold text-zinc-300 mb-2">{title}</h3>
      <p className="text-sm text-zinc-500 text-center max-w-md">{description}</p>
      {actionText && actionLink && (
        <Link
          to={actionLink}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-neutral-900 transition-all hover:bg-cyan-400 hover:scale-105"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
