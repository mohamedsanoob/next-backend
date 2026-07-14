'use server'

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

// 1. REGISTER NEW USER
export async function signupAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string; // 🌟 Grab the name input from the form

  if (!email || !password || !name) {
    return { success: false, error: "All profile fields are required." };
  }

  try {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: 'http://localhost:3000/auth/callback',
        // 🌟 Passing user attributes here pipes them straight into your Postgres trigger!
        data: {
          name: name,
        }
      },
    });

    if (error) {
      console.error('Registration rejected:', error.message);
      return { success: false, error: error.message };
    }

    return {
      success: true,
      message: "Registration successful! Please check your email inbox to verify your account."
    };

  } catch (catchErr: any) {
    console.error("Fatal action error:", catchErr);
    return { success: false, error: "An unexpected error occurred." };
  }
}
// 2. LOGIN USER
export async function loginAction(formData: FormData) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  console.log(data, 'dtatata')
  if (error) {
    return { success: false, error: error.message }
  }
  const userId = data.user?.id

  // 2. Fetch the user's role from your public "users" table
  const { data: userRecord, error: profileError } = await supabase
    .from("users")
    .select("role")
    .eq("id", userId)
    .single()

  if (profileError || !userRecord) {
    console.error("Profile fetch failed:", profileError)
    // Fallback safe redirect if profile isn't found
    redirect('/dashboard')
  }

  // 3. Evaluate role context and route dynamically
  if (userRecord.role === "admin") {
    redirect('/admin/dashboard')
  } else {
    redirect('/dashboard')
  }
}

// 3. LOGOUT USER
export async function logoutAction() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  await supabase.auth.signOut()

  revalidatePath('/', 'layout')
  redirect('/')
}
