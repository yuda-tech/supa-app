import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User } from "lucide-react";
import type { User as UserProps } from "../../lib/types";
import { ProfileView } from "./profile-view";

type Props = { auth: { authUser: UserProps } };

const UserDashboard = ({ auth }: Props) => {
  const user = auth.authUser;
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>
                Welcome
                {user.first_name ? ` back, ${user.first_name}!` : "!"}!
              </CardTitle>
              <CardDescription>You are successfully signed in.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {user.first_name
                  ? `This is your dashboard, ${user.first_name}. You can now access all the features of your account.`
                  : "This is your dashboard. Please take a moment to complete your profile to help us personalize your experience."}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Please fill in your information to complete the registration
              </CardTitle>
              {/* <CardDescription> */}
              <ProfileView auth={{ authUser: user }} />
              {/* </CardDescription> */}
            </CardHeader>
            <CardContent></CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
