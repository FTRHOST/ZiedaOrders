
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Plus } from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import Link from "next/link";

const packages = [
  {
    title: "Paket Ulang Tahun",
    price: "Mulai dari Rp 500.000",
    description: "Rayakan momen spesial dengan paket lengkap kue ulang tahun, dekorasi, dan makanan ringan.",
    features: ["Kue Ulang Tahun Custom", "20 Pcs Makanan Ringan", "Dekorasi Meja"],
    image: "https://placehold.co/600x400.png",
    aiHint: "birthday cake party"
  },
  {
    title: "Hampers Lebaran",
    price: "Mulai dari Rp 350.000",
    description: "Berbagi kebahagiaan di hari raya dengan hampers berisi kue kering dan hidangan spesial.",
    features: ["3 Toples Kue Kering", "1 Kotak Cokelat Praline", "Kartu Ucapan"],
    image: "https://placehold.co/600x400.png",
    aiHint: "eid gift basket"
  },
  {
    title: "Paket Rapat Kantor",
    price: "Mulai dari Rp 250.000",
    description: "Sediakan hidangan lezat untuk rapat Anda dengan pilihan roti, kue, dan minuman.",
    features: ["25 Pcs Roti Aneka Rasa", "Kopi & Teh", "Air Mineral"],
    image: "https://placehold.co/600x400.png",
    aiHint: "meeting coffee break"
  },
  {
    title: "Hampers Natal",
    price: "Mulai dari Rp 400.000",
    description: "Hadiahkan kehangatan Natal dengan bingkisan kue jahe, cokelat panas, dan permen.",
    features: ["Gingerbread Cookies", "Hot Chocolate Mix", "Candy Canes"],
    image: "https://placehold.co/600x400.png",
    aiHint: "christmas gift basket"
  },
];

export default function PackagesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12" data-aos="fade-down">
        <h1 className="text-4xl font-headline font-bold">Paket & Hampers Spesial</h1>
        <p className="text-lg text-muted-foreground mt-2">Pilihan terbaik untuk setiap momen berharga Anda.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {packages.map((pkg, index) => (
          <Card key={index} className="flex flex-col overflow-hidden" data-aos="fade-up" data-aos-delay={index * 100}>
            <div className="relative aspect-[16/9] w-full">
                <ImageWithSkeleton src={pkg.image} alt={pkg.title} data-ai-hint={pkg.aiHint} className="object-cover" />
            </div>
            <CardHeader>
              <CardTitle className="font-headline">{pkg.title}</CardTitle>
              <CardDescription>{pkg.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="font-bold text-lg text-primary mb-4">{pkg.price}</p>
              <ul className="space-y-2">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href="/contact">
                    <Plus className="mr-2 h-4 w-4" /> Pesan Sekarang
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
