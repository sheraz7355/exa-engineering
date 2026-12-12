import { useState } from "react";
import { Head, router } from "@inertiajs/react";
import { Mail, Lock, Eye, EyeOff, LogIn, ShieldCheck } from "lucide-react";
import { ExaMark } from "../../components/brand/ExaLogo";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [forgotNote, setForgotNote] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBusy(true);
    router.post("/portal/login", { email, password, remember }, {
      onError: (errors) => {
        setError(errors.email || "Login failed");
        setBusy(false);
      },
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0a1a2f] flex items-center justify-center p-4 overflow-hidden">
      <Head title="Client Portal" />

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full border border-[#ff4d1c]/15" />
        <div className="absolute -top-24 -right-24 w-[320px] h-[320px] rounded-full border border-[#ff4d1c]/10" />
        <div className="absolute -bottom-52 -left-32 w-[520px] h-[520px] rounded-full bg-[#ff4d1c]/5 blur-3xl" />
        <div className="absolute bottom-10 right-16 grid grid-cols-4 gap-2 opacity-20">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="w-1 h-1 rounded-full bg-[#ff4d1c]" />
          ))}
        </div>
      </div>

      <div className="relative w-full max-w-3xl grid md:grid-cols-[300px_1fr] bg-white rounded-3xl overflow-hidden shadow-2xl">
        {/* Brand panel */}
        <div className="hidden md:flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-[#1b3a5c] to-[#0a1a2f] p-8 text-center">
          <ExaMark size={96} tone="light" />
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight text-white leading-none">EXA <span className="font-medium text-white/70">Engineering</span></p>
            <p className="text-[10px] font-normal tracking-[0.18em] uppercase text-white/70 mt-1.5">Structural · Civil · Solar</p>
          </div>
          <span className="w-12 h-px bg-[#ff4d1c]/50" />
          <p className="text-sm text-white/80 leading-relaxed">
            Engineering the <span className="text-[#ff4d1c] font-bold">Future</span> of Infrastructure
          </p>
        </div>

        {/* Form panel */}
        <div className="p-8 sm:p-10">
          {/* Mobile logo */}
          <div className="flex md:hidden items-center gap-3 mb-6">
            <ExaMark size={48} />
            <div>
              <p className="font-display text-lg font-extrabold tracking-tight text-[#0a1a2f] leading-none">EXA <span className="font-medium text-gray-500">Engineering</span></p>
              <p className="text-[10px] text-gray-400 tracking-[0.18em] uppercase mt-1">Structural · Civil · Solar</p>
            </div>
          </div>

          <h1 className="text-2xl font-black text-[#0a1a2f]">Welcome Back!</h1>
          <span className="block w-10 h-1 bg-[#ff4d1c] rounded-full mt-2 mb-5" />
          <p className="text-sm font-black text-[#0a1a2f]">Client Portal</p>
          <p className="text-sm text-gray-500 mb-6">Track the progress of your projects</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#ff4d1c] focus:ring-2 focus:ring-[#ff4d1c]/20 outline-none transition-all"
                  placeholder="you@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 focus:border-[#ff4d1c] focus:ring-2 focus:ring-[#ff4d1c]/20 outline-none transition-all"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-[#0a1a2f]"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotNote((v) => !v)}
                className="text-sm font-bold text-emerald-700 hover:underline"
              >
                Forgot password?
              </button>
            </div>
            {forgotNote && (
              <p className="text-xs text-gray-500 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5">
                Contact your EXA project manager and they will reset your password.
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 bg-[#ff4d1c] text-[#0a1a2f] font-bold py-3.5 rounded-xl hover:bg-[#e8470f] transition-colors disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              {busy ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="flex items-start gap-2.5 mt-6">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Credentials are provided by the EXA Engineering team.
              Having trouble? Contact your project manager.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

Login.layout = (page) => page;
