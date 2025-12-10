import { Link, useLocation } from "wouter";
import { useStore } from "@/lib/store";
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingBag, 
  LogOut, 
  Pill,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout, currentUser } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (currentUser?.role !== "admin") {
      return (
          <div className="flex h-screen items-center justify-center flex-col gap-4">
              <h1 className="text-2xl font-bold text-destructive">Access Denied</h1>
              <p>You do not have permission to view this page.</p>
              <Link href="/">
                  <Button>Go Home</Button>
              </Link>
          </div>
      )
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
    { href: "/admin/medicines", label: "Medicines", icon: Pill },
    { href: "/admin/users", label: "Users", icon: Users },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar border-r">
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/">
           <a className="flex items-center gap-2 font-bold text-xl text-primary">
              <div className="bg-primary text-primary-foreground p-1 rounded-md">
                <Pill className="h-4 w-4" />
              </div>
              MediCare <span className="text-xs text-muted-foreground font-normal ml-1 border px-1 rounded">Admin</span>
            </a>
        </Link>
      </div>
      <div className="flex-1 py-6 px-4 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                location === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          </Link>
        ))}
      </div>
      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => logout()}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-muted/10">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 fixed inset-y-0 z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b bg-background z-50 flex items-center px-4 justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
             <Pill className="h-5 w-5 text-primary" /> MediCare Admin
          </div>
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5"/>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64">
                <SidebarContent />
            </SheetContent>
          </Sheet>
      </div>

      <main className="flex-1 md:pl-64 pt-16 md:pt-0">
        <div className="container mx-auto p-6 md:p-8 max-w-7xl">
            {children}
        </div>
      </main>
    </div>
  );
}
