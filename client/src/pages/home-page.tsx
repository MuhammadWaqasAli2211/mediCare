import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Truck, Clock } from "lucide-react";
import { useStore } from "@/lib/store";
import { MedicineCard } from "@/components/medicine-card";
import generatedImage from '@assets/generated_images/clean_medical_laboratory_background_with_soft_focus.png';

export default function HomePage() {
  const { medicines } = useStore();
  const featuredMedicines = medicines.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/20">
        <div className="absolute inset-0 z-0">
           <img 
             src={generatedImage} 
             alt="Medical Background" 
             className="w-full h-full object-cover opacity-30"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 py-20 md:py-32 flex flex-col items-start gap-6 max-w-7xl">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold text-primary bg-primary/10 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Trusted by 10,000+ Patients
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground max-w-2xl leading-[1.1]">
            Your Health, <br />
            <span className="text-primary">Delivered Safely.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Order genuine medicines, supplements, and healthcare products from the comfort of your home. Fast delivery, verified quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Link href="/shop">
              <Button size="lg" className="text-lg px-8 h-12 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                Order Medicines <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/auth">
               <Button variant="outline" size="lg" className="text-lg px-8 h-12 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80">
                 Create Account
               </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-b bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-4 p-6 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">100% Genuine</h3>
              <p className="text-muted-foreground">All medicines are sourced directly from licensed manufacturers.</p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start gap-4 p-6 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors">
            <div className="p-3 bg-teal-100 text-teal-600 rounded-xl">
              <Truck className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Same-day delivery available for metro cities. Real-time tracking.</p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start gap-4 p-6 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
              <Clock className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Our pharmacists are available round the clock to answer your queries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
               <h2 className="text-3xl font-bold tracking-tight mb-2">Popular Medicines</h2>
               <p className="text-muted-foreground">Most purchased healthcare essentials this week.</p>
            </div>
            <Link href="/shop">
              <Button variant="ghost" className="hidden md:flex">View All <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMedicines.map((medicine) => (
              <MedicineCard key={medicine.id} medicine={medicine} />
            ))}
          </div>

           <div className="mt-8 md:hidden">
              <Link href="/shop">
                <Button variant="outline" className="w-full">View All Medicines</Button>
              </Link>
           </div>
        </div>
      </section>
    </Layout>
  );
}
