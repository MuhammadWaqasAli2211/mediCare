import { useState } from "react";
import { AdminLayout } from "@/components/admin-layout";
import { useStore, Medicine } from "@/lib/store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Trash2, Edit, Plus } from "lucide-react";

export default function AdminMedicinesPage() {
  const { medicines, adminAddMedicine, adminUpdateMedicine, adminDeleteMedicine } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Medicine>>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    category: "",
    image: "",
  });

  const handleOpenDialog = (medicine?: Medicine) => {
    if (medicine) {
      setEditingMedicine(medicine);
      setFormData(medicine);
    } else {
      setEditingMedicine(null);
      setFormData({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        category: "",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMedicine) {
      adminUpdateMedicine(editingMedicine.id, formData);
    } else {
      adminAddMedicine(formData as Omit<Medicine, "id">);
    }
    setIsDialogOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
           <div>
              <h1 className="text-3xl font-bold tracking-tight">Medicine Inventory</h1>
              <p className="text-muted-foreground">Manage medicines, stock, and pricing.</p>
           </div>
           <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" /> Add New Medicine
           </Button>
        </div>

        <Card>
           <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {medicines.map((medicine) => (
                    <TableRow key={medicine.id}>
                      <TableCell>
                         <img src={medicine.image} alt={medicine.name} className="h-10 w-10 rounded object-cover bg-muted" />
                      </TableCell>
                      <TableCell className="font-medium">{medicine.name}</TableCell>
                      <TableCell>{medicine.category}</TableCell>
                      <TableCell>${medicine.price.toFixed(2)}</TableCell>
                      <TableCell>
                         <span className={medicine.stock < 10 ? "text-red-500 font-bold" : ""}>
                            {medicine.stock}
                         </span>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(medicine)}>
                           <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => adminDeleteMedicine(medicine.id)}>
                           <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
           </CardContent>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
           <DialogContent className="max-w-lg">
              <DialogHeader>
                 <DialogTitle>{editingMedicine ? "Edit Medicine" : "Add New Medicine"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label htmlFor="name">Name</Label>
                       <Input 
                          id="name" 
                          value={formData.name} 
                          onChange={(e) => setFormData({...formData, name: e.target.value})} 
                          required 
                       />
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="category">Category</Label>
                       <Input 
                          id="category" 
                          value={formData.category} 
                          onChange={(e) => setFormData({...formData, category: e.target.value})} 
                          required 
                       />
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label htmlFor="price">Price ($)</Label>
                       <Input 
                          id="price" 
                          type="number" 
                          step="0.01"
                          value={formData.price} 
                          onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})} 
                          required 
                       />
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="stock">Stock</Label>
                       <Input 
                          id="stock" 
                          type="number" 
                          value={formData.stock} 
                          onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})} 
                          required 
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <Label htmlFor="image">Image URL</Label>
                    <Input 
                       id="image" 
                       value={formData.image} 
                       onChange={(e) => setFormData({...formData, image: e.target.value})} 
                       required 
                    />
                 </div>

                 <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                       id="description" 
                       value={formData.description} 
                       onChange={(e) => setFormData({...formData, description: e.target.value})} 
                       required 
                    />
                 </div>

                 <DialogFooter>
                    <Button type="submit">{editingMedicine ? "Save Changes" : "Add Medicine"}</Button>
                 </DialogFooter>
              </form>
           </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
