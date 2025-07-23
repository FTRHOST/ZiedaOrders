
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  User,
  Heart,
  MessageSquare,
  Loader2,
  LogIn,
} from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { updateProfile } from "firebase/auth";
import { useFavorites } from "@/hooks/use-favorite";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const profileSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  address: z.string().min(10, "Alamat minimal 10 karakter."),
  phone: z.string().min(10, "Nomor telepon tidak valid.").max(15),
});

interface UserProfile {
    name: string;
    address: string;
    phone: string;
}

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const { favorites } = useFavorites();
  const [loadingProfile, setLoadingProfile] = useState(true);

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      address: "",
      phone: "",
    },
  });

  useEffect(() => {
    async function fetchProfile() {
      if (user) {
        setLoadingProfile(true);
        const userDocRef = doc(db, "users", user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const profileData = userDoc.data() as UserProfile;
          form.reset({
              name: user.displayName || profileData.name || '',
              address: profileData.address || '',
              phone: profileData.phone || '',
          });
        } else {
            form.reset({
                name: user.displayName || '',
                address: '',
                phone: '',
            })
        }
        setLoadingProfile(false);
      }
    }
    if (!authLoading) {
        fetchProfile();
    }
  }, [user, form, authLoading]);

  async function onSubmit(values: z.infer<typeof profileSchema>) {
    if (!user) return;

    try {
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { 
        address: values.address,
        phone: values.phone,
        name: values.name
       }, { merge: true });

      if (user.displayName !== values.name) {
          await updateProfile(user, { displayName: values.name });
      }

      toast({
        title: "Profil Diperbarui",
        description: "Informasi profil Anda berhasil disimpan.",
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        variant: "destructive",
        title: "Gagal Memperbarui Profil",
        description: "Terjadi kesalahan. Silakan coba lagi.",
      });
    }
  }

  if (authLoading || loadingProfile) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-15rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <LogIn className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-6 text-4xl font-headline font-bold">Akses Ditolak</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Silakan masuk untuk melihat halaman profil Anda.
        </p>
        <Button asChild className="mt-6">
          <Link href="/login">Masuk</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">
        Pengaturan Profil
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <User className="h-6 w-6" /> Informasi Akun
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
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
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nomor Telepon</FormLabel>
                        <FormControl>
                          <Input placeholder="Nomor telepon aktif" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Alamat Pengiriman</FormLabel>
                        <FormControl>
                          <Input placeholder="Alamat lengkap Anda" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Simpan Perubahan
              </Button>
            </form>
          </Form>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Heart className="h-6 w-6" /> Favorit Saya
              </CardTitle>
            </CardHeader>
            <CardContent>
              {favorites.length > 0 ? (
                <>
                  <p className="text-muted-foreground mb-4">
                    Anda memiliki {favorites.length} item favorit.
                  </p>
                  <Button asChild variant="secondary" className="w-full">
                    <Link href="/products">Lihat Semua Favorit</Link>
                  </Button>
                </>
              ) : (
                <p className="text-muted-foreground">
                  Anda belum punya item favorit.
                </p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <MessageSquare className="h-6 w-6" /> Butuh Bantuan?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Hubungi tim kami jika Anda memiliki pertanyaan.
              </p>
              <Button asChild className="w-full">
                <Link href="/contact">Hubungi Customer Service</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
