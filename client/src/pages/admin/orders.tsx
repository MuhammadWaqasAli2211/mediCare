import { AdminLayout } from "@/components/admin-layout";
import { useStore, OrderStatus } from "@/lib/store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminOrdersPage() {
  const { orders, users, adminUpdateOrderStatus } = useStore();

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Processing": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Delivered": return "bg-green-100 text-green-800 border-green-200";
      case "Cancelled": return "bg-red-100 text-red-800 border-red-200";
      default: return "";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
           <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
           <p className="text-muted-foreground">View and update customer orders.</p>
        </div>

        <Card>
           <CardHeader>
              <CardTitle>All Orders</CardTitle>
           </CardHeader>
           <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Update Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => {
                    const user = users.find(u => u.id === order.userId);
                    return (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-xs">{order.id}</TableCell>
                        <TableCell>
                            <div className="flex flex-col">
                                <span className="font-medium">{user?.name || "Unknown"}</span>
                                <span className="text-xs text-muted-foreground">{user?.email}</span>
                            </div>
                        </TableCell>
                        <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                        <TableCell className="font-bold">${order.total.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                           <Select 
                             defaultValue={order.status} 
                             onValueChange={(val) => adminUpdateOrderStatus(order.id, val as OrderStatus)}
                           >
                              <SelectTrigger className="w-[140px] h-8">
                                 <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                 <SelectItem value="Pending">Pending</SelectItem>
                                 <SelectItem value="Processing">Processing</SelectItem>
                                 <SelectItem value="Delivered">Delivered</SelectItem>
                                 <SelectItem value="Cancelled">Cancelled</SelectItem>
                              </SelectContent>
                           </Select>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
           </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
