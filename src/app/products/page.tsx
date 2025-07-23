
"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/context/cart-provider";
import { Search, SlidersHorizontal } from 'lucide-react';
import { cn } from "@/lib/utils";

const allProducts: Product[] = [
  { id: '1', name: 'Roti Tawar Gandum', price: 25000, image: 'https://placehold.co/600x400.png', description: 'Roti tawar gandum utuh yang sehat dan lezat.', category: 'Roti' },
  { id: '2', name: 'Baguette Klasik', price: 20000, image: 'https://placehold.co/600x400.png', description: 'Baguette renyah dengan resep asli Perancis.', category: 'Roti' },
  { id: '3', name: 'Roti Sobek Cokelat', price: 35000, image: 'https://placehold.co/600x400.png', description: 'Roti sobek lembut dengan isian cokelat melimpah.', category: 'Roti' },
  { id: '4', name: 'Sourdough Loaf', price: 45000, image: 'https://placehold.co/600x400.png', description: 'Roti sourdough artisan dengan tekstur kenyal.', category: 'Roti' },
  { id: '5', name: 'Black Forest Cake', price: 250000, image: 'https://placehold.co/600x400.png', description: 'Kue klasik dengan lapisan krim, cokelat, dan ceri.', category: 'Kue' },
  { id: '6', name: 'Red Velvet Cake', price: 275000, image: 'https://placehold.co/600x400.png', description: 'Kue red velvet dengan frosting cream cheese yang lembut.', category: 'Kue' },
  { id: '7', name: 'Cheesecake Lumer', price: 85000, image: 'https://placehold.co/600x400.png', description: 'Cheesecake panggang dengan topping blueberry.', category: 'Kue' },
  { id: '8', name: 'Tiramisu', price: 95000, image: 'https://placehold.co/600x400.png', description: 'Dessert kopi khas Italia yang memanjakan lidah.', category: 'Kue' },
  { id: '9', name: 'Croissant Mentega', price: 18000, image: 'https://placehold.co/600x400.png', description: 'Croissant renyah dan beraroma mentega asli.', category: 'Pastri' },
  { id: '10', name: 'Pain au Chocolat', price: 22000, image: 'https://placehold.co/600x400.png', description: 'Pastri cokelat klasik yang disukai semua orang.', category: 'Pastri' },
  { id: '11', name: 'Danish Kismis', price: 20000, image: 'https://placehold.co/600x400.png', description: 'Pastri danish manis dengan isian kismis.', category: 'Pastri' },
  { id: '12', name: 'Éclair Cokelat', price: 25000, image: 'https://placehold.co/600x400.png', description: 'Éclair dengan isian vla cokelat dan lapisan ganache.', category: 'Pastri' },
];

const categories = ['Semua', 'Roti', 'Kue', 'Pastri'];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = allProducts.filter(product => {
    const inCategory = activeCategory === 'Semua' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return inCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8" data-aos="fade-down">
        <h1 className="text-3xl font-bold text-foreground">Ayo Cari Roti Favoritmu!</h1>
        <p className="text-muted-foreground mt-1">Temukan kelezatan di setiap gigitan.</p>
      </header>

      <div className="flex gap-4 mb-6" data-aos="fade-up">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Cari produk..." 
            className="pl-10 h-12 bg-card"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0 bg-card">
          <SlidersHorizontal className="h-5 w-5" />
        </Button>
      </div>
      
      <div className="mb-8" data-aos="fade-up" data-aos-delay="100">
        <h2 className="text-lg font-semibold mb-3">Kategori</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {categories.map(category => (
            <Button 
              key={category} 
              variant={activeCategory === category ? 'default' : 'secondary'}
              className={cn(
                "rounded-full whitespace-nowrap",
                activeCategory === category ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted'
              )}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div data-aos="fade-up" data-aos-delay="200">
        <h2 className="text-lg font-semibold mb-4">Produk Populer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              data-ai-hint="food bakery"
              data-aos="zoom-in-up"
              data-aos-delay={index * 50}
            />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <p className="text-center text-muted-foreground mt-10" data-aos="fade-in">Oops! Produk tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}
