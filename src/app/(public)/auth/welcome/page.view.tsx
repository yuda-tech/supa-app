"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2, Mail } from "lucide-react";

interface WelcomeClientProps {
  user: any | null;
}

type Status = "checking" | "not-logged-in" | "unverified" | "verified";

const WelcomePage = ({ user }: WelcomeClientProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    // Determine the correct status based on user data
    let nextStatus: Status = "checking";

    if (!user) nextStatus = "not-logged-in";
    else if (!user.email_confirmed_at) nextStatus = "unverified";
    else nextStatus = "verified";

    // Only update if it changed — prevents re-render loops
    setStatus((prev) => (prev !== nextStatus ? nextStatus : prev));
  }, [user]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4">
            {status === "checking" && (
              <Loader2 className="w-8 h-8 text-secondary animate-spin" />
            )}
            {status === "verified" && (
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
            )}
            {status === "unverified" && (
              <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center">
                <XCircle className="w-8 h-8 text-destructive" />
              </div>
            )}
            {status === "not-logged-in" && (
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-secondary" />
              </div>
            )}
          </div>
          <CardTitle className="text-2xl font-bold">
            {status === "checking" && "Verifying Email..."}
            {status === "verified" && "Email Verified!"}
            {status === "unverified" && "Verification Failed"}
            {status === "not-logged-in" && "Email Verification"}
          </CardTitle>
          <CardDescription>
            {status === "checking" &&
              "Please wait while we verify your email address"}
            {status === "verified" &&
              "You will be redirected to sign in shortly"}
            {status === "unverified" &&
              "There was a problem verifying your email"}
            {status === "not-logged-in" &&
              "Preview of the email verification page"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {status === "verified" && (
            <Button onClick={() => router.push("/signin")} className="w-full">
              Go to Sign In
            </Button>
          )}

          {status === "unverified" && (
            <div className="flex gap-2">
              <Button
                onClick={() => router.push("/signin")}
                variant="outline"
                className="flex-1"
              >
                Back to Sign In
              </Button>
              <Button
                onClick={() => window.location.reload()}
                className="flex-1"
              >
                Try Again
              </Button>
            </div>
          )}

          {status === "not-logged-in" && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground text-center">
                To see this page in action, sign up for an account and click the
                verification link in the email preview.
              </p>
              <Button
                onClick={() => router.push("/auth/login")}
                className="w-full"
              >
                Go to Sign In
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomePage;
