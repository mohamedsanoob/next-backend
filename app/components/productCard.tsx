'use client';

import Image from "next/image";
import { useState } from "react";

interface Product {
    id: string;
    name: string;
    price: number;
    desc?: string;
    image_url?: string;
}

export default function ProductCard({ product }: { product: Product }) {
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(Number(product.price));

    async function handleAddToCart() {
        setIsAdding(true);

        // Mocking your cart framework logic injection context
        // Replace this with your actual Redux, Zustand, or Context API dispatch event
        console.log(`Adding ${quantity} units of SKU ${product.id} to cart.`);

        await new Promise((resolve) => setTimeout(resolve, 600)); // Smooth UX delay simulation
        setIsAdding(false);
    }

    return (
        <li className="group overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/80 shadow-xl shadow-black/20 ring-1 ring-white/3 transition duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-black/30">
            <div className="relative aspect-4/3 overflow-hidden bg-zinc-900">
                {!product.image_url ? (
                    <Image
                        src='https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSG6uNpECRrhDQCHFmX2luhW7sFz_s1xvlqhAGkeMbzc5n2oFFU_faiTqhsVST8AdExs9XauYUP-YIpWSdIGcuEcyUP-1xv1-i65P9VtGvE9ikRM5fI3NQ9tw'
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        unoptimized
                        className="object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top_left,#3f3f46_0,#18181b_42%,#09090b_100%)]">
                        <span className="text-4xl font-black uppercase tracking-tight text-white/10">
                            {product.name.slice(0, 2)}
                        </span>
                    </div>
                )}

                <div className="absolute inset-0 bg-linear-to-t from-zinc-950/70 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-zinc-950/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-300 backdrop-blur">
                    In Stock
                </div>
                <div className="absolute bottom-4 right-4 rounded-xl border border-white/10 bg-white px-3 py-1.5 text-sm font-black tracking-tight text-zinc-950 shadow-lg shadow-black/20">
                    {formattedPrice}
                </div>
            </div>

            <div className="flex min-h-56 flex-col justify-between gap-6 p-5">
                <div className="space-y-2">
                    <h3 className="line-clamp-2 text-lg font-bold leading-snug tracking-tight text-white">
                        {product.name}
                    </h3>
                    {product.desc ? (
                        <p className="line-clamp-3 text-sm leading-6 text-zinc-400">{product.desc}</p>
                    ) : (
                        <p className="text-sm leading-6 text-zinc-500">Premium catalog item ready for checkout.</p>
                    )}
                </div>

                <div className="flex items-center gap-3 border-t border-zinc-800/80 pt-4">
                    <div className="grid h-11 grid-cols-3 items-center rounded-xl border border-zinc-800 bg-zinc-950/80 text-zinc-200">
                        <button
                            type="button"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            disabled={quantity <= 1}
                            aria-label="Decrease quantity"
                            className="h-full w-10 rounded-l-xl text-lg font-semibold text-zinc-400 transition hover:bg-zinc-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/60 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                            -
                        </button>
                        <span className="min-w-10 border-x border-zinc-800 px-3 text-center font-mono text-sm font-semibold tabular-nums">
                            {quantity}
                        </span>
                        <button
                            type="button"
                            onClick={() => setQuantity((q) => q + 1)}
                            aria-label="Increase quantity"
                            className="h-full w-10 rounded-r-xl text-lg font-semibold text-zinc-400 transition hover:bg-zinc-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                        >
                            +
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleAddToCart}
                        disabled={isAdding}
                        className="h-11 flex-1 rounded-xl bg-emerald-400 px-4 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-zinc-950 active:scale-[0.98] disabled:cursor-wait disabled:bg-zinc-800 disabled:text-zinc-500 disabled:shadow-none"
                    >
                        {isAdding ? "Adding..." : "Add to Cart"}
                    </button>
                </div>
            </div>
        </li>
    );
}
