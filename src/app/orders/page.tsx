
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

const orders = [
  {
    id: "ORD-001",
    date: "2023-10-26",
    status: "Selesai",
    total: 295000,
    items: [
      { name: "Black Forest Cake", quantity: 1, price: 250000 },
      { name: "Éclair Cokelat", quantity: 2, price: 22500 },
    ],
  },
  {
    id: "ORD-002",
    date: "2023-09-15",
    status: "Selesai",
    total: 80000,
    items: [
      { name: "Roti Tawar Gandum", quantity: 1, price: 25000 },
      { name: "Sourdough Loaf", quantity: 1, price: 45000 },
      { name: "Croissant Mentega", quantity: 1, price: 10000 },
    ],
  },
  {
    id: "ORD-003",
    date: "2023-08-01",
    status: "Dibatalkan",
    total: 35000,
    items: [{ name: "Roti Sobek Cokelat", quantity: 1, price: 35000 }],
  },
];

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-headline font-bold mb-8 text-center">Riwayat Pesanan Saya</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-10">
            <Clock className="mx-auto h-24 w-24 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">Belum Ada Pesanan</h2>
            <p className="mt-2 text-muted-foreground">Anda belum pernah melakukan pemesanan.</p>
          </div>
        ) : (
          <Card>
            <CardContent className="p-2 md:p-6">
              <Accordion type="single" collapsible className="w-full">
                {orders.map((order) => (
                  <AccordionItem value={order.id} key={order.id}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-2 md:gap-4 text-left">
                        <span className="font-bold text-lg">{order.id}</span>
                        <span className="text-sm text-muted-foreground">{new Date(order.date).toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        <Badge variant={order.status === 'Selesai' ? 'default' : 'destructive'} className={`${order.status === 'Selesai' ? 'bg-green-600' : ''} justify-self-start md:justify-self-center`}>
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
