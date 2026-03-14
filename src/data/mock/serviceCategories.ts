import type { ServiceCategory } from "@/types/admin";

export const mockServiceCategories: ServiceCategory[] = [
  {
    id: "sc-1",
    name: "Astrology Consultation",
    description: "Consultations based on Vedic astrology principles.",
    status: "ACTIVE",
    serviceCount: 50,
  },
  {
    id: "sc-2",
    name: "Poojari Services",
    description: "Religious rituals and ceremonies performed by experienced poojaris.",
    status: "ACTIVE",
    serviceCount: 30,
  },
  {
    id: "sc-3",
    name: "Handyman Services",
    description: "Home repair and maintenance services.",
    status: "ACTIVE",
    serviceCount: 45,
  },
  {
    id: "sc-4",
    name: "Vastu Consultation",
    description: "Guidance on Vastu Shastra for home and office.",
    status: "INACTIVE",
    serviceCount: 20,
  },
];
