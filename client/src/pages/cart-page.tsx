import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Trash2, ArrowLeft, ArrowRight, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const { cart, medicines, removeFromCart, updateCartQuantity, placeOrder, currentUser } = useStore();
  const [_, setLocation] = useLocation();

  const cartItems = cart.map((item) => {
    const medicine = medicines.find((m) => m.id === item.medicineId);
    return { ...item, medicine };
  }).filter((item) => item.medicine); // Filter out invalid items

  const total = cartItems.reduce((acc, item) => acc + (item.medicine!.price * item.quantity), 0);

  const handleCheckout = () => {
    if (!currentUser) {
        setLocation("/auth");
        return;
    }
    placeOrder();
    setLocation("/profile"); // Redirect to orders page after checkout
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(({ medicine, quantity }) => (
                <Card key={medicine!.id} className="overflow-hidden">
                  <CardContent className="p-4 flex gap-4 items-center">
                    <img 
                      src={medicine!.image} 
                      alt={medicine!.name} 
                      className="h-24 w-24 object-cover rounded-md bg-muted"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                         <div>
                            <h3 className="font-semibold text-lg">{medicine!.name}</h3>
                            <p className="text-sm text-muted-foreground">{medicine!.category}</p>
                         </div>
                         <p className="font-bold text-lg">${(medicine!.price * quantity).toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                            <Button 
                                variant="outline" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => updateCartQuantity(medicine!.id, quantity - 1)}
                            >
                                -
                            </Button>
                            <span className="w-8 text-center font-medium">{quantity}</span>
                            <Button 
                                variant="outline" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => updateCartQuantity(medicine!.id, quantity + 1)}
                            >
                                +
                            </Button>
                         </div>
                         <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => removeFromCart(medicine!.id)}
                         >
                            <Trash2 className="h-4 w-4 mr-2" /> Remove
                         </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-1">
               <Card className="sticky top-24">
                  <CardContent className="p-6">
                     <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                     <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-muted-foreground">
                           <span>Subtotal</span>
                           <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                           <span>Shipping</span>
                           <span>Free</span>
                        </div>
                     </div>
                     <Separator className="my-4" />
                     <div className="flex justify-between text-xl font-bold mb-6">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                     </div>
                     <Button className="w-full h-12 text-lg" onClick={handleCheckout}>
                        {currentUser ? "Place Order" : "Login to Checkout"}
                        <CreditCard className="ml-2 h-5 w-5" />
                     </Button>
                  </CardContent>
               </Card>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-xl">
             <div className="inline-flex p-6 bg-background rounded-full mb-4 shadow-sm">
                <ShoppingBagIcon className="h-10 w-10 text-muted-foreground" />
             </div>
             <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
             <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
             <Link href="/shop">
               <Button size="lg">Start Shopping <ArrowRight className="ml-2 h-4 w-4" /></Button>
             </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}

function ShoppingBagIcon({ className }: { className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
    )
}
