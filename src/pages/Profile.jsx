import { useState } from "react";
import Container from "../components/common/Container";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";

function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleUpdate = (e) => {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="py-16">
      <Container className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-light text-white mb-8">Collector Profile</h1>

        <div className="p-8 rounded-3xl bg-neutral-900/60 border border-neutral-800 backdrop-blur-md space-y-6">
          <div className="flex items-center gap-4 border-b border-neutral-800 pb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-500 text-2xl font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <h2 className="text-xl font-medium text-white">{user?.name || "Collector"}</h2>
              <p className="text-xs text-zinc-400">{user?.email || "user@example.com"}</p>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/80 py-3.5 px-4 text-sm text-white outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={email}
                className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/40 py-3.5 px-4 text-sm text-zinc-500 cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              className="rounded-2xl bg-amber-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-950 hover:bg-amber-400 transition-all"
            >
              Save Changes
            </button>
          </form>
        </div>
      </Container>
    </div>
  );
}

export default Profile;
