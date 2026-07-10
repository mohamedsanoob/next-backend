import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { editUser } from "../actions";

interface PageProps {
    searchParams: Promise<{ id?: string }>;
}

export default async function EditUserPage({ searchParams }: PageProps) {
    const { id } = await searchParams;

    if (!id) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 antialiased text-zinc-200">
                <div className="p-6 rounded-2xl bg-red-950/20 border border-red-900/50 backdrop-blur-md max-w-sm text-center">
                    <span className="text-xl">⚠️</span>
                    <p className="text-sm font-medium text-red-400 mt-2">Error: No user execution ID provided.</p>
                </div>
            </div>
        );
    }

    const supabase = createClient();
    
    const { data: userData, error } = await supabase
        .from("users")
        .select("id, name, email") 
        .eq("id", id)
        .single();

    console.log("Fetched user data:", userData);

    if (error || !userData) {
        console.error("Database mismatch error:", error);
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 antialiased text-zinc-200">
                <div className="p-6 rounded-2xl bg-red-950/20 border border-red-900/50 backdrop-blur-md max-w-sm text-center">
                    <span className="text-xl">⚠️</span>
                    <p className="text-sm font-medium text-red-400 mt-2">User workspace not found or connection failed.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200 relative">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="w-full max-w-xl relative space-y-6">
                
                {/* Upper Top Bar */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <Link 
                        href="/users" 
                        className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                    >
                        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">←</span> 
                        Back to platform directory
                    </Link>
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500">Edit Context</span>
                    </div>
                </div>

                {/* Main Card */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/80 to-zinc-900/20 border border-zinc-800/80 backdrop-blur-xl shadow-2xl shadow-black/40">
                    
                    <div className="mb-10 space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Modify Registry
                        </h1>
                        <p className="text-sm text-zinc-500">
                            Updating record parameters for identity node #{userData.id}.
                        </p>
                    </div>

                    <form action={editUser.bind(null, userData.id)} className="space-y-8">
                        <div className="grid gap-6">
                            
                            {/* Name Edit Input Block */}
                            <div className="relative group flex flex-col-reverse">
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    defaultValue={userData.name}
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label 
                                    htmlFor="name" 
                                    className="absolute left-5 text-xs text-indigo-400 bg-zinc-900 px-2 rounded -top-2.5 transition-all duration-300 pointer-events-none
                                    peer-focus:text-indigo-400"
                                >
                                    Full Name
                                </label>
                            </div>

                            {/* Email Edit Input Block */}
                            <div className="relative group flex flex-col-reverse">
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    defaultValue={userData.email || ""}
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300"
                                />
                                <label 
                                    htmlFor="email" 
                                    className="absolute left-5 text-xs text-indigo-400 bg-zinc-900 px-2 rounded -top-2.5 transition-all duration-300 pointer-events-none
                                    peer-focus:text-indigo-400"
                                >
                                    Email Address
                                </label>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="w-full group relative flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold text-sm bg-white text-zinc-950 hover:bg-zinc-100 active:scale-[0.98] shadow-lg shadow-white/5 transition-all duration-300 overflow-hidden"
                        >
                            <span>Commit Modification Changes</span>
                            <span className="text-zinc-400 group-hover:translate-x-1 transition-transform duration-200">→</span>
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}