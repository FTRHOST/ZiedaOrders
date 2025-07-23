
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock } from "lucide-react";

const stores = [
  {
    name: "Zieda Orders - Jakarta Pusat",
    address: "Jl. Jend. Sudirman No. 1, Jakarta Pusat",
    phone: "021-123-4567",
    hours: "08:00 - 22:00",
    mapsLink: "https://maps.google.com"
  },
  {
    name: "Zieda Orders - Bandung",
    address: "Jl. Asia Afrika No. 8, Bandung",
    phone: "022-987-6543",
    hours: "08:00 - 22:00",
    mapsLink: "https://maps.google.com"
  },
  {
    name: "Zieda Orders - Surabaya",
    address: "Jl. Tunjungan No. 5, Surabaya",
    phone: "031-456-7890",
    hours: "09:00 - 21:00",
    mapsLink: "https://maps.google.com"
  },
  {
    name: "Zieda Orders - Yogyakarta",
    address: "Jl. Malioboro No. 123, Yogyakarta",
    phone: "0274-111-2222",
    hours: "09:00 - 21:00",
    mapsLink: "https://maps.google.com"
  },
];

export default function StoresPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12" data-aos="fade-down">
        <h1 className="text-4xl font-headline font-bold">Lokasi Toko Kami</h1>
        <p className="text-lg text-muted-foreground mt-2">Temukan cabang Zieda Orders terdekat di kota Anda.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {stores.map((store, index) => (
          <Card key={index} className="flex flex-col" data-aos="fade-up" data-aos-delay={index * 100}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{store.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                <span>{store.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span>{store.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <span>{store.hours}</span>
              </div>
            </CardContent>
            <div className="p-6 pt-0">
               <Button className="w-full" asChild>
                <a href={store.mapsLink} target="_blank" rel="noopener noreferrer">
                    Lihat di Peta
                </a>
                </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
