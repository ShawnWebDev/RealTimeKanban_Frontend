import type { Board, Column } from "./types/boardTypes";

export const mockBoard: Board = {
  id: "board_1",
  title: "Board 1",
  description: "Mockup of a Board data type.",
};

export const mockColumns: Column[] = [
  {
    id: "col_1",
    boardId: mockBoard.id,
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
    boardId: mockBoard.id,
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
    boardId: mockBoard.id,
    title: "REVIEW",
    cards: [],
  },
  {
    id: "col_4",
    boardId: mockBoard.id,
    title: "DONE",
    cards: [],
  },
];
