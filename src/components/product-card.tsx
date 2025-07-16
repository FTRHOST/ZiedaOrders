
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import type { Product } from "@/context/cart-provider";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Plus } from "lucide-react";

interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  product: Product;
}

export function ProductCard({ product, ...props }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Sukses!",
      description: `${product.name} telah ditambahkan ke keranjang.`,
    });
  };

  return (
    <Card className="flex items-center p-4 gap-4 rounded-xl shadow-sm hover:bg-muted transition-colors" {...props}>
      <div className="relative w-20 h-20 flex-shrink-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-lg"
          />
      </div>
      <CardContent className="flex-grow p-0">
        <h3 className="font-bold text-base text-foreground mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground">{product.category}</p>
        <p className="text-base font-bold text-primary mt-2">
          Rp{product.price.toLocaleString('id-ID')}
        </p>
      </CardContent>
      <Button onClick={handleAddToCart} size="icon" className="rounded-full h-10 w-10 flex-shrink-0">
        <Plus className="h-5 w-5"/>
      </Button>
    </Card>
  );
}
