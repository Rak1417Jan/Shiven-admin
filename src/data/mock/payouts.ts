import type { PayoutRequest } from "@/types/admin";

export const mockPayoutsPending: PayoutRequest[] = [
  { id: "p-1", astrologerName: "Pandit Rajesh Sharma", astrologerId: "sp-1", amount: 15000, bankMasked: "XXXX1234", requestedAt: "2025-02-20T10:00:00Z", status: "PENDING", daysPending: 5 },
  { id: "p-2", astrologerName: "Guruji Anil Bhatt", astrologerId: "sp-2", amount: 8500, bankMasked: "XXXX5678", requestedAt: "2025-02-22T14:00:00Z", status: "PENDING", daysPending: 3 },
];

export const mockPayoutsProcessing: PayoutRequest[] = [
  { id: "p-3", astrologerName: "Pandit Mahesh Joshi", astrologerId: "sp-3", amount: 12000, bankMasked: "XXXX9012", requestedAt: "2025-02-18T09:00:00Z", status: "PROCESSING" },
];

export const mockPayoutsCompleted: PayoutRequest[] = [
  { id: "p-4", astrologerName: "Pandit Rajesh Sharma", astrologerId: "sp-1", amount: 20000, bankMasked: "XXXX1234", requestedAt: "2025-02-10T10:00:00Z", status: "COMPLETED" },
];
