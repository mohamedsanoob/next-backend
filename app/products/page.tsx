import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import ProductCard from "@/app/components/productCard"; // Adjust import route depending on your folder layout

interface Product {
    id: string;
    name: string;
    price: number;
    desc?: string;
    image_url?: string;
}

export default async function CustomerStorefront() {
    // Fetch records securely on the server environment layout
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: products } = await supabase
        .from("products")
        .select("*")
        .returns<Product[]>();

    const safeProducts = products || [];

    return (
        <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 antialiased selection:bg-indigo-500/30">
            {/* Ambient Background Backdrops */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-position-[4rem_4rem] -z-20 pointer-events-none" />
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

            <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-16 relative">
                
                {/* Clean Customer View Heading Header Frame */}
                <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md shadow-lg">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">
                                Marketplace Catalog
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Discover Products
                        </h1>
                    </div>

                    <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-zinc-400">
                        Available Catalogs: {safeProducts.length}
                    </div>
                </header>

                {/* Primary Data Display Matrix */}
                <main>
                    {safeProducts.length === 0 ? (
                        <div className="text-center p-12 rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
                            <span className="text-xl">📦</span>
                            <p className="mt-2 text-sm text-zinc-500">No products are currently available in the marketplace.</p>
                        </div>
                    ) : (
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {safeProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </ul>
                    )}
                </main>
            </div>
        </div>
    );
}