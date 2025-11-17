// roles allowed by your UI
export type Role = "admin" | "user" | "teacher" | "master";

export interface User {
  id: string;
  last_name: string;
  first_name: string;
  address: string;
  zip: string;
  city: string;
  country: string;
  email: string;
  roles: Role[];
  phone?: string;
  updated_at?: string;
}

export type UserOverviewProps = {
  initUsers: User[];
  authUser: User;
};

export type ProfileProps = {
  auth: User | null
}
