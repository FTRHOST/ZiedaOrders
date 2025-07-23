
"use client";

import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";
import { Sandwich, Cake, Gift, MapPin, Tag, CalendarCheck, Star, Mail } from 'lucide-react';
import * as React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { ImageWithSkeleton } from '@/components/image-with-skeleton';

const features = [
  { name: 'Produk', icon: Sandwich, color: 'text-primary', href: '/products' },
  { name: 'Paket', icon: Cake, color: 'text-primary', href: '/packages' },
  { name: 'Paket Hampers', icon: Gift, color: 'text-primary', href: '/packages' },
  { name: 'Toko Terdekat', icon: MapPin, color: 'text-primary', href: '/stores' },
  { name: 'Promo', icon: Tag, color: 'text-primary', href: '/promos' },
  { name: 'Reservasi', icon: CalendarCheck, color: 'text-primary', href: '/reservations' },
  { name: 'Testimoni', icon: Star, color: 'text-primary', href: '/testimonials' },
  { name: 'Kontak Kami', icon: Mail, color: 'text-primary', href: '/contact' },
];

export default function Home() {
  const { user } = useAuth();
  
  return (
    <div className="pb-8">

      <section className="relative h-64 md:h-80 w-full" data-aos="fade-in">
        <div className="absolute inset-0 z-0">
            <ImageWithSkeleton
                src="/background.png"
                alt="Zieda Orders shop background 1600x900"
                className="object-cover"
                data-ai-hint="bakery shop"
                priority
            />
            <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold font-headline" data-aos="fade-down">
                {user ? `Selamat Datang, ${user.displayName?.split(' ')[0] || 'Pelanggan'}!` : 'Selamat Datang di Zieda Orders!'}
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl" data-aos="fade-up" data-aos-delay="200">
                Pesan roti dan kue favorit Anda dengan mudah.
            </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-[-4rem] relative z-20">
        <Card className="p-6 bg-card" data-aos="fade-up">
            <CardContent className="p-0">
            <div className="grid grid-cols-4 gap-4 md:gap-8">
                {features.map((feature, index) => (
                <Link href={feature.href} key={feature.name}>
                    <div 
                    className="flex flex-col items-center justify-center gap-2 text-center group cursor-pointer"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    >
                    <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                        <feature.icon className={`h-8 w-8 ${feature.color}`} />
                    </div>
                    <p className="text-sm font-medium text-foreground">{feature.name}</p>
                    </div>
                </Link>
                ))}
            </div>
            </CardContent>
        </Card>
      </div>

      <section className="container mx-auto px-4 mt-12" data-aos="fade-in" data-aos-delay="200">
        <h2 className="text-2xl font-bold text-center mb-6">Produk Terlaris</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="flex flex-col" data-aos="fade-up" data-aos-delay="300">
              <div className="aspect-[4/3] bg-muted rounded-t-lg relative">
                <ImageWithSkeleton src="https://placehold.co/600x400.png" alt="Produk 1" className="rounded-t-lg" data-ai-hint="cake pastry" />
              </div>
              <CardContent className="p-4">
                  <h3 className="font-bold">Black Forest Cake</h3>
                  <p className="text-sm text-muted-foreground">Kue klasik Jerman yang lezat.</p>
              </CardContent>
           </Card>
           <Card className="flex flex-col" data-aos="fade-up" data-aos-delay="400">
              <div className="aspect-[4/3] bg-muted rounded-t-lg relative">
                 <ImageWithSkeleton src="https://placehold.co/600x400.png" alt="Produk 2" className="rounded-t-lg" data-ai-hint="sourdough bread" />
              </div>
              <CardContent className="p-4">
                  <h3 className="font-bold">Sourdough Loaf</h3>
                  <p className="text-sm text-muted-foreground">Roti sehat dengan rasa khas.</p>
              </CardContent>
           </Card>
           <Card className="flex flex-col" data-aos="fade-up" data-aos-delay="500">
              <div className="aspect-[4/3] bg-muted rounded-t-lg relative">
                 <ImageWithSkeleton src="https://placehold.co/600x400.png" alt="Produk 3" className="rounded-t-lg" data-ai-hint="croissant pastry" />
              </div>
              <CardContent className="p-4">
                  <h3 className="font-bold">Croissant Mentega</h3>
                  <p className="text-sm text-muted-foreground">Renyah di luar, lembut di dalam.</p>
              </CardContent>
           </Card>
        </div>
      </section>
    </div>
  );
}
