import { Layout } from "@/components/layout";
import { useStore, OrderStatus } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const StatusBadge = ({ status }: { status: OrderStatus }) => {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
    Processing: "bg-blue-100 text-blue-800 hover:bg-blue-100",
    Delivered: "bg-green-100 text-green-800 hover:bg-green-100",
    Cancelled: "bg-red-100 text-red-800 hover:bg-red-100",
  };
  
  return <Badge className={styles[status] || ""} variant="outline">{status}</Badge>;
};

export default function ProfilePage() {
  const { currentUser, orders, medicines } = useStore();

  if (!currentUser) return null; // Should be protected by Layout/Router logic ideally

  const myOrders = orders.filter((o) => o.userId === currentUser.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
           {/* Sidebar / User Info */}
           <div className="md:w-1/4">
              <Card>
                 <CardHeader>
                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary mb-4 mx-auto">
                        {currentUser.name.charAt(0)}
                    </div>
                    <CardTitle className="text-center">{currentUser.name}</CardTitle>
                    <CardDescription className="text-center">{currentUser.email}</CardDescription>
                 </CardHeader>
              </Card>
           </div>

           {/* Orders List */}
           <div className="md:w-3/4 space-y-6">
              <h2 className="text-2xl font-bold">Order History</h2>
              
              {myOrders.length > 0 ? (
                 <div className="space-y-4">
                    {myOrders.map((order) => (
                       <Card key={order.id}>
                          <CardHeader className="bg-muted/30 pb-4">
                             <div className="flex justify-between items-center">
                                <div className="space-y-1">
                                   <CardTitle className="text-base">Order #{order.id}</CardTitle>
                                   <CardDescription>{new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}</CardDescription>
                                </div>
                                <StatusBadge status={order.status} />
                             </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                             <div className="space-y-2">
                                {order.items.map((item, idx) => {
                                   const medicine = medicines.find(m => m.id === item.medicineId);
                                   return (
                                     <div key={idx} className="flex justify-between text-sm">
                                        <span>{medicine?.name || "Unknown Item"} x {item.quantity}</span>
                                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                     </div>
                                   );
                                })}
                                <Separator className="my-2" />
                                <div className="flex justify-between font-bold">
                                   <span>Total</span>
                                   <span>${order.total.toFixed(2)}</span>
                                </div>
                             </div>
                          </CardContent>
                       </Card>
                    ))}
                 </div>
              ) : (
                 <Card className="text-center py-12">
                    <CardContent>
                       <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                       <h3 className="text-lg font-medium mb-2">No orders yet</h3>
                       <p className="text-muted-foreground mb-6">You haven't placed any orders yet.</p>
                       <Link href="/shop">
                          <Button>Start Shopping</Button>
                       </Link>
                    </CardContent>
                 </Card>
              )}
           </div>
        </div>
      </div>
    </Layout>
  );
}

function Separator({ className }: { className?: string }) {
    return <div className={`h-[1px] w-full bg-border ${className}`} />
}
