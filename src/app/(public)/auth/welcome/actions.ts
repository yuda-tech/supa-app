'use server'
import { createClient } from "@/utils/supabase/server";

export const checkUser = async () => {
      const supabase = await createClient();
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        return { user: null, error: error?.message || "No user" };
      }

      return { user: data.user };
    }