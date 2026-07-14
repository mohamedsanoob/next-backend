'use client';

import { logoutAction } from "@/app/auth/action";
import { createProduct } from "@/app/admin/products/actions";
import Link from "next/link";
import { useState } from "react";

export default function AddNewProduct() {
    const [isPending, setIsPending] = useState(false);



    // Dynamic extraction client handler matching your database update parameters
    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsPending(true);

        const formElement = event.currentTarget;
        const formData = new FormData(event.currentTarget);

        // Extract field configurations cleanly
        const payload = {
            name: formData.get("name") as string,
            price: parseFloat(formData.get("price") as string) || 0,
            description: formData.get("desc") as string,
        };

        try {
            await createProduct(payload);
            formElement.reset(); // Reset form after successful submission
        } catch (error) {
            console.error("Submission failed:", error);
        } finally {
            setIsPending(false);

        }
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            {/* Ambient Lighting Background */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-xl relative space-y-6">

                {/* Upper Bento Navigation */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <Link
                        href="/admin/products"
                        className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                    >
                        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
                        Back to Inventory
                    </Link>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">Catalog Active</span>
                    </div>
                </div>

                {/* Main Interaction Workspace */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/80 to-zinc-900/20 border border-zinc-800/80 backdrop-blur-xl shadow-2xl shadow-black/40">
                    <div className="mb-10 space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Catalog Provisioning
                        </h1>
                        <p className="text-sm text-zinc-500">Deploy a new SKU architecture payload into the active catalog database.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid gap-6">

                            {/* Product Title Name (Matched id/name to 'name') */}
                            <div className="relative group">
                                <input
                                    type="text" id="name" name="name" required placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Product Name
                                </label>
                            </div>

                            {/* Product Pricing Field */}
                            <div className="relative group">
                                <input
                                    type="number" id="price" name="price" step="0.01" required placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Price ($ USD)
                                </label>
                            </div>

                            {/* Product Asset Media URL (Optional field) */}
                            <div className="relative group">
                                <input
                                    type="text" id="image_url" name="image_url" placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Asset Image URL (Optional)
                                </label>
                            </div>

                            {/* Description Box (Matched id/name to 'desc') */}
                            <div className="relative group">
                                <textarea
                                    id="desc" name="desc" rows={4} placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 resize-none"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-indigo-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-indigo-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Product Description
                                </label>
                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full group relative flex items-center justify-center gap-3 px-6 py-4 bg-white text-zinc-950 disabled:bg-zinc-700 disabled:text-zinc-400 hover:bg-zinc-100 font-semibold text-sm rounded-2xl active:scale-[0.98] transition-all duration-300 shadow-lg shadow-white/5 cursor-pointer disabled:cursor-not-allowed"
                        >
                            <span>{isPending ? "Deploying Structure..." : "Deploy SKU Payload"}</span>
                            {!isPending && <span className="text-zinc-400 group-hover:translate-x-1 transition-transform duration-200">→</span>}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}