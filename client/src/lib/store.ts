import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MOCK_MEDICINES, MOCK_ORDERS, MOCK_USERS } from "./mockData";
import { toast } from "@/hooks/use-toast";

export type UserRole = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // In real app, never store plain text
  role: UserRole;
  isBlocked?: boolean;
}

export interface Medicine {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image: string;
}

export interface CartItem {
  medicineId: string;
  quantity: number;
}

export interface OrderItem {
  medicineId: string;
  quantity: number;
  price: number; // Price at time of order
}

export type OrderStatus = "Pending" | "Processing" | "Delivered" | "Cancelled";

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
}

interface StoreState {
  currentUser: User | null;
  users: User[];
  medicines: Medicine[];
  cart: CartItem[];
  orders: Order[];
  
  // Actions
  login: (email: string, password: string) => boolean;
  logout: () => void;
  signup: (name: string, email: string, password: string) => boolean;
  
  // Cart
  addToCart: (medicineId: string) => void;
  removeFromCart: (medicineId: string) => void;
  updateCartQuantity: (medicineId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Orders
  placeOrder: () => void;
  
  // Admin
  adminUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  adminDeleteUser: (userId: string) => void;
  adminToggleBlockUser: (userId: string) => void;
  adminAddMedicine: (medicine: Omit<Medicine, "id">) => void;
  adminUpdateMedicine: (id: string, medicine: Partial<Medicine>) => void;
  adminDeleteMedicine: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      users: MOCK_USERS,
      medicines: MOCK_MEDICINES,
      cart: [],
      orders: MOCK_ORDERS,

      login: (email, password) => {
        const { users } = get();
        const user = users.find((u) => u.email === email && u.password === password);
        
        if (user) {
          if (user.isBlocked) {
            toast({
              title: "Account Blocked",
              description: "Please contact support.",
              variant: "destructive",
            });
            return false;
          }
          set({ currentUser: user });
          toast({ title: "Welcome back!", description: `Logged in as ${user.name}` });
          return true;
        }
        
        toast({
          title: "Login Failed",
          description: "Invalid email or password",
          variant: "destructive",
        });
        return false;
      },

      logout: () => {
        set({ currentUser: null, cart: [] });
        toast({ title: "Logged out", description: "See you soon!" });
      },

      signup: (name, email, password) => {
        const { users } = get();
        if (users.some((u) => u.email === email)) {
          toast({
            title: "Error",
            description: "Email already registered",
            variant: "destructive",
          });
          return false;
        }

        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
          password,
          role: "user",
        };

        set({ users: [...users, newUser], currentUser: newUser });
        toast({ title: "Welcome!", description: "Account created successfully" });
        return true;
      },

      addToCart: (medicineId) => {
        const { cart, medicines } = get();
        const medicine = medicines.find(m => m.id === medicineId);
        if (!medicine) return;

        if (medicine.stock <= 0) {
           toast({ title: "Out of Stock", variant: "destructive" });
           return;
        }

        const existing = cart.find((item) => item.medicineId === medicineId);
        
        if (existing) {
          set({
            cart: cart.map((item) =>
              item.medicineId === medicineId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { medicineId, quantity: 1 }] });
        }
        toast({ title: "Added to Cart", description: medicine.name });
      },

      removeFromCart: (medicineId) => {
        set({ cart: get().cart.filter((item) => item.medicineId !== medicineId) });
      },

      updateCartQuantity: (medicineId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(medicineId);
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item.medicineId === medicineId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ cart: [] }),

      placeOrder: () => {
        const { cart, currentUser, medicines, orders } = get();
        if (!currentUser || cart.length === 0) return;

        let total = 0;
        const orderItems: OrderItem[] = cart.map((item) => {
          const med = medicines.find((m) => m.id === item.medicineId);
          const price = med?.price || 0;
          total += price * item.quantity;
          return {
            medicineId: item.medicineId,
            quantity: item.quantity,
            price,
          };
        });

        const newOrder: Order = {
          id: Math.random().toString(36).substr(2, 9),
          userId: currentUser.id,
          items: orderItems,
          total,
          status: "Pending",
          date: new Date().toISOString(),
        };

        // Update stock (simplistic)
        const updatedMedicines = medicines.map(med => {
            const cartItem = cart.find(c => c.medicineId === med.id);
            if (cartItem) {
                return { ...med, stock: Math.max(0, med.stock - cartItem.quantity) };
            }
            return med;
        });

        set({
          orders: [newOrder, ...orders],
          cart: [],
          medicines: updatedMedicines
        });
        
        toast({ title: "Order Placed!", description: `Order #${newOrder.id} confirmed.` });
      },

      adminUpdateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        });
        toast({ title: "Order Updated", description: `Status set to ${status}` });
      },

      adminDeleteUser: (userId) => {
        set({ users: get().users.filter((u) => u.id !== userId) });
        toast({ title: "User Deleted" });
      },
      
      adminToggleBlockUser: (userId) => {
        set({
            users: get().users.map(u => u.id === userId ? {...u, isBlocked: !u.isBlocked} : u)
        });
        toast({ title: "User Status Updated" });
      },

      adminAddMedicine: (medicine) => {
        const newMedicine = { ...medicine, id: Math.random().toString(36).substr(2, 9) };
        set({ medicines: [...get().medicines, newMedicine] });
        toast({ title: "Medicine Added" });
      },

      adminUpdateMedicine: (id, medicine) => {
        set({
          medicines: get().medicines.map((m) =>
            m.id === id ? { ...m, ...medicine } : m
          ),
        });
        toast({ title: "Medicine Updated" });
      },

      adminDeleteMedicine: (id) => {
        set({ medicines: get().medicines.filter((m) => m.id !== id) });
        toast({ title: "Medicine Deleted" });
      },
    }),
    {
      name: "medicare-store",
    }
  )
);
