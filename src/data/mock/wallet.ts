export interface WalletTransaction {
  id: string;
  type: "CREDIT" | "DEBIT";
  amount: number;
  description: string;
  createdAt: string;
  userId?: string;
  userName?: string;
}

export const mockWalletBalance = 125000;
export const mockWalletTransactions: WalletTransaction[] = [
  { id: "1", type: "CREDIT", amount: 25000, description: "Platform commission", createdAt: "2025-02-24T10:00:00Z", userId: "admin", userName: "Admin" },
  { id: "2", type: "DEBIT", amount: 5000, description: "Payout to astrologer", createdAt: "2025-02-23T14:00:00Z", userId: "sp-1", userName: "Pandit Rajesh Sharma" },
  { id: "3", type: "CREDIT", amount: 1200, description: "Booking payment from Priya Patel", createdAt: "2025-02-25T14:00:00Z", userId: "c-2", userName: "Priya Patel" },
  { id: "4", type: "DEBIT", amount: 800, description: "Refund to Rahul Sharma", createdAt: "2025-02-24T11:00:00Z", userId: "c-3", userName: "Rahul Sharma" },
];
