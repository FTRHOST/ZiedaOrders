
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2, LayoutDashboard, Package, ShoppingCart, Star, Percent, MapPin, Calendar, MessageSquare, Settings, User, LogOut, ChevronLeft, ChevronRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const AdminSidebarNav = ({ isSheet = false }: { isSheet?: boolean }) => {
    const pathname = usePathname();
    const { signOut } = useAuth();
    const router = useRouter();

    const navLinks = [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/products", label: "Produk", icon: Package },
        { href: "/admin/orders", label: "Pesanan", icon: ShoppingCart },
        { href: "/admin/packages", label: "Paket", icon: User },
        // Add other links here in the future
        // { href: "/admin/testimonials", label: "Testimoni", icon: Star },
        // { href: "/admin/promos", label: "Promo", icon: Percent },
        // { href: "/admin/stores", label: "Toko", icon: MapPin },
        // { href: "/admin/reservations", label: "Reservasi", icon: Calendar },
        // { href: "/admin/messages", label: "Pesan", icon: MessageSquare },
        // { href: "/admin/settings", label: "Pengaturan", icon: Settings },
    ];

    const handleSignOut = async () => {
        await signOut();
        router.push('/login');
    };

    return (
        <nav className="flex flex-col h-full">
            <div className="flex-grow">
                <div className="px-4 py-6">
                    <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
                </div>
                <div className="px-2 space-y-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                pathname === link.href ? "bg-muted text-primary" : ""
                            )}
                        >
                            <link.icon className="h-4 w-4" />
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
            <div className="mt-auto p-4 border-t">
                <Button variant="ghost" className="w-full justify-start gap-3" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                    Keluar
                </Button>
            </div>
        </nav>
    )
};


export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [isAdmin, setIsAdmin] = useState(false);
    const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

    useEffect(() => {
        if (loading) return;
        if (!user) {
            router.push('/login');
            return;
        }

        const checkAdminStatus = async () => {
            const userDocRef = doc(db, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists() && userDoc.data().isAdmin) {
                setIsAdmin(true);
            } else {
                router.push('/');
            }
            setIsCheckingAdmin(false);
        };

        checkAdminStatus();
    }, [user, loading, router]);


    if (loading || isCheckingAdmin) {
        return (
            <div className="flex items-center justify-center h-screen bg-background">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        );
    }

    if (!isAdmin) {
        return null;
    }

    return (
        <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
            <div className="hidden border-r bg-muted/40 md:block">
                <AdminSidebarNav />
            </div>
            <div className="flex flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
                     <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                className="shrink-0 md:hidden"
                            >
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle navigation menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="flex flex-col p-0">
                             <SheetHeader>
                                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                            </SheetHeader>
                            <AdminSidebarNav isSheet={true} />
                        </SheetContent>
                    </Sheet>
                    <h2 className="text-lg font-bold text-primary">Admin Panel</h2>
                </header>
                <main className="flex-1 p-4 sm:px-6 sm:py-0">
                    {children}
                </main>
            </div>
        </div>
    );
}
