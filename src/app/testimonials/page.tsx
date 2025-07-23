
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad",
    avatar: "https://placehold.co/100x100.png",
    fallback: "A",
    title: "Sangat Memuaskan!",
    text: "Kue ulang tahunnya enak sekali, anak saya suka. Pelayanannya juga ramah dan cepat. Pasti akan pesan lagi di sini!",
    rating: 5,
  },
  {
    name: "Bunga Citra",
    avatar: "https://placehold.co/100x100.png",
    fallback: "BC",
    title: "Roti Terbaik di Kota",
    text: "Sourdough-nya benar-benar otentik. Teksturnya pas dan rasanya kaya. Cocok untuk sarapan sehat setiap hari.",
    rating: 5,
  },
  {
    name: "Charles",
    avatar: "https://placehold.co/100x100.png",
    fallback: "C",
    title: "Hampersnya Cantik",
    text: "Pesan hampers untuk rekan kerja, isinya lengkap dan kemasannya elegan. Semuanya suka. Terima kasih Zieda Orders!",
    rating: 4,
  },
   {
    name: "Dewi",
    avatar: "https://placehold.co/100x100.png",
    fallback: "D",
    title: "Tempat Nongkrong Favorit",
    text: "Selain rotinya enak, tempatnya juga nyaman buat kerja atau kumpul bareng teman. Kopinya juga mantap!",
    rating: 5,
  },
];

const Rating = ({ count }: { count: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < count ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
        }`}
      />
    ))}
  </div>
);

export default function TestimonialsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12" data-aos="fade-down">
        <h1 className="text-4xl font-headline font-bold">Apa Kata Mereka?</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Kisah dan ulasan tulus dari para pelanggan setia kami.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} data-aos="fade-up" data-aos-delay={index * 100}>
            <CardContent className="p-6">
                <div className="flex items-center mb-4">
                    <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                        <h3 className="font-bold text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                    <Rating count={testimonial.rating} />
                </div>
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
