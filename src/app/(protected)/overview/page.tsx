import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "../../../components/navbar";
import { User as UserProps } from "../../../lib/types";
import { getProfile } from "../overview/action";
import UserDashboard from "../../../components/user/dashboard";

export default async function OverviewPage() {
  // const dataSource = process.env.NEXT_PUBLIC_DATA_SOURCE;
  // const supabase = await createClient();
  // const { data, error } = await supabase.auth.getUser();

  // if (error || !data?.user) redirect("/auth/login");

  // if (dataSource === "fixtures") {
  // } else {
  // }

  // const { data: profile } = await supabase
  //   .from("profiles")
  //   .select("id, first_name, last_name, email, phone_number, roles, updated_at")
  //   .eq("id", data.user.id)
  //   .single();

  const { profile } = await getProfile();

  const roles = Array.isArray(profile?.roles) ? profile!.roles : [];

  if (!profile) redirect("/auth/login");
  if (roles.includes("admin")) redirect("/admin");

  const user = {
    id: profile.id,
    first_name: profile.first_name,
    last_name: profile.last_name,
    address: profile.address,
    zip: profile.zip,
    city: profile.city,
    country: profile.country,
    email: profile.email,
    phone: profile.phone,
    roles: profile.roles,
    updated_at: profile.updated_at,
  };

  return (
    <main className="p-6 space-y-6">
      {/* <Navbar auth={{ authUser: user }} /> */}
      <UserDashboard auth={{ authUser: user }} />
    </main>
  );
}
