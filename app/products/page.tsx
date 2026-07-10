import { deleteProduct, getProducts } from "./actions";
import Button from "../components/Button";

// Styled structural representation for your dataset items
interface Product {
    id: string | number;
    name: string;
    price: string | number;
}

export default async function Products() {
    const products: Product[] = await getProducts();

    return (
        <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 antialiased selection:bg-indigo-500/30">
            {/* Structural grid line pattern backdrops */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-position-[4rem_4rem] -z-20 pointer-events-none" />
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

            <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-16 relative">
                
                {/* Upper Bento Piece: Heading Segment */}
                <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md shadow-lg">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">
                                Inventory Node
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            System Products
                        </h1>
                    </div>
                    
                    <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-zinc-400 self-start sm:self-center">
                        Total Items: {products.length}
                    </div>
                </header>

                {/* Primary Data Grid Matrix */}
                <main>
                    {products.length === 0 ? (
                        <div className="text-center p-12 rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
                            <span className="text-xl">📦</span>
                            <p className="mt-2 text-sm text-zinc-500">No storage records discovered within this directory cluster.</p>
                        </div>
                    ) : (
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {products.map((product) => (
                                <li 
                                    key={product.id} 
                                    className="group relative flex flex-col justify-between gap-6 p-6 rounded-2xl bg-linear-to-b from-zinc-900/70 to-zinc-950/30 border border-zinc-800/60 backdrop-blur-xl transition-all duration-300 hover:border-zinc-700 hover:scale-[1.01] shadow-md shadow-black/20"
                                >
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="space-y-1">
                                            <span className="text-[10px] font-mono text-zinc-600 group-hover:text-indigo-400/60 transition-colors">
                                                ID: #{product.id}
                                            </span>
                                            <h3 className="text-base font-bold text-zinc-200 group-hover:text-white transition-colors">
                                                {product.name}
                                            </h3>
                                        </div>
                                        
                                        {/* Financial Value Tag */}
                                        <div className="text-sm font-semibold tracking-tight px-2.5 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800 text-zinc-300 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all duration-300">
                                            {typeof product.price === 'number' ? `$${product.price}` : product.price}
                                        </div>
                                    </div>

                                    {/* Action row with matching clean interactive button elements */}
                                    <div className="flex justify-end pt-3 border-t border-zinc-900/60">
                                        <Button 
                                            action={deleteProduct.bind(null, Number(product.id))}
                                            className="px-3.5 py-1.5 text-xs font-medium rounded-xl bg-red-950/20 text-red-400 border border-red-900/30 hover:bg-red-900/30 hover:text-red-300 active:scale-[0.97] transition-all duration-200"
                                        >
                                            Terminate Record
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </main>
            </div>
        </div>
    );
}