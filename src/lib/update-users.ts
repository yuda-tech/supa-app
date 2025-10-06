"use server";

import type {User} from './types'
import { createClient } from "@/utils/supabase/server";

export type UpdateUserPayload = {
  id: string;
  first_name?: string | null;
  last_name?: string | null;
  user_name?: string | null;   // if you keep it
  email?: string | null;
  phone?: string | null;
  roles?: string[] | null;    // admin can set; omit otherwise
};

export async function updateUser(u: UpdateUserPayload) {

  const supabase = await createClient();
  const { data, error } = await supabase
  .from('profiles')
  .update({
      first_name: u.first_name ?? null,
      last_name:  u.last_name ?? null,
      user_name:  u.user_name ?? null,
      email:      u.email    ?? null,
      phone_number:      u.phone ?? null,
      roles:      u.roles    ?? null,
    })
  .eq('id', u.id)
  .select()

  if(error){
    throw new Error("Update user Failure:" + error.message);
  }

  return data as User[];
}