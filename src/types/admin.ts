export type AstrologerStatus = "PENDING" | "APPROVED" | "SUSPENDED" | "REJECTED" | "BLOCKED";

export interface Astrologer {
  id: string;
  name: string;
  phone: string;
  email: string;
  category: string;
  location: string;
  rating: number;
  totalBookings: number;
  status: AstrologerStatus;
  kycVerified: boolean;
  experience: number;
  specializations: string[];
  languages: string[];
  bio: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  walletBalance: number;
  bookingCount: number;
  status: "ACTIVE" | "BLOCKED";
}

export interface Booking {
  id: string;
  customerName: string;
  astrologerName: string;
  service: string;
  dateTime: string;
  amount: number;
  status: string;
}

export interface PayoutRequest {
  id: string;
  astrologerName: string;
  astrologerId: string;
  amount: number;
  bankMasked: string;
  requestedAt: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "HOLD" | "REJECTED";
  daysPending?: number;
}

export interface CategoryPerformance {
  category: string;
  activeProviders: number;
  bookings: number;
  revenue: number;
  avgRating: number;
  growth?: string;
}

export interface ActivityItem {
  id: string;
  type: "registration" | "booking" | "payout" | "complaint";
  title: string;
  description: string;
  time: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeAstrologers: number;
  monthlyBookings: number;
  totalRevenue: number;
  pendingApprovals: number;
  pendingPayouts: number;
}

export interface RevenueSummary {
  grossRevenue: number;
  platformCommission: number;
  astrologerPayouts: number;
  netRevenue: number;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
  status: "ACTIVE" | "DEACTIVATED";
  lastLogin?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  status: "ACTIVE" | "INACTIVE";
  serviceCount: number;
}

export interface ServiceListing {
  id: string;
  name: string;
  category: string;
  providerCount: number;
  status: "ACTIVE" | "INACTIVE";
  pricingModel: "HOURLY" | "FIXED" | "PER_SESSION";
  avgRating: number;
}

export interface WalletTransaction {
  id: string;
  type: "CREDIT" | "DEBIT";
  amount: number;
  description: string;
  createdAt: string;
  userId: string; // Customer or Provider ID
  userName: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  customerName: string;
  assignedStaff?: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  createdAt: string;
  updatedAt: string;
}
