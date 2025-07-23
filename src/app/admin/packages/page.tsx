
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image";

// Dummy data, replace with Firestore data
const packages = [
  {
    id: 'pkg-1',
    title: "Paket Ulang Tahun",
    price: "Mulai dari Rp 500.000",
    image: "https://placehold.co/600x400.png",
  },
  {
    id: 'pkg-2',
    title: "Hampers Lebaran",
    price: "Mulai dari Rp 350.000",
    image: "https://placehold.co/600x400.png",
  },
  {
    id: 'pkg-3',
    title: "Paket Rapat Kantor",
    price: "Mulai dari Rp 250.000",
    image: "https://placehold.co/600x400.png",
  },
];

export default function AdminPackagesPage() {
  return (
    <div className="flex flex-col">
        <header className="flex items-center justify-between py-6">
            <div>
                <h1 className="text-3xl font-bold">Paket & Hampers</h1>
                <p className="text-muted-foreground">Kelola semua paket spesial.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Tambah Paket
            </Button>
        </header>
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="hidden w-[100px] sm:table-cell">
                                <span className="sr-only">Gambar</span>
                            </TableHead>
                            <TableHead>Nama Paket</TableHead>
                            <TableHead>Harga</TableHead>
                            <TableHead>
                                <span className="sr-only">Aksi</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {packages.map((pkg) => (
                            <TableRow key={pkg.id}>
                                <TableCell className="hidden sm:table-cell">
                                    <Image
                                        alt={pkg.title}
                                        className="aspect-square rounded-md object-cover"
                                        height="64"
                                        src={pkg.image}
                                        width="64"
                                    />
                                </TableCell>
                                <TableCell className="font-medium">{pkg.title}</TableCell>
                                <TableCell>{pkg.price}</TableCell>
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
                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">Hapus</DropdownMenuItem>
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
