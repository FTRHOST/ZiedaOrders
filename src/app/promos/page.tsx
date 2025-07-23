
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tag, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

const promos = [
  {
    title: "Diskon Akhir Pekan",
    description: "Nikmati diskon 20% untuk semua jenis kue setiap hari Sabtu dan Minggu.",
    code: "WEEKEND20",
    expiry: "Setiap Akhir Pekan",
    image: "https://placehold.co/600x400.png",
    aiHint: "weekend sale cake"
  },
  {
    title: "Gratis Ongkir",
    description: "Dapatkan gratis ongkir untuk pemesanan di atas Rp 150.000 di area Jabodetabek.",
    code: "GRATISONGKIR",
    expiry: "31 Desember 2024",
    image: "https://placehold.co/600x400.png",
    aiHint: "free delivery"
  },
  {
    title: "Beli 1 Gratis 1 Roti",
    description: "Setiap pembelian satu roti tawar, dapatkan satu roti manis secara gratis. Berlaku setiap hari Rabu.",
    code: "RABURASA",
    expiry: "Setiap Hari Rabu",
    image: "https://placehold.co/600x400.png",
    aiHint: "buy one get one"
  },
  {
    title: "Diskon Pengguna Baru",
    description: "Dapatkan potongan Rp 25.000 untuk pesanan pertama Anda. Tanpa minimum pembelian!",
    code: "NEWUSER25",
    expiry: "Tidak Terbatas",
    image: "https://placehold.co/600x400.png",
    aiHint: "new user discount"
  },
];

export default function PromosPage() {
    const { toast } = useToast();

    const handleCopyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        toast({
            title: "Kode Disalin!",
            description: `Kode promo "${code}" telah disalin ke clipboard.`,
        });
    }

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12" data-aos="fade-down">
        <h1 className="text-4xl font-headline font-bold">Promosi & Penawaran Spesial</h1>
        <p className="text-lg text-muted-foreground mt-2">Manfaatkan penawaran terbaik dari kami.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {promos.map((promo, index) => (
          <Card key={index} className="flex flex-col" data-aos="fade-up" data-aos-delay={index * 100}>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <Badge variant="secondary" className="mb-2">{promo.code}</Badge>
                    <CardTitle className="font-headline text-2xl">{promo.title}</CardTitle>
                  </div>
                  <Tag className="h-8 w-8 text-primary" />
              </div>
              <CardDescription className="pt-2">{promo.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                <span>Berlaku hingga: {promo.expiry}</span>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between gap-2">
              <Button variant="outline" className="w-full" onClick={() => handleCopyCode(promo.code)}>Salin Kode</Button>
              <Button className="w-full" asChild>
                <Link href="/products">Gunakan</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
