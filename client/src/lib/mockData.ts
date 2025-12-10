import { Medicine, Order, User } from "./store";

export const MOCK_MEDICINES: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    description: "Effective pain reliever and fever reducer. Suitable for headaches, muscle aches, arthritis, backache, toothaches, colds, and fevers.",
    price: 5.99,
    stock: 100,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "2",
    name: "Amoxicillin 250mg",
    description: "Antibiotic used to treat a wide variety of bacterial infections. Use only as directed by a physician.",
    price: 12.50,
    stock: 50,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "3",
    name: "Vitamin C 1000mg",
    description: "High potency Vitamin C supplement for immune system support. 100 tablets per bottle.",
    price: 8.99,
    stock: 200,
    category: "Vitamins",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "4",
    name: "Ibuprofen 400mg",
    description: "Non-steroidal anti-inflammatory drug (NSAID). Relieves pain, fever, and inflammation.",
    price: 6.49,
    stock: 75,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "5",
    name: "Cetirizine 10mg",
    description: "Antihistamine used to relieve allergy symptoms such as watery eyes, runny nose, itching eyes/nose, and sneezing.",
    price: 9.99,
    stock: 120,
    category: "Allergy",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "6",
    name: "Omeprazole 20mg",
    description: "Reduces the amount of acid your stomach makes. Used for treating heartburn and acid reflux.",
    price: 14.99,
    stock: 60,
    category: "Digestive Health",
    image: "https://images.unsplash.com/photo-1515543977598-963a4369527f?auto=format&fit=crop&q=80&w=400",
  },
];

export const MOCK_USERS: User[] = [
  {
    id: "admin",
    name: "Admin User",
    email: "admin@medicare.com",
    password: "admin",
    role: "admin",
  },
  {
    id: "user",
    name: "John Doe",
    email: "user@medicare.com",
    password: "user",
    role: "user",
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord_1",
    userId: "user",
    items: [
      { medicineId: "1", quantity: 2, price: 5.99 },
      { medicineId: "3", quantity: 1, price: 8.99 },
    ],
    total: 20.97,
    status: "Delivered",
    date: new Date("2024-11-20T10:30:00").toISOString(),
  },
  {
    id: "ord_2",
    userId: "user",
    items: [{ medicineId: "4", quantity: 1, price: 6.49 }],
    total: 6.49,
    status: "Processing",
    date: new Date().toISOString(),
  },
];
