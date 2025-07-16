
"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Chrome } from "lucide-react";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

export default function LoginPage() {
  const { user, loading, signInWithGoogle, signInWithFacebook } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  if (user) {
    return null;
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-15rem)] bg-background p-4">
      <Card className="w-full max-w-sm mx-auto shadow-none border-none bg-transparent">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Masuk</CardTitle>
          <CardDescription className="text-muted-foreground pt-2">Gunakan akun sosial media Anda untuk melanjutkan</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 mt-4">
          <Button variant="outline" className="w-full h-12 text-base bg-card" onClick={signInWithGoogle}>
            <Chrome className="mr-2 h-5 w-5" />
            Masuk dengan Google
          </Button>
          <Button variant="outline" className="w-full h-12 text-base bg-card" onClick={signInWithFacebook}>
             <FacebookIcon className="mr-2 h-5 w-5" />
            Masuk dengan Facebook
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
