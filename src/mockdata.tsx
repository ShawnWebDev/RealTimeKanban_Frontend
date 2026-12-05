import type { Card, Column } from "./types/boardTypes";

export const mockColumns: Column[] = [
  {
    id: "col_1",
    title: "TO DO",
  },
  {
    id: "col_2",
    title: "IN PROGRESS",
  },
  {
    id: "col_3",
    title: "REVIEW",
  },
  {
    id: "col_4",
    title: "DONE",
  },
];

export const mockCards: Card[] = [
  {
    id: "card_1",
    title: "Figma Design",
    description: "Low Fidelity Mockup",
    columnId: "col_2",
  },
  {
    id: "card_2",
    title: "ERD Design",
    description: "Design Relational Schema",
    columnId: "col_2",
  },
  {
    id: "card_3",
    title: "React Mental Model",
    description: "Plan out React project architecture",
    columnId: "col_2",
  },
  {
    id: "card_4",
    title: "Supabase Config",
    description: "Setup Supabase for database, user accounts, RLS",
    columnId: "col_1",
  },
];
