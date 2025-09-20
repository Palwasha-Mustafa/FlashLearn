import type { User, Category } from "./types";

export const initialUsers: User[] = [
  {
    id: "1",
    email: "admin@local",
    password: "admin",
    isAdmin: true,
    purchasedCategories: [],
  },
];

export const initialCategories: Category[] = [
  { id: "c1", name: "Verbs", locked: true },
  { id: "c2", name: "Nouns", locked: true },
  { id: "c3", name: "Adjectives", locked: true },
];