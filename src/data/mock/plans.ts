export interface SubscriberPlan {
  id: string;
  name: string;
  price: number;
  interval: "monthly" | "yearly";
  features: string[];
  maxListings: number;
  status: "ACTIVE" | "ARCHIVED";
}

export const mockSubscriberPlans: SubscriberPlan[] = [
  {
    id: "1",
    name: "Basic",
    price: 499,
    interval: "monthly",
    features: ["5 listings", "Basic support", "Profile page"],
    maxListings: 5,
    status: "ACTIVE",
  },
  {
    id: "2",
    name: "Pro",
    price: 1299,
    interval: "monthly",
    features: ["20 listings", "Priority support", "Featured placement", "Reports"],
    maxListings: 20,
    status: "ACTIVE",
  },
  {
    id: "3",
    name: "Enterprise",
    price: 4999,
    interval: "monthly",
    features: ["Unlimited listings", "Dedicated support", "API access", "Custom branding"],
    maxListings: -1,
    status: "ACTIVE",
  },
];
