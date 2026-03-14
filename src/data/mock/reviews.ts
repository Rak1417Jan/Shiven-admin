export interface Review {
  id: string;
  astrologerId: string;
  astrologerName: string;
  customerName: string;
  rating: number;
  comment: string;
  service: string;
  createdAt: string;
}

export interface Feedback {
  id: string;
  type: "general" | "bug" | "feature";
  message: string;
  email?: string;
  status: "OPEN" | "RESOLVED";
  createdAt: string;
}

export const mockReviews: Review[] = [
  {
    id: "r1",
    astrologerId: "a1",
    astrologerName: "Dr. Sharma",
    customerName: "Priya K.",
    rating: 5,
    comment: "Very accurate predictions. Will book again.",
    service: "Kundli",
    createdAt: "2025-02-20T10:00:00Z",
  },
  {
    id: "r2",
    astrologerId: "a2",
    astrologerName: "Pandit Ji",
    customerName: "Rahul M.",
    rating: 4,
    comment: "Good session, slightly delayed.",
    service: "Tarot",
    createdAt: "2025-02-19T14:30:00Z",
  },
];

export const mockFeedback: Feedback[] = [
  {
    id: "f1",
    type: "general",
    message: "App is great but need dark mode.",
    email: "user@example.com",
    status: "OPEN",
    createdAt: "2025-02-22T09:00:00Z",
  },
  {
    id: "f2",
    type: "bug",
    message: "Payment failed but amount deducted.",
    status: "RESOLVED",
    createdAt: "2025-02-21T11:00:00Z",
  },
];
