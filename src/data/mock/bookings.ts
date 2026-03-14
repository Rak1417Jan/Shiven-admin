import type { Booking } from "@/types/admin";

export const mockBookings: Booking[] = [
  { id: "b-1", customerName: "Amit Kumar", astrologerName: "Pandit Rajesh Sharma", service: "Birth Chart Reading", dateTime: "2025-02-26 10:30", amount: 500, status: "CONFIRMED" },
  { id: "b-2", customerName: "Priya Patel", astrologerName: "Guruji Anil Bhatt", service: "Match Making", dateTime: "2025-02-25 14:00", amount: 1200, status: "COMPLETED" },
  { id: "b-3", customerName: "Rahul Sharma", astrologerName: "Pandit Rajesh Sharma", service: "Career Consultation", dateTime: "2025-02-24 11:00", amount: 800, status: "CANCELLED" },
  { id: "b-4", customerName: "Sneha Gupta", astrologerName: "Dr. Priya Mehta", service: "Wealth Analysis", dateTime: "2025-02-23 16:00", amount: 1500, status: "COMPLETED" },
];
