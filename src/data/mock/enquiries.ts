export interface Enquiry {
  id: string;
  source: string;
  name: string;
  email: string;
  message: string;
  status: "NEW" | "REPLIED" | "CLOSED";
  createdAt: string;
}

export const mockEnquiries: Enquiry[] = [
  {
    id: "e1",
    source: "Website",
    name: "Amit S.",
    email: "amit@example.com",
    message: "Want to know about bulk booking for corporate events.",
    status: "NEW",
    createdAt: "2025-02-24T10:00:00Z",
  },
  {
    id: "e2",
    source: "App",
    name: "Neha P.",
    email: "neha@example.com",
    message: "How to become an astrologer on your platform?",
    status: "REPLIED",
    createdAt: "2025-02-23T14:00:00Z",
  },
];
