import { logoutAction } from "@/app/auth/action";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ClientEcommerceDashboard() {
    const currentUser = await getCurrentUser();

    // Route Protection: Redirect if unauthenticated
    if (!currentUser) {
        redirect("/login");
    }

    const supabase = createClient({} as any);

    // Fetch user's recent orders (mocking table reference for your e-commerce database)
    const { data: recentOrders } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", currentUser.id)
        .order("created_at", { ascending: false })
        .limit(3);

    return (
        <div className="min-h-screen w-full bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            {/* Soft Ambient Storefront Glow */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-125 h-125 bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[130px] pointer-events-none" />

            <div className="w-full max-w-4xl mx-auto space-y-6 relative">

                {/* Upper Utility Ribbon */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">Verified Buyer</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-xs text-zinc-400">
                            Logged in as: <strong className="text-zinc-300 font-medium">{currentUser.name || currentUser.email}</strong>
                        </span>
                        <div className="h-4 w-1px bg-zinc-800" />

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

                {/* E-commerce Welcome Hero Banner */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/40 to-zinc-900/10 border border-zinc-800/80 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-6">
                    <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-400 px-2.5 py-1 bg-indigo-500/10 rounded-md border border-indigo-500/20">
                            Member Privilege
                        </span>
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mt-2">
                            Welcome back, {currentUser.name?.split(" ")[0] || "Shopper"}
                        </h1>
                        <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
                            Track ongoing shipments, view invoice histories, or dive straight into exploring our latest catalog drops.
                        </p>
                    </div>

                    <Link
                        href="/products" // Redirect directly into your newly configured product list route
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] transition-all duration-200 shrink-0 shadow-lg shadow-white/5"
                    >
                        Browse Storefront →
                    </Link>
                </div>

                {/* Bento Matrix Framework */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Bento Box 1: Order Logistics Tracking Desk */}
                    <div className="md:col-span-2 p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-xl flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                            <h3 className="text-base font-semibold text-zinc-100">Recent Purchases</h3>
                            <p className="text-xs text-zinc-500">Status updates on your latest order payloads.</p>
                        </div>

                        <div className="divide-y divide-zinc-900/60 grow flex flex-col justify-center">
                            {recentOrders && recentOrders.length > 0 ? (
                                recentOrders.map((order: any) => (
                                    <div key={order.id} className="flex items-center justify-between py-3 text-xs">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-zinc-300">Order #{order.id.slice(0, 8)}</span>
                                            <span className="text-[10px] text-zinc-500">{new Date(order.created_at).toLocaleDateString()}</span>
                                        </div>
                                        <span className="px-2 py-0.5 bg-zinc-800 rounded text-amber-400 text-[10px] font-medium tracking-wide uppercase">
                                            {order.status || 'Processing'}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-6 text-xs text-zinc-500 space-y-2">
                                    <p>You haven't initiated any orders yet.</p>
                                    <Link href="/products" className="text-indigo-400 hover:underline block text-[11px]">
                                        Fill your cart with premium items →
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bento Box 2: Store Credit / Rewards Segment */}
                    <div className="p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-xl flex flex-col justify-between space-y-6">
                        <div className="space-y-1">
                            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Rewards Ledger</span>
                            <h3 className="text-base font-semibold text-zinc-100">Available Balance</h3>
                        </div>
                        <div>
                            <div className="text-4xl font-mono font-bold text-white tracking-tight">
                                $24.50
                            </div>
                            <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                                <span>✦</span> 120 loyalty tokens active
                            </p>
                        </div>
                    </div>

                    {/* Bento Box 3: Quick Settings / Profile Reference */}
                    <div className="md:col-span-3 p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/10 backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-400">
                                ⚙️
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-zinc-200">Account Dispatch Protocols</h4>
                                <p className="text-xs text-zinc-500">Need to mutate delivery destinations or manage connected billing options?</p>
                            </div>
                        </div>
                        <Link
                            href="/dashboard/settings"
                            className="text-xs font-medium px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors cursor-pointer text-zinc-300"
                        >
                            Edit Shipping Details
                        </Link>
                    </div>

                </div>

            </div>
        </div>
    );
}