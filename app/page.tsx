import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 antialiased selection:bg-indigo-500/30 flex flex-col justify-center relative overflow-hidden">
      {/* Immersive background lighting elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-12 px-6 py-16 relative z-10">
        
        {/* Core Brand Frame */}
        <div className="space-y-4 text-center max-w-2xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800/80 backdrop-blur-md shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">
              Supabase Secure Platform
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-linear-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Control Center Portal
          </h1>
          
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg mx-auto">
            Access secure identity profiles, transaction states, and cloud directory tables through our central gateway.
          </p>
        </div>

        {/* Dual Interaction Bento Grid Block */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 w-full max-w-2xl mt-4">
          
          {/* Action Module: Login */}
          <Link
            href="/auth/login"
            className="group relative isolate flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 bg-linear-to-b from-zinc-900/60 to-zinc-950/20 border border-zinc-800/60 backdrop-blur-xl transition-all duration-300 hover:border-zinc-700 hover:scale-[1.01] active:scale-[0.99] shadow-xl shadow-black/40"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-sm text-zinc-400 shadow-inner group-hover:border-indigo-500/30 group-hover:text-indigo-400 transition-colors">
                🔐
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  Sign In
                  <span className="text-zinc-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all duration-200 text-sm">→</span>
                </h2>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                  Access your configuration panel, manage active server environments, and view updated database logs.
                </p>
              </div>
            </div>
            
            <div className="mt-8 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-300 transition-colors pt-4 border-t border-zinc-900">
              Authenticate Account
            </div>
          </Link>

          {/* Action Module: Register */}
          <Link
            href="/auth/register"
            className="group relative isolate flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 bg-linear-to-b from-zinc-900/60 to-zinc-950/20 border border-zinc-800/60 backdrop-blur-xl transition-all duration-300 hover:border-zinc-700 hover:scale-[1.01] active:scale-[0.99] shadow-xl shadow-black/40"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-sm text-zinc-400 shadow-inner group-hover:border-emerald-500/30 group-hover:text-emerald-400 transition-colors">
                ✨
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  Create Account
                  <span className="text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all duration-200 text-sm">→</span>
                </h2>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                  Provision a completely unique node identity with isolated cryptographic storage parameters.
                </p>
              </div>
            </div>
            
            <div className="mt-8 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-300 transition-colors pt-4 border-t border-zinc-900">
              Register New Profile
            </div>
          </Link>

        </div>

      </div>
    </div>
  );
}