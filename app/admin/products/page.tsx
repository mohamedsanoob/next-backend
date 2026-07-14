import { createClient } from "@/utils/supabase/server";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminProductsPage() {
    const currentUser = await getCurrentUser();

    // Guard Rails: Restrict access strictly to authenticated admins
    if (!currentUser || currentUser.role !== "admin") {
        redirect("/dashboard");
    }

    const supabase = createClient({} as any);

    // Fetch the entire inventory payload from Supabase
    const { data: products } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

    return (
        <div className="min-h-screen w-full bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            {/* Ambient Lighting Accent */}
            <div className="absolute top-12 left-1/4 w-125 h-125 bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="w-full max-w-5xl mx-auto space-y-6 relative">

                {/* Upper Breadcrumb Bento Ribbon */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <Link
                        href="/admin/dashboard"
                        className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
                    >
                        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
                        Back to Core Engine
                    </Link>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">
                        System Nodes: {products?.length || 0} Loaded
                    </span>
                </div>

                {/* Hero Catalog Interactive Header */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/40 to-zinc-900/10 border border-zinc-800/80 backdrop-blur-xl flex flex-col sm:flex-row justify-between sm:items-center gap-6">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Global Catalog Matrix
                        </h1>
                        <p className="text-sm text-zinc-500">
                            Audit running storefront prices, check storage stock, and mutate global item attributes.
                        </p>
                    </div>

                    {/* Action Route: Push directly to your Add Form Layout */}
                    <Link
                        href="/admin/products/add"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] transition-all duration-200 shrink-0"
                    >
                        Provision New SKU +
                    </Link>
                </div>

                {/* Main Data Registry Grid */}
                <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/10 backdrop-blur-xl overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                            <thead>
                                <tr className="border-b border-zinc-800 bg-zinc-900/40 text-zinc-400 font-mono text-[10px] uppercase tracking-wider">
                                    <th className="px-6 py-4 font-semibold">SKU Asset</th>
                                    <th className="px-6 py-4 font-semibold">Product Title</th>
                                    <th className="px-6 py-4 font-semibold">Price</th>
                                    <th className="px-6 py-4 font-semibold">Stock State</th>
                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-900 text-zinc-300">
                                {products && products.length > 0 ? (
                                    products.map((product) => (
                                        <tr key={product.id} className="hover:bg-zinc-900/30 transition-colors group">
                                            {/* Column 1: Image Minimal Square */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 overflow-hidden flex items-center justify-center text-zinc-600 font-mono text-[10px]">
                                                    {product.image_url ? (
                                                        <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        "N/A"
                                                    )}
                                                </div>
                                            </td>

                                            {/* Column 2: Title and ID Description */}
                                            <td className="px-6 py-4 max-w-xs">
                                                <div className="font-semibold text-zinc-100 truncate">{product.name}</div>
                                                <div className="text-[10px] text-zinc-500 font-mono truncate mt-0.5">ID: #{product.id.slice(0, 8)}</div>
                                            </td>

                                            {/* Column 3: Fixed Localized Valuation */}
                                            <td className="px-6 py-4 whitespace-nowrap font-mono font-medium text-zinc-200">
                                                ${Number(product.price).toFixed(2)}
                                            </td>

                                            {/* Column 4: Inventory Threshold Badges */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {product.stock > 10 ? (
                                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                        {product.stock} units
                                                    </span>
                                                ) : product.stock > 0 ? (
                                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                                        Low Stock ({product.stock})
                                                    </span>
                                                ) : (
                                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium font-mono bg-red-500/10 text-red-400 border border-red-500/20">
                                                        Depleted
                                                    </span>
                                                )}
                                            </td>

                                            {/* Column 5: Action Link to Mutation View */}
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <Link
                                                    href={`/admin/products/edit?id=${product.id}`}
                                                    className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-amber-400 transition-all text-[11px] font-medium"
                                                >
                                                    Modify Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12 text-zinc-500 font-medium">
                                            No products found in the database layer. Click "Provision New SKU" to begin.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}