import { Medicine, useStore } from "@/lib/store";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import { Link } from "wouter";

interface MedicineCardProps {
  medicine: Medicine;
}

export function MedicineCard({ medicine }: MedicineCardProps) {
  const { addToCart } = useStore();

  return (
    <Card className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow duration-300">
      <Link href={`/medicines/${medicine.id}`}>
        <a className="block overflow-hidden relative aspect-[4/3]">
          <img
            src={medicine.image}
            alt={medicine.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          {medicine.stock <= 0 && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center backdrop-blur-sm">
              <Badge variant="destructive" className="text-lg px-4 py-1">Out of Stock</Badge>
            </div>
          )}
        </a>
      </Link>
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start">
            <Badge variant="secondary" className="text-xs font-normal mb-2 text-muted-foreground bg-muted/50">
            {medicine.category}
            </Badge>
            <span className="font-bold text-lg text-primary">${medicine.price.toFixed(2)}</span>
        </div>
        <Link href={`/medicines/${medicine.id}`}>
            <a className="font-bold text-lg leading-tight hover:text-primary transition-colors line-clamp-1">
            {medicine.name}
            </a>
        </Link>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5em]">
          {medicine.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
            className="w-full gap-2 font-semibold" 
            onClick={() => addToCart(medicine.id)}
            disabled={medicine.stock <= 0}
            variant={medicine.stock <= 0 ? "outline" : "default"}
        >
          {medicine.stock > 0 ? (
            <>
                <Plus className="h-4 w-4" /> Add to Cart
            </>
          ) : (
            "Unavailable"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
