import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { cache } from "react";

// 🌟 THE BILLING SHIELD: Caches this request during a page render cycle
export const getCurrentUser = cache(async () => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: { user: authUser } } = await supabase.auth.getUser();

    if (!authUser) return null;

    const { data: user } = await supabase
        .from("users")
        .select("*")
        .eq("id", authUser.id)
        .single();

    return user;
});
