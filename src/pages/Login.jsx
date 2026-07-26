import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { RiMailLine, RiLockPasswordLine, RiEyeLine, RiEyeOffLine } from "react-icons/ri";
import Container from "../components/common/Container";
import useAuth from "../hooks/useAuth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setLoading(true);
    const res = await login({ email, password });
    setLoading(false);

    if (res.success) {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <Container className="max-w-[440px] w-full relative z-10">
        <div className="relative">
          {/* Glowing border effect */}
          <div className="absolute -inset-[1px] bg-gradient-to-b from-cyan-500/20 via-neutral-800/50 to-neutral-800/30 rounded-[1.6rem] blur-[0.5px]" />

          <div className="relative p-8 sm:p-10 rounded-3xl bg-neutral-950/90 backdrop-blur-2xl shadow-[0_8px_64px_rgba(0,0,0,0.5)]">
            {/* Header with icon */}
            <div className="text-center space-y-3 mb-8">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/10 border border-cyan-500/20 mb-2">
                <RiLockPasswordLine className="h-6 w-6 text-cyan-400" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-light text-white tracking-wide">Welcome Back</h1>
              <p className="text-sm text-zinc-500">Sign in to your House Of Watch account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Email Address
                </label>
                <div className={`relative rounded-xl border transition-all duration-300 ${
                  focusedField === 'email' 
                    ? 'border-cyan-500/60 shadow-[0_0_0_3px_rgba(6,182,212,0.1)]' 
                    : 'border-neutral-800 hover:border-neutral-700'
                }`}>
                  <RiMailLine className={`absolute left-4 top-1/2 -translate-y-1/2 h-[18px] w-[18px] transition-colors duration-300 ${
                    focusedField === 'email' ? 'text-cyan-400' : 'text-zinc-600'
                  }`} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl bg-neutral-900/60 py-3.5 pl-11 pr-4 text-sm text-white placeholder-zinc-600 outline-none"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Password
                </label>
                <div className={`relative rounded-xl border transition-all duration-300 ${
                  focusedField === 'password' 
                    ? 'border-cyan-500/60 shadow-[0_0_0_3px_rgba(6,182,212,0.1)]' 
                    : 'border-neutral-800 hover:border-neutral-700'
                }`}>
                  <RiLockPasswordLine className={`absolute left-4 top-1/2 -translate-y-1/2 h-[18px] w-[18px] transition-colors duration-300 ${
                    focusedField === 'password' ? 'text-cyan-400' : 'text-zinc-600'
                  }`} />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full rounded-xl bg-neutral-900/60 py-3.5 pl-11 pr-12 text-sm text-white placeholder-zinc-600 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <RiEyeOffLine className="h-[18px] w-[18px]" /> : <RiEyeLine className="h-[18px] w-[18px]" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 py-4 text-sm font-semibold uppercase tracking-wider text-neutral-950 transition-all duration-300 hover:from-cyan-400 hover:to-teal-400 hover:shadow-[0_0_24px_rgba(6,182,212,0.35)] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-neutral-900/30 border-t-neutral-900 rounded-full animate-spin" />
                    Authenticating...
                  </span>
                ) : "Sign In"}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-neutral-800" />
              <span className="text-[10px] uppercase tracking-widest text-zinc-600">or</span>
              <div className="flex-1 h-px bg-neutral-800" />
            </div>

            <p className="text-center text-sm text-zinc-500">
              New to House Of Watch?{" "}
              <Link to="/register" className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Login;
