import { deleteUser } from "@/app/users/actions"; // Assuming logoutUser is exported here
import Button from "@/app/components/Button";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { logoutAction } from "../auth/action";

export default async function Users() {

    const supabase = createClient({} as any);

    const { data: users, error } = await supabase.from("users").select("*");

    const currentUser = await getCurrentUser();
    console.log("Current user:", currentUser);
    const isAdmin = currentUser?.role === "admin";

    if (error) {
        console.error("Error fetching users:", error);
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 antialiased text-zinc-200">
                <div className="p-6 rounded-2xl bg-red-950/20 border border-red-900/50 backdrop-blur-md max-w-sm text-center">
                    <span className="text-xl">⚠️</span>
                    <p className="text-sm font-medium text-red-400 mt-2">Error loading directory profiles.</p>
                </div>
            </div>
        );
    }

    // Empty State View
    if (!users || users.length === 0) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 antialiased text-zinc-200">
                <div className="w-full max-w-md p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl text-center space-y-6">
                    <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mx-auto shadow-inner text-zinc-500">
                        👥
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-xl font-bold tracking-tight text-zinc-100">Identity Directory</h1>
                        <p className="text-xs text-zinc-500">No active system records discovered.</p>
                    </div>
                    <Link
                        href="/users/add-new"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] transition-all duration-200"
                    >
                        <span>Provision First User</span>
                        <span>+</span>
                    </Link>
                </div>
            </div>
        );
    }

    // Populate Active Dashboard List
    return (
        <div className="min-h-screen w-full bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            {/* Ambient Lighting Background */}
            <div className="absolute top-12 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[130px] pointer-events-none" />

            <div className="w-full max-w-3xl mx-auto space-y-6 relative">

                {/* Upper Utility Piece: Status & Logout */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">System Active</span>
                    </div>

                    <div className="flex items-center gap-4">
                        {currentUser && (
                            <span className="text-xs text-zinc-400 hidden sm:inline">
                                Signed in as <strong className="text-zinc-300 font-medium">{currentUser.name || currentUser.email}</strong>
                            </span>
                        )}
                        {currentUser && <div className="h-4 w-1px bg-zinc-800 hidden sm:block" />}

                        {/* Server-Action Driven Logout Option */}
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

                {/* Header Module */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            System Directory
                        </h1>
                        <p className="text-xs text-zinc-500 mt-0.5">
                            Managing {users.length} active global identities
                        </p>
                    </div>
                    {isAdmin && (
                        <Link
                            href="/users/add-new"
                            className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] shadow-md shadow-white/5 transition-all duration-200"
                        >
                            <span>Add User</span>
                            <span className="text-zinc-400 group-hover:translate-x-0.5 transition-transform duration-150">+</span>
                        </Link>
                    )}
                </div>

                {/* User Record Table/Grid */}
                <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-xl overflow-hidden shadow-2xl">
                    <div className="divide-y divide-zinc-900">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="group flex items-center justify-between gap-4 p-5 hover:bg-zinc-900/30 transition-all duration-200"
                            >
                                {/* Left Side: User Identity Graphics */}
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-zinc-800 to-zinc-900 border border-zinc-700/40 flex items-center justify-center font-bold text-xs tracking-wider text-zinc-300 shadow-inner shrink-0 group-hover:border-indigo-500/30 transition-colors">
                                        {user.name ? user.name.substring(0, 2).toUpperCase() : "U"}
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="font-semibold text-sm text-zinc-100 truncate group-hover:text-white transition-colors">
                                            {user.name}
                                        </span>
                                        {user.email && (
                                            <span className="text-xs text-zinc-500 truncate mt-0.5">
                                                {user.email}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Right Side: Interaction Toolkits */}
                                {isAdmin && (
                                    <div className="flex items-center gap-3 shrink-0">
                                        <Link
                                            href={`/users/edit?id=${user.id}`}
                                            className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-100 transition-all"
                                        >
                                            Edit
                                        </Link>

                                        {/* Sub-component Injection Wrapper */}
                                        <div className="[&>button]:px-3 [&>button]:py-1.5 [&>button]:rounded-lg [&>button]:text-xs [&>button]:font-medium [&>button]:bg-zinc-950 [&>button]:border [&>button]:border-red-950/40 [&>button]:text-red-400 [&>button]:hover:bg-red-950/20 [&>button]:hover:border-red-900/60 [&>button]:transition-all">
                                            <Button action={deleteUser.bind(null, user.id)}>
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}