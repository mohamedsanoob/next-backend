'use client';
import { useState, useTransition } from "react";
import { loginAction } from "../action";
import Link from "next/link";

export default function RegisterPage() {
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)

    const handleLogin = (formData: FormData) => {
        setError(null)
        startTransition(async () => {
            const res = await loginAction(formData)
            if (res?.error) setError(res.error)
        })
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200 relative">
            {/* Ambient Background Glow Effect */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-md relative space-y-4">

                {/* Upper Top Bar: Navigation Context */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <Link
                        href="/"
                        className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                    >
                        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
                        Back to main portal
                    </Link>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-400/80">Secure Vault</span>
                </div>

                {/* Main Bento Box Workspace Container */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/80 to-zinc-900/20 border border-zinc-800/80 backdrop-blur-xl shadow-2xl shadow-black/50">

                    {/* Header Block */}
                    <div className="mb-8 space-y-1.5 text-center sm:text-left">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Account Sign In
                        </h1>
                        <p className="text-xs text-zinc-500">
                            Provide your security parameters to open session connection.
                        </p>
                    </div>

                    {/* Operational Alert Box */}
                    {error && (
                        <div className="flex items-start gap-3 p-3.5 bg-red-950/20 border border-red-900/50 rounded-xl text-xs font-medium text-red-400 mb-6 backdrop-blur-sm animate-in fade-in slide-in-from-top-1 duration-200">
                            <span className="shrink-0 mt-0.5">⚠️</span>
                            <div>{error}</div>
                        </div>
                    )}

                    {/* Native Submission Form */}
                    <form action={handleLogin} className="space-y-6">

                        <div className="grid gap-5">
                            {/* Email Form Row */}
                            <div className="relative group">
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-3.5 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-sm text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    Email Address
                                </label>
                            </div>

                            {/* Password Form Row */}
                            <div className="relative group">
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-3.5 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-sm text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    Security Password
                                </label>
                            </div>
                        </div>

                        {/* Interactive Submit Controller */}
                        <button
                            type="submit"
                            disabled={isPending}
                            className={`w-full group relative flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl font-semibold text-xs tracking-wider uppercase transition-all duration-300 overflow-hidden ${isPending
                                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50"
                                : "bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] shadow-md shadow-white/5"
                                }`}
                        >
                            {isPending ? (
                                <>
                                    <div className="w-3.5 h-3.5 border-2 border-zinc-500 border-t-zinc-200 rounded-full animate-spin" />
                                    <span>Verifying Records...</span>
                                </>
                            ) : (
                                <>
                                    <span>Authorize Session</span>
                                    <span className="text-zinc-400 group-hover:translate-x-0.5 transition-transform duration-150">→</span>
                                </>
                            )}
                        </button>

                        {/* Lower Alternative Gateway Link */}
                        <p className="text-xs text-center text-zinc-500 pt-2">
                            New user?{" "}
                            <Link href="/auth/register" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors hover:underline underline-offset-4">
                                Create an isolated account
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}