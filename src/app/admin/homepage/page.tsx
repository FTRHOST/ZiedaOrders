
"use client";

import { useForm, useFieldArray } from "react-hook-form";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, PlusCircle } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";

const imageSchema = z.object({
  url: z.string().url("URL gambar tidak valid.").min(1, "URL wajib diisi."),
  alt: z.string().min(1, "Teks alt wajib diisi."),
});

const homepageSchema = z.object({
  title: z.string().min(2, "Judul minimal 2 karakter."),
  subtitle: z.string().min(10, "Subjudul minimal 10 karakter."),
  images: z.array(imageSchema).min(1, "Minimal harus ada satu gambar."),
});

type HomepageFormValues = z.infer<typeof homepageSchema>;

export default function HomepageSettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [loadingInitial, setLoadingInitial] = useState(true);

  const form = useForm<HomepageFormValues>({
    resolver: zodResolver(homepageSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      images: [{ url: "", alt: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "images",
  });

  useEffect(() => {
    const fetchHomepageContent = async () => {
      try {
        const docRef = doc(db, "siteContent", "homePage");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data().hero as HomepageFormValues;
          form.reset(data);
        }
      } catch (error) {
        console.error("Error fetching homepage content:", error);
        toast({
          variant: "destructive",
          title: "Gagal memuat konten",
        });
      } finally {
        setLoadingInitial(false);
      }
    };
    fetchHomepageContent();
  }, [form, toast]);

  async function onSubmit(values: HomepageFormValues) {
    setLoading(true);
    try {
      const docRef = doc(db, "siteContent", "homePage");
      await setDoc(docRef, { hero: values }, { merge: true });
      toast({
        title: "Sukses!",
        description: "Konten halaman beranda berhasil diperbarui.",
      });
    } catch (error) {
      console.error("Error saving homepage content:", error);
      toast({
        variant: "destructive",
        title: "Gagal!",
        description: "Gagal menyimpan konten. Silakan coba lagi.",
      });
    } finally {
      setLoading(false);
    }
  }

  if (loadingInitial) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col py-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle>Pengaturan Halaman Beranda</CardTitle>
              <CardDescription>Atur tampilan banner, judul, dan subjudul pada halaman beranda.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Judul Utama</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Selamat Datang di Zieda Orders!" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subtitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subjudul</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Pesan roti dan kue favorit Anda dengan mudah." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-6">
                <FormLabel>Gambar Banner</FormLabel>
                {fields.map((field, index) => (
                  <Card key={field.id} className="p-4 relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name={`images.${index}.url`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>URL Gambar</FormLabel>
                            <FormControl>
                              <Input placeholder="https://placehold.co/1600x900.png" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`images.${index}.alt`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Teks Alt (Deskripsi)</FormLabel>
                            <FormControl>
                              <Input placeholder="Contoh: bakery shop" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </Card>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ url: "", alt: "" })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Tambah Gambar
                </Button>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Simpan Perubahan
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
}
