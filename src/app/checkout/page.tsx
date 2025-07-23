
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { doc, setDoc, serverTimestamp, collection, addDoc, getDoc } from "firebase/firestore";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  address: z.string().min(10, "Alamat minimal 10 karakter."),
  phone: z.string().min(10, "Nomor telepon tidak valid.").max(15),
  cardNumber: z.string().length(16, "Nomor kartu harus 16 digit."),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Format MM/YY tidak valid."),
  cvc: z.string().length(3, "CVC harus 3 digit."),
});

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      address: "",
      phone: "",
      cardNumber: "",
      expiryDate: "",
      cvc: "",
    },
  });

  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Harap Masuk",
        description: "Anda harus masuk untuk melanjutkan ke checkout.",
        variant: "destructive"
      });
      router.push('/login');
    }
  }, [user, authLoading, router, toast]);

  useEffect(() => {
    async function fetchUserData() {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const userData = userDoc.data();
          form.setValue('name', user.displayName || userData.name || '');
          form.setValue('address', userData.address || '');
          form.setValue('phone', userData.phone || '');
        } else {
           form.setValue('name', user.displayName || '');
        }
      }
    }
    if(user) {
      fetchUserData();
    }
  }, [user, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) { // Double check, just in case
      toast({
        variant: "destructive",
        title: "Anda harus masuk untuk melanjutkan",
        description: "Silakan masuk untuk menyelesaikan pesanan Anda.",
      });
      router.push('/login');
      return;
    }

    try {
      // Create a unique order ID
      const orderId = `ORD-${Date.now()}-${user.uid.substring(0, 5)}`;
      
      const ordersCollectionRef = collection(db, 'users', user.uid, 'orders');
      const orderDocRef = doc(ordersCollectionRef, orderId);

      await setDoc(orderDocRef, {
        id: orderId,
        date: serverTimestamp(),
        status: 'Diproses',
        total: cartTotal,
        items: cartItems.map(item => ({ id: item.id, name: item.name, quantity: item.quantity, price: item.price, image: item.image })),
        shippingInfo: {
          name: values.name,
          address: values.address,
          phone: values.phone
        },
      });

      // Simpan/update info pengguna jika berbeda
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        name: values.name,
        address: values.address,
        phone: values.phone,
      }, { merge: true });

      toast({
        title: "Pembayaran Berhasil!",
        description: "Pesanan Anda sedang diproses. Terima kasih!",
      });
      clearCart();
      router.push("/orders");

    } catch (error) {
      console.error("Error creating order:", error);
      toast({
        variant: "destructive",
        title: "Gagal membuat pesanan",
        description: "Terjadi kesalahan saat menyimpan pesanan Anda. Silakan coba lagi.",
      });
    }
  }

  if (authLoading || !user) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-15rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    if (typeof window !== 'undefined') {
      router.push('/');
    }
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">Checkout</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader><CardTitle className="font-headline">Informasi Pengiriman</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Nama Lengkap</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem><FormLabel>Alamat Lengkap</FormLabel><FormControl><Input placeholder="Jl. Kenangan No. 123" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Nomor Telepon</FormLabel><FormControl><Input placeholder="081234567890" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="font-headline">Detail Pembayaran</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <FormField control={form.control} name="cardNumber" render={({ field }) => (
                  <FormItem><FormLabel>Nomor Kartu</FormLabel><FormControl><Input placeholder="•••• •••• •••• ••••" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="expiryDate" render={({ field }) => (
                    <FormItem><FormLabel>Tanggal Kadaluarsa</FormLabel><FormControl><Input placeholder="MM/YY" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="cvc" render={({ field }) => (
                    <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1">
            <Card className="sticky top-28">
              <CardHeader><CardTitle className="font-headline">Ringkasan Pesanan</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 relative">
                        <ImageWithSkeleton src={item.image} alt={item.name} className="rounded-md"/>
                      </div>
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p>Rp{(item.price * item.quantity).toLocaleString('id-ID')}</p>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span>Rp{cartTotal.toLocaleString('id-ID')}</span>
                </div>
              </CardContent>
              <CardFooter>
                 <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Bayar Sekarang
                 </Button>
              </CardFooter>
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
}
