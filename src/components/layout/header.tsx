
"use client";

import Link from "next/link";
import { CakeSlice, ShoppingCart, Home, History, Compass, LogOut, LogIn, User, Gift, Tag, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function Header() {
  const { cartCount } = useCart();
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().isAdmin) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
    };
    checkAdminStatus();
  }, [user]);

  const navLinks = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/products", label: "Katalog", icon: Compass },
    { href: "/packages", label: "Paket", icon: Gift },
    { href: "/orders", label: "Pesanan", icon: History },
    { href: "/contact", label: "Kontak", icon: Phone },
  ];

  const isNavLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    // Check if the current path starts with the link's href.
    // Also, ensure we don't highlight a parent route if a more specific child is active.
    // e.g., don't highlight /admin if we are on /admin/products
    if(pathname.startsWith('/admin')) return false;

    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <CakeSlice className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold">Zieda Orders</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-medium transition-colors hover:text-primary",
                  isNavLinkActive(link.href) ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/cart">
                    <ShoppingCart className="h-6 w-6" />
                    <span className="sr-only">Keranjang Belanja</span>
                    {cartCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 justify-center rounded-full p-0">
                        {cartCount}
                        </Badge>
                    )}
                </Link>
            </Button>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                      <AvatarFallback>{user.displayName?.charAt(0)?.toUpperCase() ?? 'U'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profil</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders">
                        <History className="mr-2 h-4 w-4" />
                        <span>Pesanan Saya</span>
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin">
                        <ShieldCheck className="mr-2 h-4 w-4" />
                        <span>Admin Panel</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild>
                <Link href="/login">Masuk</Link>
              </Button>
            )}
          </div>
        </div>
      </header>
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border/40 p-2">
        <div className="grid h-full max-w-lg grid-cols-5 mx-auto">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={cn(
                  "inline-flex flex-col items-center justify-center font-medium px-2 hover:bg-muted rounded-lg group text-center",
                   isNavLinkActive(link.href) ? "text-primary" : "text-foreground"
              )}>
                  <link.icon className={cn(
                      "w-6 h-6 mb-1",
                      "group-hover:text-primary transition-colors",
                      isNavLinkActive(link.href) ? "text-primary" : "text-foreground"
                  )} />
                  <span className="text-xs">{link.label}</span>
              </Link>
            ))}
        </div>
      </nav>
    </>
  );
}
