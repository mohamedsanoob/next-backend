'use server';

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function createUser(formData: FormData) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const role = formData.get('role') as string;

    try {
        const { error } = await supabase.from("users").insert([{ name, email, role }]);
        if (error) {
            console.log(error, 'errr');
            throw new Error("Failed to create user");
        }
    } catch (error) {
        console.error("Error creating user:", error);
        throw new Error("Failed to create user");
    }
    revalidatePath('/users');
    return "User created successfully";
}

export async function editUser(id: number, formData: FormData) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    try {
        const { error } = await supabase.from("users").update({ name, email }).eq("id", id);
        if (error) {
            throw new Error("Failed to edit user");
        }
    } catch (error) {
        console.error("Error editing user:", error);
        throw new Error("Failed to edit user");
    }
    revalidatePath('/users');
    redirect('/users');
}

export async function deleteUser(id: string) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = await supabase.from("users").delete().eq("id", id);

    if (error) {
        console.error("Error deleting user:", error);
        throw new Error("Failed to delete user");
    } else {
        console.log(`User with ID ${id} deleted successfully.`);
    }
    revalidatePath('/users');
}