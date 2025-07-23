
"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const signupSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter."),
});

export default function SignupPage() {
  const { user, loading, signUpWithEmail } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [formError, setFormError] = useState('');

  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  useEffect(() => {
    if (!loading && user) {
      router.push("/");
    }
  }, [user, loading, router]);
  
  async function onSubmit(values: z.infer<typeof signupSchema>) {
    setFormError('');
    try {
      await signUpWithEmail(values.name, values.email, values.password);
      toast({
        title: "Pendaftaran Berhasil!",
        description: "Selamat datang! Akun Anda telah dibuat.",
      });
      router.push('/');
    } catch (error: any) {
        let errorMessage = "Terjadi kesalahan saat mendaftar. Silakan coba lagi.";
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = "Email ini sudah terdaftar. Silakan gunakan email lain atau masuk.";
        }
        setFormError(errorMessage);
        toast({
            variant: "destructive",
            title: "Gagal Mendaftar",
            description: errorMessage,
        });
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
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
          <CardTitle className="text-3xl font-headline">Buat Akun Baru</CardTitle>
          <CardDescription className="text-muted-foreground pt-2">Isi formulir untuk mendaftar.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 mt-4">
           <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
               <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Lengkap</FormLabel>
                    <FormControl>
                      <Input placeholder="Nama Anda" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="email@anda.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kata Sandi</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Minimal 6 karakter" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Daftar
              </Button>
            </form>
          </Form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Sudah punya akun?{' '}
            <Link href="/login" className="underline hover:text-primary">
              Masuk di sini
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
