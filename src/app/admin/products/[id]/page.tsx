
"use client";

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
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { Product } from "@/context/cart-provider";

const productSchema = z.object({
  name: z.string().min(2, "Nama produk minimal 2 karakter."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
  price: z.coerce.number().min(0, "Harga tidak boleh negatif."),
  category: z.enum(['Roti', 'Kue', 'Pastri'], { required_error: "Kategori wajib diisi." }),
  image: z.string().url("URL gambar tidak valid.").min(1, "URL Gambar wajib diisi."),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function ProductFormPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [loadingInitial, setLoadingInitial] = useState(false);

  const isEditMode = params.id !== "new";
  const pageTitle = isEditMode ? "Edit Produk" : "Tambah Produk Baru";
  const pageDescription = isEditMode ? "Ubah detail produk yang sudah ada." : "Tambahkan produk baru ke dalam katalog.";
  const buttonText = isEditMode ? "Simpan Perubahan" : "Tambah Produk";

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      image: "",
    },
  });

  useEffect(() => {
    if (isEditMode) {
      setLoadingInitial(true);
      const fetchProduct = async () => {
        try {
          const docRef = doc(db, "products", params.id as string);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const productData = docSnap.data() as Product;
            form.reset(productData);
          } else {
            toast({
              variant: "destructive",
              title: "Produk tidak ditemukan",
            });
            router.push("/admin/products");
          }
        } catch (error) {
          console.error("Error fetching product:", error);
           toast({
              variant: "destructive",
              title: "Gagal memuat produk",
            });
        } finally {
          setLoadingInitial(false);
        }
      };
      fetchProduct();
    }
  }, [isEditMode, params.id, router, toast, form]);

  async function onSubmit(values: ProductFormValues) {
    setLoading(true);
    try {
      if (isEditMode) {
        // Update existing product
        const productRef = doc(db, "products", params.id as string);
        await setDoc(productRef, values, { merge: true });
        toast({
          title: "Sukses!",
          description: "Produk berhasil diperbarui.",
        });
      } else {
        // Create new product
        const newProductRef = collection(db, "products");
        await addDoc(newProductRef, values);
        toast({
          title: "Sukses!",
          description: "Produk baru berhasil ditambahkan.",
        });
      }
      router.push("/admin/products");
    } catch (error) {
      console.error("Error saving product:", error);
      toast({
        variant: "destructive",
        title: "Gagal!",
        description: "Gagal menyimpan produk. Silakan coba lagi.",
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
              <CardTitle>{pageTitle}</CardTitle>
              <CardDescription>{pageDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Produk</FormLabel>
                    <FormControl>
                      <Input placeholder="Contoh: Roti Cokelat" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Deskripsi singkat produk..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Harga</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="Contoh: 15000" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Kategori</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih kategori produk" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Roti">Roti</SelectItem>
                                <SelectItem value="Kue">Kue</SelectItem>
                                <SelectItem value="Pastri">Pastri</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
              </div>
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL Gambar</FormLabel>
                    <FormControl>
                      <Input placeholder="https://placehold.co/600x400.png" {...field} />
                    </FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />
              {/* Note: In a real app, you'd have a file upload component here */}
              <div className="flex justify-end gap-2">
                <Button variant="outline" type="button" onClick={() => router.back()}>Batal</Button>
                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {buttonText}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
}
