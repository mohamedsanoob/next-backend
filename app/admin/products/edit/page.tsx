import { createClient } from "@/utils/supabase/server";
import { updateProduct } from "@/app/admin/products/actions";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";

interface EditProps {
    searchParams: Promise<{ id?: string }>;
}

export default async function EditProduct({ searchParams }: EditProps) {
    const { id } = await searchParams;
    if (!id) return notFound();

    // Pass the active cookie store header to your Supabase client safely inside the server environment
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    // Pull the active dataset details for the corresponding target key id
    const { data: product } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

    if (!product) return notFound();

    // Inline form processing wrapper execution block to capture form values dynamically on the server
    async function handleFormSubmit(formData: FormData) {
        "use server";
        
        const productId = formData.get("id") as string;
        const payload = {
            name: formData.get("name") as string,
            price: parseFloat(formData.get("price") as string) || 0,
            image_url: formData.get("image_url") as string || undefined,
            desc: formData.get("desc") as string || undefined,
        };

        await updateProduct(productId, payload);
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 px-4 py-12 antialiased selection:bg-indigo-500/30 text-zinc-200">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-xl relative space-y-6">

                {/* Upper Navigation Row */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md">
                    <Link
                        href="/admin/products"
                        className="group flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
                    >
                        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
                        Cancel changes
                    </Link>
                    <span className="text-[10px] font-mono tracking-wider text-amber-400 px-2 py-0.5 bg-amber-500/10 rounded border border-amber-500/20">
                        Editing ID: {product.id.slice(0, 8)}
                    </span>
                </div>

                {/* Update Context Node */}
                <div className="p-8 rounded-3xl bg-linear-to-b from-zinc-900/80 to-zinc-900/20 border border-zinc-800/80 backdrop-blur-xl shadow-2xl shadow-black/40">
                    <div className="mb-10 space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                            Mutate SKU Details
                        </h1>
                        <p className="text-sm text-zinc-500">Modify global parameters for the chosen database record line item.</p>
                    </div>

                    <form action={handleFormSubmit} className="space-y-8">
                        {/* Hidden Input key parameter tracking for the database function execution context */}
                        <input type="hidden" name="id" value={product.id} />

                        <div className="grid gap-6">

                            {/* Title Modification (Mapped input id/name to 'name') */}
                            <div className="relative group">
                                <input
                                    type="text" id="name" name="name" defaultValue={product.name} required placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all duration-300"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-amber-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-amber-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Product Name
                                </label>
                            </div>

                            {/* Price Modification */}
                            <div className="relative group">
                                <input
                                    type="number" id="price" name="price" step="0.01" defaultValue={product.price} required placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all duration-300"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-amber-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-amber-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Price ($ USD)
                                </label>
                            </div>

                            {/* Image Modification URL */}
                            <div className="relative group">
                                <input
                                    type="text" id="image_url" name="image_url" defaultValue={product.image_url || ""} placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all duration-300"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-amber-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-amber-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Asset Image URL (Optional)
                                </label>
                            </div>

                            {/* Description box field (Mapped input id/name to 'desc') */}
                            <div className="relative group">
                                <textarea
                                    id="desc" name="desc" rows={4} defaultValue={product.desc || ""} placeholder=" "
                                    className="peer w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 rounded-2xl text-zinc-100 placeholder-transparent focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all duration-300 resize-none"
                                />
                                <label className="absolute left-5 top-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-amber-400 peer-focus:bg-zinc-900 px-2 rounded peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-amber-400 peer-not-placeholder-shown:bg-zinc-900">
                                    Product Description
                                </label>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="w-full group relative flex items-center justify-center gap-3 px-6 py-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm rounded-2xl active:scale-[0.98] transition-all duration-300 shadow-lg shadow-amber-500/10 cursor-pointer"
                        >
                            <span>Commit Modifications</span>
                            <span className="text-zinc-900 group-hover:translate-x-1 transition-transform duration-200">→</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}