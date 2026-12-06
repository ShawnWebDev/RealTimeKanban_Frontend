import type { Column } from "./types/boardTypes";

export const mockColumns: Column[] = [
  {
    id: "col_1",
    title: "TO DO",
    cards: [
      {
        id: "card_1",
        title: "Figma Design",
        description: "Low Fidelity Mockup",
      },
      {
        id: "card_4",
        title: "Spring Config",
        description:
          "Setup Spring for data model, REST endpoints, Security JWT",
      },
    ],
  },
  {
    id: "col_2",
    title: "IN PROGRESS",
    cards: [
      {
        id: "card_2",
        title: "ERD Design",
        description: "Design Relational Schema",
      },
      {
        id: "card_3",
        title: "React Mental Model",
        description: "Plan out React project architecture",
      },
    ],
  },
  {
    id: "col_3",
    title: "REVIEW",
    cards: [],
  },
  {
    id: "col_4",
    title: "DONE",
    cards: [],
  },
];
