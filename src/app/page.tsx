
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/context/cart-provider";
import Link from 'next/link';

const breads: Product[] = [
  { id: '1', name: 'Roti Tawar Gandum', price: 25000, image: 'https://placehold.co/600x400.png', description: 'Roti tawar gandum utuh yang sehat dan lezat.', category: 'Roti' },
  { id: '2', name: 'Baguette Klasik', price: 20000, image: 'https://placehold.co/600x400.png', description: 'Baguette renyah dengan resep asli Perancis.', category: 'Roti' },
  { id: '3', name: 'Roti Sobek Cokelat', price: 35000, image: 'https://placehold.co/600x400.png', description: 'Roti sobek lembut dengan isian cokelat melimpah.', category: 'Roti' },
  { id: '4', name: 'Sourdough Loaf', price: 45000, image: 'https://placehold.co/600x400.png', description: 'Roti sourdough artisan dengan tekstur kenyal.', category: 'Roti' },
];

const cakes: Product[] = [
  { id: '5', name: 'Black Forest Cake', price: 250000, image: 'https://placehold.co/600x400.png', description: 'Kue klasik dengan lapisan krim, cokelat, dan ceri.', category: 'Kue' },
  { id: '6', name: 'Red Velvet Cake', price: 275000, image: 'https://placehold.co/600x400.png', description: 'Kue red velvet dengan frosting cream cheese yang lembut.', category: 'Kue' },
  { id: '7', name: 'Cheesecake Lumer', price: 85000, image: 'https://placehold.co/600x400.png', description: 'Cheesecake panggang dengan topping blueberry.', category: 'Kue' },
  { id: '8', name: 'Tiramisu', price: 95000, image: 'https://placehold.co/600x400.png', description: 'Dessert kopi khas Italia yang memanjakan lidah.', category: 'Kue' },
];

const pastries: Product[] = [
  { id: '9', name: 'Croissant Mentega', price: 18000, image: 'https://placehold.co/600x400.png', description: 'Croissant renyah dan beraroma mentega asli.', category: 'Pastri' },
  { id: '10', name: 'Pain au Chocolat', price: 22000, image: 'https://placehold.co/600x400.png', description: 'Pastri cokelat klasik yang disukai semua orang.', category: 'Pastri' },
  { id: '11', name: 'Danish Kismis', price: 20000, image: 'https://placehold.co/600x400.png', description: 'Pastri danish manis dengan isian kismis.', category: 'Pastri' },
  { id: '12', name: 'Éclair Cokelat', price: 25000, image: 'https://placehold.co/600x400.png', description: 'Éclair dengan isian vla cokelat dan lapisan ganache.', category: 'Pastri' },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4">
      <section className="text-center py-20">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-4">Selamat Datang di Zieda Bakery</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Nikmati kelezatan roti, kue, dan pastri segar yang dibuat dengan cinta setiap hari.
        </p>
        <Button size="lg" asChild>
          <Link href="#catalog">Jelajahi Menu</Link>
        </Button>
      </section>

      <section id="catalog" className="py-12">
        <h2 className="font-headline text-4xl font-bold text-center mb-10">Katalog Produk</h2>
        <Tabs defaultValue="bread" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:w-1/2 mx-auto">
            <TabsTrigger value="bread">Roti</TabsTrigger>
            <TabsTrigger value="cakes">Kue</TabsTrigger>
            <TabsTrigger value="pastries">Pastri</TabsTrigger>
          </TabsList>
          <TabsContent value="bread">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
              {breads.map(product => (
                <ProductCard key={product.id} product={product} data-ai-hint="bread loaf" />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="cakes">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
              {cakes.map(product => (
                <ProductCard key={product.id} product={product} data-ai-hint="cake dessert" />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="pastries">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
              {pastries.map(product => (
                <ProductCard key={product.id} product={product} data-ai-hint="pastry croissant" />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
