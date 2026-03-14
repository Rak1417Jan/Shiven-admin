import type { ServiceListing } from "@/types/admin";

export const mockServiceListings: ServiceListing[] = [
  {
    id: "sl-1",
    name: "Vedic Birth Chart Reading",
    category: "Astrology Consultation",
    providerCount: 25,
    status: "ACTIVE",
    pricingModel: "PER_SESSION",
    avgRating: 4.8,
  },
  {
    id: "sl-2",
    name: "Griha Pravesh Pooja",
    category: "Poojari Services",
    providerCount: 15,
    status: "ACTIVE",
    pricingModel: "FIXED",
    avgRating: 4.9,
  },
  {
    id: "sl-3",
    name: "Plumbing Repair",
    category: "Handyman Services",
    providerCount: 20,
    status: "ACTIVE",
    pricingModel: "HOURLY",
    avgRating: 4.7,
  },
  {
    id: "sl-4",
    name: "Office Vastu Correction",
    category: "Vastu Consultation",
    providerCount: 10,
    status: "INACTIVE",
    pricingModel: "FIXED",
    avgRating: 4.6,
  },
];
