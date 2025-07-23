
"use client";

import { Button } from "@/components/ui/button";
import {
  Card
} from "@/components/ui/card";
import type { Product } from "@/context/cart-provider";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Plus, Minus, Heart, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ImageWithSkeleton } from "./image-with-skeleton";
import { useFavorites } from "@/hooks/use-favorite";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter
} from "@/components/ui/dialog"


interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  product: Product;
}

export function ProductCard({ product, ...props }: ProductCardProps) {
  const { addToCart, updateQuantity, cartItems } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const { toast } = useToast();

  const itemInCart = cartItems.find(item => item.id === product.id);
  const quantityInCart = itemInCart ? itemInCart.quantity : 0;
  const isFavorite = favorites.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    if (!itemInCart) {
      toast({
        title: "Sukses!",
        description: `${product.name} telah ditambahkan ke keranjang.`,
      });
    }
  };
  
  const handleIncrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateQuantity(product.id, quantityInCart + 1);
  };

  const handleDecrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateQuantity(product.id, quantityInCart - 1);
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const newQuantity = parseInt(e.target.value, 10);
    if (!isNaN(newQuantity) && newQuantity >= 0) {
      updateQuantity(product.id, newQuantity);
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(product.id);
    toast({
      title: isFavorite ? "Dihapus dari Favorit" : "Ditambahkan ke Favorit",
      description: `${product.name} telah ${isFavorite ? 'dihapus dari' : 'ditambahkan ke'} favorit Anda.`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-col p-4 gap-4 rounded-xl shadow-sm hover:bg-muted transition-colors cursor-pointer" {...props}>
          <div className="flex gap-4">
              <div className="relative w-20 h-20 flex-shrink-0">
                  <ImageWithSkeleton
                    src={product.image}
                    alt={product.name}
                    className="rounded-lg"
                  />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-foreground mb-1 truncate">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
                <p className="text-base font-bold text-primary mt-1">
                    Rp{product.price.toLocaleString('id-ID')}
                </p>
              </div>
          </div>
          <div className="flex justify-between items-center w-full">
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={handleToggleFavorite}>
                <Heart className={cn("h-5 w-5", isFavorite ? "text-red-500 fill-red-500" : "text-muted-foreground")}/>
            </Button>
            <div className="flex items-center gap-2 flex-shrink-0">
              {quantityInCart > 0 ? (
                  <>
                      <Button onClick={handleDecrease} size="icon" variant="outline" className="rounded-full h-9 w-9">
                          <Minus className="h-4 w-4"/>
                      </Button>
                      <Input
                          type="number"
                          value={quantityInCart}
                          onChange={handleQuantityChange}
                          className="h-9 w-14 text-center font-bold"
                          min="0"
                          onClick={(e) => e.stopPropagation()}
                      />
                      <Button onClick={handleIncrease} size="icon" className="rounded-full h-9 w-9">
                          <Plus className="h-4 w-4"/>
                      </Button>
                  </>
              ) : (
                  <Button onClick={handleAddToCart} className="rounded-full h-9">
                      <Plus className="h-4 w-4 mr-2"/>
                      Tambah
                  </Button>
              )}
            </div>
          </div>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] p-0">
        <div className="relative aspect-[4/3] w-full">
            <ImageWithSkeleton src={product.image} alt={product.name} className="rounded-t-lg" data-ai-hint="food bread" />
        </div>
        <DialogHeader className="p-6 text-center">
          <DialogTitle className="text-2xl">{product.name}</DialogTitle>
          <DialogDescription>
            {product.description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-row items-center justify-between w-full px-6 pb-6">
           <p className="text-xl font-bold text-primary">
            Rp{product.price.toLocaleString('id-ID')}
           </p>
            {quantityInCart > 0 ? (
                 <div className="flex items-center gap-2 flex-shrink-0">
                    <Button onClick={handleDecrease} size="icon" variant="outline" className="rounded-full h-9 w-9">
                        <Minus className="h-4 w-4"/>
                    </Button>
                    <Input
                        type="number"
                        value={quantityInCart}
                        onChange={handleQuantityChange}
                        className="h-9 w-14 text-center font-bold"
                        min="0"
                        onClick={(e) => e.stopPropagation()}
                    />
                    <Button onClick={handleIncrease} size="icon" className="rounded-full h-9 w-9">
                        <Plus className="h-4 w-4"/>
                    </Button>
                </div>
            ) : (
                <Button onClick={handleAddToCart} className="rounded-full h-9">
                    <Plus className="h-4 w-4 mr-2"/>
                    Tambah
                </Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
