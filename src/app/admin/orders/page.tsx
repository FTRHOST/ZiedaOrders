
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, File } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";

// Dummy data, replace with Firestore data
const orders = [
    { id: 'ORD-12345', customer: 'Ahmad', date: '2024-07-28', total: 250000, status: 'Selesai' },
    { id: 'ORD-12346', customer: 'Bunga Citra', date: '2024-07-28', total: 150000, status: 'Diproses' },
    { id: 'ORD-12347', customer: 'Charles', date: '2024-07-27', total: 450000, status: 'Dikirim' },
    { id: 'ORD-12348', customer: 'Dewi', date: '2024-07-26', total: 85000, status: 'Dibatalkan' },
];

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
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.customer}</TableCell>
                                <TableCell className="hidden md:table-cell">{order.date}</TableCell>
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
