
"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/context/cart-provider";
import { Search, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export const allProducts: Product[] = [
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

type SortOption = 'populer' | 'harga-terendah' | 'harga-tertinggi' | 'nama-az' | 'nama-za';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('populer');
  const [tempCategory, setTempCategory] = useState(activeCategory);
  const [tempSortOption, setTempSortOption] = useState(sortOption);

  const applyFilters = () => {
    setActiveCategory(tempCategory);
    setSortOption(tempSortOption);
  };
  
  const filteredProducts = allProducts
    .filter(product => {
      const inCategory = activeCategory === 'Semua' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return inCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortOption) {
        case 'harga-terendah':
          return a.price - b.price;
        case 'harga-tertinggi':
          return b.price - a.price;
        case 'nama-az':
          return a.name.localeCompare(b.name);
        case 'nama-za':
          return b.name.localeCompare(a.name);
        default: // 'populer'
          return 0; 
      }
    });

  const getDynamicTitle = () => {
    if (searchTerm) {
      return `Hasil untuk "${searchTerm}"`;
    }
    if (activeCategory !== 'Semua') {
      return `Kategori: ${activeCategory}`;
    }
    if (sortOption === 'harga-terendah') {
        return 'Harga Terendah';
    }
    if (sortOption === 'harga-tertinggi') {
        return 'Harga Tertinggi';
    }
     if (sortOption.startsWith('nama')) {
        return 'Diurutkan berdasarkan Nama';
    }
    return 'Produk Populer';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8" data-aos="fade-down">
        <h1 className="text-3xl font-bold text-foreground">Ayo Cari Roti Favoritmu!</h1>
        <p className="text-muted-foreground mt-1">Temukan kelezatan di setiap gigitan.</p>
      </header>

      <Sheet onOpenChange={(open) => { if (open) { setTempCategory(activeCategory); setTempSortOption(sortOption); } }}>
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
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0 bg-card">
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
          </SheetTrigger>
        </div>
        
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-center">Filter & Urutkan</SheetTitle>
          </SheetHeader>
          <div className="py-6 px-2 space-y-6">
            <div>
              <Label className="text-base font-semibold">Kategori</Label>
              <RadioGroup value={tempCategory} onValueChange={(val) => setTempCategory(val)} className="mt-3 space-y-2">
                {categories.map(category => (
                  <div key={category} className="flex items-center space-x-2">
                    <RadioGroupItem value={category} id={`cat-${category}`} />
                    <Label htmlFor={`cat-${category}`} className="font-normal">{category}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            <Separator />
            <div>
              <Label className="text-base font-semibold">Urutkan Berdasarkan</Label>
              <RadioGroup value={tempSortOption} onValueChange={(val) => setTempSortOption(val as SortOption)} className="mt-3 space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="populer" id="sort-populer" />
                  <Label htmlFor="sort-populer" className="font-normal">Populer</Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <RadioGroupItem value="harga-terendah" id="sort-harga-terendah" />
                  <Label htmlFor="sort-harga-terendah" className="font-normal">Harga Terendah</Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <RadioGroupItem value="harga-tertinggi" id="sort-harga-tertinggi" />
                  <Label htmlFor="sort-harga-tertinggi" className="font-normal">Harga Tertinggi</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="nama-az" id="sort-nama-az" />
                  <Label htmlFor="sort-nama-az" className="font-normal">Nama A-Z</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="nama-za" id="sort-nama-za" />
                  <Label htmlFor="sort-nama-za" className="font-normal">Nama Z-A</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          <SheetFooter>
            <SheetClose asChild>
              <Button onClick={applyFilters} className="w-full">Terapkan Filter</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      
      <div data-aos="fade-up" data-aos-delay="200">
        <h2 className="text-lg font-semibold mb-4">{getDynamicTitle()}</h2>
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
