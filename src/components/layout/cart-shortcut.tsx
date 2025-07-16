
"use client";

import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function CartShortcut() {
  const { cartCount, cartTotal } = useCart();

  return (
    <div
      className={cn(
        "fixed bottom-20 md:bottom-5 inset-x-0 z-50 transition-transform duration-500",
        cartCount > 0 ? "translate-y-0" : "translate-y-[200%]",
        "pointer-events-none" // Parent container is non-interactive
      )}
    >
      <div className="container mx-auto px-4 flex justify-center">
        <div
          className="w-full max-w-md bg-card p-3 rounded-lg shadow-2xl flex items-center justify-between gap-4 pointer-events-auto" // Child is interactive
          data-aos="fade-up"
          data-aos-anchor-placement="center-bottom"
        >
          <div className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground h-10 w-10 flex items-center justify-center rounded-full flex-shrink-0">
              <ShoppingCart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">{cartCount} item di keranjang</p>
              <p className="text-xs text-muted-foreground">
                Total: Rp{cartTotal.toLocaleString("id-ID")}
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/cart">Lihat Keranjang</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
