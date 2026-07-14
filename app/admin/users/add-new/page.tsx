'use client'

import { useTransition } from "react";
import { createUser } from "@/app/admin/users/action";
import Link from "next/link";

export default function AddNewUser() {
    const [isPending, startTransition] = useTransition();

    const handleFormSubmit = async (formData: FormData) => {
        console.log("Form submission initiated with data:", formData);
        startTransition(async () => {
            try {
                const response = await createUser(formData);
                console.log(response);
            } catch (error) {
                console.error("Error creating user:", error);
            }
        });
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            {/* Ambient Background Glow Effect */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-xl relative space-y-6">

                {/* Upper Bento Piece: Navigation & Context */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <Link
                        href="/users"
                        className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                    >
                        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
                        Back to platform
                    </Link>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">System Active</span>
                    </div>
                </div>

                {/* Main Bento Piece: Interactive Workspace */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/80 to-zinc-900/20 border border-zinc-800/80 backdrop-blur-xl shadow-2xl shadow-black/40">

                    {/* Header */}
                    <div className="mb-10 space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Account Provisioning
                        </h1>
                        <p className="text-sm text-zinc-500">
                            Configure identity details for the new user profile.
                        </p>
                    </div>

                    {/* Action Link directly connected to form */}
                    <form action={handleFormSubmit} className="space-y-8">

                        {/* Immersive Floating-style Inputs */}
                        <div className="grid gap-6">

                            {/* Name Input Block */}
                            <div className="relative group">
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    Full Name
                                </label>
                            </div>

                            {/* Email Input Block */}
                            <div className="relative group">
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    Email Address
                                </label>
                            </div>
                            <div className="relative group">
                                <input
                                    type="text"
                                    id="role"
                                    name="role"
                                    required
                                    placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label
                                    className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900"
                                >
                                    User Role (e.g., admin, user)
                                </label>
                            </div>

                        </div>

                        {/* Kinetic Submit Button */}
                        <button
                            type="submit"
                            disabled={isPending}
                            className={`w-full group relative flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-300 overflow-hidden ${isPending
                                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50"
                                : "bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] shadow-lg shadow-white/5"
                                }`}
                        >
                            {isPending ? (
                                <>
                                    {/* Minimalist modern dash loader */}
                                    <div className="w-4 h-4 border-2 border-zinc-500 border-t-zinc-200 rounded-full animate-spin" />
                                    <span className="tracking-wide">Synchronizing Record...</span>
                                </>
                            ) : (
                                <>
                                    <span>Deploy Identity</span>
                                    <span className="text-zinc-400 group-hover:translate-x-1 transition-transform duration-200">→</span>
                                </>
                            )}

                            {/* Linear gloss sweep effect on hover */}
                            {!isPending && (
                                <div className="absolute inset-0 w-1/2 h-full transform -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine" />
                            )}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    )
}