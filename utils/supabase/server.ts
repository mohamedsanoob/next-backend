import { createServerClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const createClient = (cookieStore: any = null) => {
    return createServerClient(
        supabaseUrl!,
        supabaseKey!,
        {
            cookies: {
                getAll: () => {
                    if (!cookieStore || typeof cookieStore.getAll !== 'function') {
                        return []; // Returns an empty array safely for static caching
                    }
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    if (!cookieStore || typeof cookieStore.set !== 'function') {
                        return; // Bypasses cookie modifications safely on static layouts
                    }
                    try {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookieStore.set(name, value, options)
                        );
                    } catch (error) {
                        console.error("Error setting cookies:", error);
                    }
                },
            },
        },
    );
}