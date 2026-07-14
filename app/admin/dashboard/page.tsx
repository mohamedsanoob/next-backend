import { logoutAction } from "@/app/auth/action";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminEcommerceDashboard() {
    const currentUser = await getCurrentUser();
    
    // Security Guard: Check authentication and strict admin privileges
    if (!currentUser || currentUser.role !== "admin") {
        redirect("/dashboard"); // Bounce non-admins to standard user portal
    }

    const supabase = createClient({} as any);
    
    // Aggregating live store database metrics
    const { count: totalProducts } = await supabase
        .from("products")
        .select("*", { count: 'exact', head: true });

    const { data: recentSales } = await supabase
        .from("orders")
        .select("id, user_email, total_amount, status, created_at")
        .order("created_at", { ascending: false })
        .limit(3);

    return (
        <div className="min-h-screen w-full bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            {/* Ambient Analytical Glow */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-125 h-125 bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none" />

            <div className="w-full max-w-4xl mx-auto space-y-6 relative">
                
                {/* Upper Management Ribbon */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">Root Terminal</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-xs text-zinc-400 hidden sm:inline">
                            Operator: <strong className="text-zinc-300 font-medium">Administrator</strong>
                        </span>
                        <div className="h-4 w-px bg-zinc-800 hidden sm:block" />
                        
                        <form action={logoutAction}>
                            <button 
                                type="submit" 
                                className="text-xs font-medium text-zinc-400 hover:text-red-400 transition-colors duration-200 cursor-pointer"
                            >
                                Log out
                            </button>
                        </form>
                    </div>
                </div>

                {/* Administrative Control Hub Banner */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/40 to-zinc-900/10 border border-zinc-800/80 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-6">
                    <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-400 px-2.5 py-1 bg-indigo-500/10 rounded-md border border-indigo-500/20">
                            Enterprise Overview
                        </span>
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mt-2">
                            Storefront Commerce Engine
                        </h1>
                        <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
                            Monitor incoming financial transitions, manage systemic catalog deployments, and evaluate core volume indexes.
                        </p>
                    </div>
                    
                    <Link
                        href="/admin/products/add" // Your form file to insert users or create new administrative staff
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] transition-all duration-200 shrink-0 shadow-lg"
                    >
                        Provision New Product +
                    </Link>
                </div>

                {/* Bento Metrics Framework */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Bento Box 1: Core Sales Stream Matrix */}
                    <div className="md:col-span-2 p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-xl flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                            <h3 className="text-base font-semibold text-zinc-100">Live Transaction Dispatch</h3>
                            <p className="text-xs text-zinc-500">Real-time settlement data across the consumer storefront.</p>
                        </div>

                        <div className="divide-y divide-zinc-900/60 grow flex flex-col justify-center">
                            {recentSales && recentSales.length > 0 ? (
                                recentSales.map((sale: any) => (
                                    <div key={sale.id} className="flex items-center justify-between py-3 text-xs">
                                        <div className="flex flex-col min-w-0 pr-2">
                                            <span className="font-medium text-zinc-300 truncate">{sale.user_email}</span>
                                            <span className="text-[10px] text-zinc-500 font-mono">ID: #{sale.id.slice(0, 8)}</span>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <span className="font-semibold text-zinc-100 font-mono">${sale.total_amount}</span>
                                            <span className="block text-[9px] text-emerald-400 uppercase tracking-wider mt-0.5">
                                                {sale.status || 'Paid'}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-6 text-xs text-zinc-500">
                                    No transaction batches discovered in this cycle.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bento Box 2: Inventory Catalog Scope */}
                    <div className="p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-xl flex flex-col justify-between space-y-6">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Catalog Index</span>
                            <h3 className="text-base font-semibold text-zinc-100">Total Listed SKUs</h3>
                        </div>
                        <div>
                            <div className="text-4xl font-mono font-bold text-white tracking-tight">
                                {totalProducts || 0}
                            </div>
                            <p className="text-[10px] text-zinc-500 mt-1">
                                Active products deployed to store
                            </p>
                        </div>
                    </div>

                    {/* Bento Box 3: Extended System Navigation Shortcuts */}
                    <div className="md:col-span-3 p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/10 backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                                🔒
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-zinc-200">System Identity Verification Portal</h4>
                                <p className="text-xs text-zinc-500">Need to audit administrative user accounts or change credential classifications?</p>
                            </div>
                        </div>
                        <Link 
                            href="/users" // Connects straight back to your original system user directory component!
                            className="text-xs font-medium px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors shrink-0 text-zinc-300"
                        >
                            Open Directory Logs
                        </Link>
                    </div>

                </div>

            </div>
        </div>
    );
}