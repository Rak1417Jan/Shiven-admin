import type { Customer } from "@/types/admin";

export const mockCustomers: Customer[] = [
  { id: "c-1", name: "Amit Kumar", email: "amit@example.com", phone: "+91 98765 11111", walletBalance: 2500, bookingCount: 12, status: "ACTIVE" },
  { id: "c-2", name: "Priya Patel", email: "priya@example.com", phone: "+91 98765 22222", walletBalance: 500, bookingCount: 5, status: "ACTIVE" },
  { id: "c-3", name: "Rahul Sharma", email: "rahul@example.com", phone: "+91 98765 33333", walletBalance: 0, bookingCount: 28, status: "ACTIVE" },
  { id: "c-4", name: "Sneha Gupta", email: "sneha@example.com", phone: "+91 98765 44444", walletBalance: 10000, bookingCount: 3, status: "BLOCKED" },
];
