
"use client";

import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";
import { Sandwich, Cake, Gift, MapPin, Tag, CalendarCheck, Star, Mail, Loader2 } from 'lucide-react';
import * as React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { ImageWithSkeleton } from '@/components/image-with-skeleton';
import { db } from '@/lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const features = [
  { name: 'Produk', icon: Sandwich, color: 'text-primary', href: '/products' },
  { name: 'Paket', icon: Cake, color: 'text-primary', href: '/packages' },
  { name: 'Promo', icon: Tag, color: 'text-primary', href: '/promos' },
  { name: 'Reservasi', icon: CalendarCheck, color: 'text-primary', href: '/reservations' },
  { name: 'Lokasi', icon: MapPin, color: 'text-primary', href: '/stores' },
  { name: 'Testimoni', icon: Star, color: 'text-primary', href: '/testimonials' },
  { name: 'Kontak', icon: Mail, color: 'text-primary', href: '/contact' },
  { name: 'Hampers', icon: Gift, color: 'text-primary', href: '/packages' },
];

interface HeroContent {
    title: string;
    subtitle: string;
    images: { url: string; alt: string }[];
}

export default function Home() {
  const { user } = useAuth();
  const [heroContent, setHeroContent] = React.useState<HeroContent | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const docRef = doc(db, "siteContent", "homePage");
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
            setHeroContent(docSnap.data().hero as HeroContent);
        } else {
            // Fallback content if nothing in db
            setHeroContent({
                title: "Selamat Datang di Zieda Orders!",
                subtitle: "Pesan roti dan kue favorit Anda dengan mudah.",
                images: [{ url: "https://placehold.co/1600x900.png", alt: "bakery shop" }]
            });
        }
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const renderHeroSection = () => {
      if (loading) {
          return (
              <div className="relative h-64 md:h-80 w-full flex items-center justify-center bg-muted">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
          )
      }

      if (!heroContent) {
          return null; // or a fallback component
      }

      const welcomeTitle = user ? `Selamat Datang, ${user.displayName?.split(' ')[0] || 'Pelanggan'}!` : heroContent.title;

      return (
          <section className="relative h-64 md:h-80 w-full" data-aos="fade-in">
              <div className="absolute inset-0 z-0">
                  {heroContent.images.length > 1 ? (
                       <Carousel className="w-full h-full" opts={{ loop: true }} plugins={[
                          // Add autoplay plugin if needed
                       ]}>
                          <CarouselContent>
                              {heroContent.images.map((image, index) => (
                                  <CarouselItem key={index}>
                                      <div className="w-full h-64 md:h-80 relative">
                                          <ImageWithSkeleton
                                              src={image.url}
                                              alt={image.alt}
                                              className="object-cover"
                                              priority={index === 0}
                                          />
                                      </div>
                                  </CarouselItem>
                              ))}
                          </CarouselContent>
                           {/* Add controls if desired */}
                          {/* <CarouselPrevious className="left-4" />
                          <CarouselNext className="right-4" /> */}
                      </Carousel>
                  ) : (
                      <ImageWithSkeleton
                          src={heroContent.images[0]?.url || "https://placehold.co/1600x900.png"}
                          alt={heroContent.images[0]?.alt || "bakery shop"}
                          className="object-cover"
                          data-ai-hint="bakery shop"
                          priority
                      />
                  )}
                  <div className="absolute inset-0 bg-black/50"></div>
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                  <h1 className="text-4xl md:text-5xl font-bold font-headline" data-aos="fade-down">
                      {welcomeTitle}
                  </h1>
                  <p className="mt-4 text-lg md:text-xl max-w-2xl" data-aos="fade-up" data-aos-delay="200">
                      {heroContent.subtitle}
                  </p>
              </div>
          </section>
      )
  }
  
  return (
    <div className="pb-8">
      {renderHeroSection()}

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
