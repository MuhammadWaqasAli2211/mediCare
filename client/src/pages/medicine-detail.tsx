import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, Plus, Minus, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";

export default function MedicineDetailPage() {
  const [match, params] = useRoute("/medicines/:id");
  const { medicines, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1); // Local quantity state for adding multiple

  if (!match) return null;

  const medicine = medicines.find((m) => m.id === params.id);

  if (!medicine) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
           <h1 className="text-2xl font-bold mb-4">Medicine Not Found</h1>
           <Link href="/shop">
             <Button>Back to Shop</Button>
           </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    // Basic store function only adds 1, in a real app store should accept quantity
    // For this mock, loop calls or update store to accept qty (I'll just loop for simplicity or assume store handles single adds)
    // Actually, looking at my store implementation: addToCart(id) adds 1 or increments.
    // So I will just call it 'quantity' times.
    for (let i = 0; i < quantity; i++) {
        addToCart(medicine.id);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <Link href="/shop">
          <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-[4/3] bg-muted rounded-2xl overflow-hidden shadow-sm">
             <img 
               src={medicine.image} 
               alt={medicine.name} 
               className="w-full h-full object-cover"
             />
          </div>

          <div className="space-y-6">
            <div>
               <Badge className="mb-4">{medicine.category}</Badge>
               <h1 className="text-4xl font-bold tracking-tight text-foreground">{medicine.name}</h1>
            </div>

            <div className="flex items-baseline gap-4">
               <span className="text-3xl font-bold text-primary">${medicine.price.toFixed(2)}</span>
               {medicine.stock > 0 ? (
                  <span className="flex items-center text-green-600 text-sm font-medium">
                     <Check className="h-4 w-4 mr-1" /> In Stock ({medicine.stock} units)
                  </span>
               ) : (
                  <span className="flex items-center text-destructive text-sm font-medium">
                     <AlertCircle className="h-4 w-4 mr-1" /> Out of Stock
                  </span>
               )}
            </div>

            <Separator />

            <div className="space-y-4">
               <h3 className="font-semibold text-lg">Description</h3>
               <p className="text-muted-foreground leading-relaxed text-lg">
                 {medicine.description}
               </p>
            </div>

            <div className="pt-6">
               <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center border rounded-md">
                     <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                     >
                        <Minus className="h-4 w-4" />
                     </Button>
                     <span className="w-12 text-center font-medium">{quantity}</span>
                     <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setQuantity(Math.min(medicine.stock, quantity + 1))}
                        disabled={quantity >= medicine.stock}
                     >
                        <Plus className="h-4 w-4" />
                     </Button>
                  </div>
                  <span className="text-sm text-muted-foreground">Select Quantity</span>
               </div>

               <Button 
                 size="lg" 
                 className="w-full md:w-auto px-8 text-lg h-12"
                 onClick={handleAddToCart}
                 disabled={medicine.stock <= 0}
               >
                 {medicine.stock > 0 ? "Add to Cart" : "Unavailable"}
               </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
