import { Link, useLocation } from "wouter";
import { useStore } from "@/lib/store";
import { ShoppingCart, User as UserIcon, LogOut, Menu, Package, Pill, LayoutDashboard, Users, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { currentUser, logout, cart } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isAdmin = currentUser?.role === "admin";

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-primary tracking-tight">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <Pill className="h-5 w-5" />
              </div>
              MediCare
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/shop">
              <a className={`text-sm font-medium transition-colors hover:text-primary ${location === '/shop' ? 'text-primary' : 'text-muted-foreground'}`}>
                Medicines
              </a>
            </Link>
            {isAdmin && (
               <Link href="/admin">
               <a className={`text-sm font-medium transition-colors hover:text-primary ${location.startsWith('/admin') ? 'text-primary' : 'text-muted-foreground'}`}>
                 Admin Panel
               </a>
             </Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <>
                 {!isAdmin && (
                    <Link href="/cart">
                      <a className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9">
                        <ShoppingCart className="h-5 w-5" />
                        {cartCount > 0 && (
                          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                            {cartCount}
                          </span>
                        )}
                      </a>
                    </Link>
                 )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <UserIcon className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {currentUser.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {!isAdmin && (
                        <DropdownMenuItem asChild>
                        <Link href="/profile">Order History</Link>
                        </DropdownMenuItem>
                    )}
                    {isAdmin && (
                         <DropdownMenuItem asChild>
                         <Link href="/admin">Dashboard</Link>
                         </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => logout()} className="text-red-600 focus:text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex gap-2">
                <Link href="/auth">
                  <Button variant="ghost" size="sm">Log in</Button>
                </Link>
                <Link href="/auth">
                  <Button size="sm">Sign up</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-4">
             {currentUser && !isAdmin && (
                <Link href="/cart">
                   <a className="relative">
                     <ShoppingCart className="h-5 w-5" />
                      {cartCount > 0 && (
                          <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                            {cartCount}
                          </span>
                        )}
                   </a>
                </Link>
             )}
             <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-4 mt-8">
                  <Link href="/shop" onClick={() => setMobileMenuOpen(false)}>
                    <a className="font-medium text-lg">Medicines</a>
                  </Link>
                   {currentUser ? (
                      <>
                        <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                           <a className="font-medium text-lg">My Profile</a>
                        </Link>
                        {isAdmin && (
                            <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                            <a className="font-medium text-lg text-primary">Admin Panel</a>
                         </Link>
                        )}
                        <Button onClick={() => { logout(); setMobileMenuOpen(false); }} variant="destructive" className="mt-4">
                           Logout
                        </Button>
                      </>
                   ) : (
                      <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full">Login / Sign up</Button>
                      </Link>
                   )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t py-6 md:py-0 bg-muted/30">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row mx-auto px-4 text-sm text-muted-foreground">
          <p>© 2025 MediCare Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
