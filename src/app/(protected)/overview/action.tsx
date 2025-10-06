"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { User as UserProps } from "../../../lib/types";

export const getProfile = async () => {
  const dataSource = process.env.NEXT_PUBLIC_DATA_SOURCE;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (dataSource === "fixtures" && process.env.NODE_ENV === "development") {
    const fixture = await import("@/data/profileFixture.json");
    return { profile: fixture.default.profile };
  }

  if (error || !data?.user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, email, phone_number, roles, updated_at")
    .eq("id", data.user.id)
    .single();

  //   const roles = Array.isArray(profile?.roles) ? profile!.roles : [];

  //   if (!profile) redirect("/auth/login");
  //   if (roles.includes("admin")) redirect("/admin");

  return { profile };
};
