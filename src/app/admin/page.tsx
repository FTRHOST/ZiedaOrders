
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { Activity, CreditCard, DollarSign, Package } from "lucide-react";
import Link from "next/link";


export default function AdminDashboardPage() {
    const { user } = useAuth();
    return (
       <div className="flex flex-col">
            <header className="py-6">
                 <h1 className="text-3xl font-bold">Dashboard</h1>
                 <p className="text-muted-foreground">Selamat datang kembali, {user?.displayName || "Admin"}</p>
            </header>
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Total Pendapatan
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                    <div className="text-2xl font-bold">Rp 45,231,890</div>
                    <p className="text-xs text-muted-foreground">
                        +20.1% dari bulan lalu
                    </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Pesanan
                    </CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                    <div className="text-2xl font-bold">+12,234</div>
                    <p className="text-xs text-muted-foreground">
                        +19% dari bulan lalu
                    </p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground">
                        Produk aktif saat ini
                    </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Aktifitas Terkini
                    </CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                    <div className="text-2xl font-bold">+573</div>
                    <p className="text-xs text-muted-foreground">
                        Pengguna online
                    </p>
                    </CardContent>
                </Card>
            </div>
             <div className="mt-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Aksi Cepat</CardTitle>
                        <CardDescription>Kelola konten website Anda dari sini.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Button asChild><Link href="/admin/products">Kelola Produk</Link></Button>
                        <Button asChild><Link href="/admin/orders">Lihat Pesanan</Link></Button>
                        <Button asChild><Link href="/admin/packages">Kelola Paket</Link></Button>
                        <Button variant="outline" asChild><Link href="/">Lihat Website</Link></Button>
                    </CardContent>
                </Card>
            </div>
       </div>
    );
}
