'use server';

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";



export async function createProduct(data: { name: string; description: string; price: number }) {
    console.log("Creating product with data:", data);
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    try {
        await supabase.from("products").insert(data);
        console.log("Product created successfully.");
    } catch (error) {
        console.error("Error creating product:", error);
    }
}

type UpdateProductPayload = {
    name?: string;
    price?: number;
    description?: string | null;
    image_url?: string | null;
};

export async function updateProduct(id: string, data: UpdateProductPayload) {
    console.log(`Executing database mutation payload on SKU ID: ${id}`, data);

    // 1. Core isolation inside the dynamic execution request scope
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    // 2. Build target payload map explicitly to prevent wiping data out with unwanted null values
    const updatePayload: Record<string, any> = {};

    if (data.name !== undefined) updatePayload.name = data.name;
    if (data.price !== undefined) updatePayload.price = Number(data.price);
    if (data.description !== undefined) updatePayload.description = data.description || null;
    if (data.image_url !== undefined) updatePayload.image_url = data.image_url || null;

    try {
        // 3. Perform mutation line match filter query update on PostgreSQL database table
        const { error } = await supabase
            .from("products")
            .update(updatePayload)
            .eq("id", id);

        if (error) {
            console.error(`Supabase update error on row entity (${id}):`, error.message);
            return { success: false, error: error.message };
        }

        console.log(`SKU ID ${id} parameters committed successfully.`);
    } catch (error) {
        console.error("Critical interruption during updating operation pipeline:", error);
        return { success: false, error: "Internal processing vault runtime crash" };
    }

    // 4. Invalidate structural layouts cache layers to pull fresh metrics
    revalidatePath("/admin/products");

    // 5. Break execution flow and push interface layout routing backwards
    redirect("/admin/products");
}