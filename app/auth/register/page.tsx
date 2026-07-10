'use client'

import { signupAction } from "@/app/auth/action"
import { useTransition, useState } from "react"
import Link from "next/link"

export default function RegisterPage() {
    const [isPending, startTransition] = useTransition()
    const [msg, setMsg] = useState<{ text: string; isError: boolean } | null>(null)

    console.log("RegisterPage rendered. Current msg state:", msg)

    const handleRegister = (formData: FormData) => {
        setMsg(null)
        startTransition(async () => {
            const res = await signupAction(formData)
            console.log(res, 'response')
            if (res.success) {
                setMsg({ text: res.message || "", isError: false })
                    ; (document.querySelector('form') as HTMLFormElement)?.reset()
            } else {
                setMsg({ text: res.error || "An error occurred", isError: true })
            }
        })
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200 relative">
            {/* Ambient Background Glow Effect matching the portal entry */}
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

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
                    <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-400/80">Identity Node</span>
                </div>

                {/* Main Bento Box Workspace Container */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/80 to-zinc-900/20 border border-zinc-800/80 backdrop-blur-xl shadow-2xl shadow-black/50">

                    {/* Header Block */}
                    <div className="mb-8 space-y-1.5 text-center sm:text-left">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Create Account
                        </h1>
                        <p className="text-xs text-zinc-500">
                            Provision a completely unique cryptographic user node.
                        </p>
                    </div>

                    {/* Operational Alert Box (Handles both Success and Failure gracefully) */}
                    {msg && (
                        <div className={`flex items-start justify-between gap-3 p-3.5 border rounded-xl text-xs font-medium backdrop-blur-sm animate-in fade-in slide-in-from-top-1 duration-200 ${msg.isError
                            ? 'bg-red-950/20 border-red-900/50 text-red-400'
                            : 'bg-emerald-950/20 border-emerald-900/50 text-emerald-400'
                            }`}>
                            <div className="flex items-start gap-2.5">
                                <span className="shrink-0 mt-0.5">{msg.isError ? '⚠️' : '✨'}</span>
                                <p>{msg.text}</p>
                            </div>
                            <button
                                onClick={() => setMsg(null)}
                                className="text-zinc-500 hover:text-zinc-300 transition-colors px-1 text-sm leading-none"
                            >
                                ×
                            </button>
                        </div>
                    )}

                    {/* Native Submission Form */}
                    <form action={handleRegister} className="space-y-6 mt-4">

                        <div className="grid gap-5">
                            <div className="relative group">
                                <input
                                    type="name"
                                    name="name"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-3.5 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-sm text-zinc-100 placeholder-transparent focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    Name
                                </label>
                            </div>
                            {/* Email Form Row */}
                            <div className="relative group">
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-3.5 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-sm text-zinc-100 placeholder-transparent focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300"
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
                                    minLength={6}
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-3.5 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-sm text-zinc-100 placeholder-transparent focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    Choose Password (6+ characters)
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
                                    <span>Registering Identity...</span>
                                </>
                            ) : (
                                <>
                                    <span>Deploy Profile</span>
                                    <span className="text-zinc-400 group-hover:translate-x-0.5 transition-transform duration-150">→</span>
                                </>
                            )}
                        </button>

                        {/* Lower Alternative Gateway Link */}
                        <p className="text-xs text-center text-zinc-500 pt-2">
                            Already registered?{" "}
                            <Link href="/auth/login" className="text-emerald-400 font-medium hover:text-emerald-300 transition-colors hover:underline underline-offset-4">
                                Sign in to session
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}