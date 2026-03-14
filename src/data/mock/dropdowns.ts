export interface DropdownOption {
  id: string;
  value: string;
  label: string;
  order: number;
}

export interface DropdownType {
  id: string;
  name: string;
  slug: string;
  options: DropdownOption[];
}

export const mockDropdownTypes: DropdownType[] = [
  {
    id: "cat",
    name: "Category",
    slug: "category",
    options: [
      { id: "c1", value: "vedic", label: "Vedic", order: 1 },
      { id: "c2", value: "tarot", label: "Tarot", order: 2 },
      { id: "c3", value: "numerology", label: "Numerology", order: 3 },
    ],
  },
  {
    id: "spec",
    name: "Specialization",
    slug: "specialization",
    options: [
      { id: "s1", value: "career", label: "Career", order: 1 },
      { id: "s2", value: "love", label: "Love & Marriage", order: 2 },
      { id: "s3", value: "health", label: "Health", order: 3 },
    ],
  },
  {
    id: "lang",
    name: "Language",
    slug: "language",
    options: [
      { id: "l1", value: "en", label: "English", order: 1 },
      { id: "l2", value: "hi", label: "Hindi", order: 2 },
    ],
  },
];
