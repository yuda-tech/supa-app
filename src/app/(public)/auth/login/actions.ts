'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createServerActionClient } from '@/utils/supabase/server-action'


function validatePassword(pw: string, confirm: string): string | null {
  if (pw.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(pw)) return "Password must include at least one uppercase letter.";
  if (!/[a-z]/.test(pw)) return "Password must include at least one lowercase letter.";
  if (!/[0-9]/.test(pw)) return "Password must include at least one number.";
  if (!/[^A-Za-z0-9]/.test(pw)) return "Password must include at least one symbol.";
  if (pw !== confirm) return "Passwords do not match.";
  return null;
}


export async function login(formData: FormData): Promise<void> {
  const supabase = await createServerActionClient();
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }
  console.log('Attempting login for:', data.email);
  const { error } = await supabase.auth.signInWithPassword(data)
  if (error) {
     console.error('Login error:', error);
     const msg = error.message || "Sign-in failed";
    const qs = new URLSearchParams({ error: msg});
    redirect(`/auth/login?${qs.toString()}`); // <-- send the message back to the page
  }
  console.log('Login successful for:', data.email);
  revalidatePath('/', 'layout')
  redirect('/overview')

}

export async function signup(formData: FormData): Promise<void> {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  const confirm = String(formData.get("confirm") ?? "");
  const next = String(formData.get("next") ?? "/overview");

  const pwError = validatePassword(password, confirm);
  if (pwError) {
    redirect(`/auth/login?${new URLSearchParams({ error: pwError, mode: "signup" })}`);
  }
  const supabase = await createServerActionClient();

  const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/welcome` } });

  if (error) {
    redirect(`/auth/login?${new URLSearchParams({ error: error.message, mode: "signup" })}`);
  }

  if (data?.user) {
    await supabase
      .from("profiles")
      .insert({ id: data.user.id, roles: ["user"], user_name: email, email: email })
      .select("id")
      .maybeSingle();
  }

  revalidatePath('/', 'layout')
  redirect('/overview')
}
