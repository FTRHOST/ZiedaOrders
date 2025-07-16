
"use client";

import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, orderBy, Timestamp } from "firebase/firestore";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: Timestamp;
  status: string;
  total: number;
  items: OrderItem[];
}

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    const ordersRef = collection(db, 'users', user.uid, 'orders');
    const q = query(ordersRef, orderBy('date', 'desc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedOrders: Order[] = [];
      querySnapshot.forEach((doc) => {
        fetchedOrders.push({ id: doc.id, ...doc.data() } as Order);
      });
      setOrders(fetchedOrders);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, authLoading]);

  if (loading || authLoading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-15rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
     return (
        <div className="container mx-auto px-4 py-20 text-center">
            <Clock className="mx-auto h-24 w-24 text-muted-foreground" />
            <h1 className="mt-6 text-4xl font-headline font-bold">Riwayat Pesanan</h1>
            <p className="mt-2 text-lg text-muted-foreground">Silakan masuk untuk melihat riwayat pesanan Anda.</p>
            <Button asChild className="mt-6">
            <Link href="/login">Masuk</Link>
            </Button>
        </div>
     )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-headline font-bold mb-8 text-center">Riwayat Pesanan Saya</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-10">
            <Clock className="mx-auto h-24 w-24 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">Belum Ada Pesanan</h2>
            <p className="mt-2 text-muted-foreground">Anda belum pernah melakukan pemesanan.</p>
             <Button asChild className="mt-6">
                <Link href="/products">Mulai Belanja</Link>
            </Button>
          </div>
        ) : (
          <Card>
            <CardContent className="p-2 md:p-6">
              <Accordion type="single" collapsible className="w-full">
                {orders.map((order) => (
                  <AccordionItem value={order.id} key={order.id}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-2 md:gap-4 text-left">
                        <span className="font-bold text-lg">{order.id.substring(0,8)}...</span>
                        <span className="text-sm text-muted-foreground">{order.date.toDate().toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        <Badge variant={order.status === 'Selesai' ? 'default' : 'secondary'} className={`${order.status === 'Selesai' ? 'bg-green-600' : ''} justify-self-start md:justify-self-center`}>
                          {order.status}
                        </Badge>
                        <span className="font-semibold text-primary">
                          Rp{order.total.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 pl-4 pt-2">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex justify-between">
                            <span>
                              {item.quantity}x {item.name}
                            </span>
                            <span>
                              Rp{(item.price * item.quantity).toLocaleString("id-ID")}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
