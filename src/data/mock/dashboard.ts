import type {
  DashboardStats,
  CategoryPerformance,
  ActivityItem,
} from "@/types/admin";

export const mockDashboardStats: DashboardStats = {
  totalUsers: 12458,
  activeAstrologers: 542,
  monthlyBookings: 8932,
  totalRevenue: 5420000,
  pendingApprovals: 8,
  pendingPayouts: 12,
};

export const mockMonthlyRevenue = [
  { month: "Jan", revenue: 400 },
  { month: "Feb", revenue: 300 },
  { month: "Mar", revenue: 600 },
  { month: "Apr", revenue: 800 },
  { month: "May", revenue: 500 },
  { month: "Jun", revenue: 700 },
  { month: "Jul", revenue: 900 },
  { month: "Aug", revenue: 850 },
  { month: "Sep", revenue: 1100 },
  { month: "Oct", revenue: 1000 },
  { month: "Nov", revenue: 1200 },
  { month: "Dec", revenue: 1500 },
];

export const mockBookingTrends = [
  { month: "Jan", bookings: 1200 },
  { month: "Feb", bookings: 1500 },
  { month: "Mar", bookings: 1300 },
  { month: "Apr", bookings: 1700 },
  { month: "May", bookings: 1600 },
  { month: "Jun", bookings: 2000 },
  { month: "Jul", bookings: 2100 },
  { month: "Aug", bookings: 1900 },
  { month: "Sep", bookings: 2300 },
  { month: "Oct", bookings: 2200 },
  { month: "Nov", bookings: 2500 },
  { month: "Dec", bookings: 2800 },
];

export const mockProviderGrowth = [
  { month: "Jan", providers: 40 },
  { month: "Feb", providers: 45 },
  { month: "Mar", providers: 50 },
  { month: "Apr", providers: 55 },
  { month: "May", providers: 60 },
  { month: "Jun", providers: 65 },
  { month: "Jul", providers: 70 },
  { month: "Aug", providers: 75 },
  { month: "Sep", providers: 80 },
  { month: "Oct", providers: 85 },
  { month: "Nov", providers: 90 },
  { month: "Dec", providers: 95 },
];

export const mockCustomerGrowth = [
  { month: "Jan", customers: 1500 },
  { month: "Feb", customers: 1600 },
  { month: "Mar", customers: 1750 },
  { month: "Apr", customers: 1900 },
  { month: "May", customers: 2000 },
  { month: "Jun", customers: 2200 },
  { month: "Jul", customers: 2400 },
  { month: "Aug", customers: 2600 },
  { month: "Sep", customers: 2800 },
  { month: "Oct", customers: 3000 },
  { month: "Nov", customers: 3200 },
  { month: "Dec", customers: 3500 },
];

export const mockSubscriptionGrowth = [
  { month: "Jan", subscriptions: 100 },
  { month: "Feb", subscriptions: 110 },
  { month: "Mar", subscriptions: 120 },
  { month: "Apr", subscriptions: 130 },
  { month: "May", subscriptions: 140 },
  { month: "Jun", subscriptions: 150 },
  { month: "Jul", subscriptions: 160 },
  { month: "Aug", subscriptions: 170 },
  { month: "Sep", subscriptions: 180 },
  { month: "Oct", subscriptions: 190 },
  { month: "Nov", subscriptions: 200 },
  { month: "Dec", subscriptions: 210 },
];

export const mockCategoryPerformance: CategoryPerformance[] = [
  { category: "Astrology", activeProviders: 185, bookings: 3245, revenue: 1850000, avgRating: 4.7, growth: "12%" },
  { category: "Poojari Services", activeProviders: 124, bookings: 2156, revenue: 1520000, avgRating: 4.8, growth: "8%" },
  { category: "Handyman", activeProviders: 198, bookings: 2987, revenue: 1680000, avgRating: 4.6, growth: "15%" },
  { category: "Vastu", activeProviders: 35, bookings: 544, revenue: 370000, avgRating: 4.9, growth: "22%" },
];

export const mockActivity: ActivityItem[] = [
  { id: "1", type: "registration", title: "New registration", description: "Pandit Mahesh Joshi (Astrologer) — 5 min ago", time: "5 min ago" },
  { id: "2", type: "booking", title: "High-value booking", description: "Premium consultation ₹25,000 — 12 min ago", time: "12 min ago" },
  { id: "3", type: "complaint", title: "Customer complaint", description: "Service delay reported by Amit Kumar — 25 min ago", time: "25 min ago" },
  { id: "4", type: "payout", title: "Payout requested", description: "Pandit Rajesh Sharma — ₹15,000 — 1 hour ago", time: "1 hour ago" },
  { id: "5", type: "registration", title: "New registration", description: "Guruji Anil Bhatt (Astrologer) — 2 hours ago", time: "2 hours ago" },
];
