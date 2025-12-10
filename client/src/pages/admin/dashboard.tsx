import { AdminLayout } from "@/components/admin-layout";
import { useStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ShoppingBag, Package, DollarSign } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

export default function AdminDashboard() {
  const { users, orders, medicines } = useStore();

  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const lowStockMedicines = medicines.filter(m => m.stock < 10).length;

  const stats = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "text-blue-600",
    },
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Total Medicines",
      value: medicines.length,
      icon: Package,
      color: "text-orange-600",
    },
  ];

  // Mock data for chart
  const data = [
    { name: "Mon", total: 120 },
    { name: "Tue", total: 300 },
    { name: "Wed", total: 250 },
    { name: "Thu", total: 450 },
    { name: "Fri", total: 380 },
    { name: "Sat", total: 600 },
    { name: "Sun", total: 400 },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
           <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
           <p className="text-muted-foreground">Overview of your pharmacy performance.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
           {/* Revenue Chart */}
           <Card className="col-span-4">
              <CardHeader>
                 <CardTitle>Weekly Revenue</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                 <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={data}>
                          <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                          <Tooltip 
                            cursor={{fill: 'transparent'}}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                          />
                          <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                       </BarChart>
                    </ResponsiveContainer>
                 </div>
              </CardContent>
           </Card>

           {/* Quick Stats */}
           <Card className="col-span-3">
              <CardHeader>
                 <CardTitle>Alerts & Actions</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-orange-50 border-orange-100">
                       <div className="space-y-1">
                          <p className="text-sm font-medium leading-none text-orange-900">Low Stock Alert</p>
                          <p className="text-sm text-orange-700">{lowStockMedicines} medicines are running low.</p>
                       </div>
                       <Package className="h-5 w-5 text-orange-600" />
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-blue-50 border-blue-100">
                       <div className="space-y-1">
                          <p className="text-sm font-medium leading-none text-blue-900">Pending Orders</p>
                          <p className="text-sm text-blue-700">{pendingOrders} orders need processing.</p>
                       </div>
                       <ShoppingBag className="h-5 w-5 text-blue-600" />
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
