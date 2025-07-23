
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, File, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collectionGroup, getDocs, query, orderBy, Timestamp } from "firebase/firestore";

interface Order {
    id: string;
    customerName: string;
    date: Timestamp;
    total: number;
    status: string;
}

const getStatusVariant = (status: string) => {
    switch (status) {
        case 'Selesai': return 'default';
        case 'Diproses': return 'secondary';
        case 'Dibatalkan': return 'destructive';
        default: return 'outline';
    }
}
const getStatusColor = (status: string) => {
    if (status === 'Selesai') return 'bg-green-600'
    return ''
}


export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            const ordersQuery = query(collectionGroup(db, 'orders'), orderBy('date', 'desc'));
            const querySnapshot = await getDocs(ordersQuery);
            const fetchedOrders: Order[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                fetchedOrders.push({
                    id: doc.id,
                    customerName: data.shippingInfo?.name || 'N/A',
                    date: data.date,
                    total: data.total,
                    status: data.status,
                });
            });
            setOrders(fetchedOrders);
            setLoading(false);
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

  return (
    <div className="flex flex-col">
        <header className="flex items-center justify-between py-6">
            <div>
                <h1 className="text-3xl font-bold">Pesanan</h1>
                <p className="text-muted-foreground">Kelola semua pesanan pelanggan.</p>
            </div>
             <Button size="sm" variant="outline">
                <File className="mr-2 h-4 w-4" />
                Ekspor
            </Button>
        </header>
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Pelanggan</TableHead>
                            <TableHead className="hidden md:table-cell">Tanggal</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>
                                <span className="sr-only">Aksi</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id.substring(0,12)}...</TableCell>
                                <TableCell>{order.customerName}</TableCell>
                                <TableCell className="hidden md:table-cell">{order.date.toDate().toLocaleDateString('id-ID')}</TableCell>
                                <TableCell>Rp{order.total.toLocaleString('id-ID')}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(order.status)} className={getStatusColor(order.status)}>{order.status}</Badge>
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                        aria-haspopup="true"
                                        size="icon"
                                        variant="ghost"
                                        >
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                        <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                                        <DropdownMenuItem>Ubah Status</DropdownMenuItem>
                                    </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
