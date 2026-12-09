import PhaseCol from "../components/PhaseCol";
import MainButton from "./MainButton";
import type { Column, Card } from "../types/boardTypes";
import { mockColumns } from "../mockdata";
import { useState, useCallback } from "react";

interface ColumnContainerProps {
  boardId: string;
}

export default function ColumnContainer({ boardId }: ColumnContainerProps) {
  // useEffect or or SSE next?
  const [columns, setColumns] = useState<Column[]>(mockColumns);

  const handleAddColumn = useCallback(() => {
    const newCol: Column = {
      id: crypto.randomUUID(),
      boardId: boardId,
      title: "New Phase",
      cards: [],
    };
    setColumns((prevCols) => [...prevCols, newCol]);
  }, [boardId]);

  const handleAddTask = useCallback((colId: string) => {
    const newCard: Card = {
      id: crypto.randomUUID(),
      title: "New Card",
      description: "Add task description",
    };
    // setting column with new card only, other columns are referencing the same object so they dont re-render.
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId ? { ...col, cards: [...col.cards, newCard] } : col,
      ),
    );
  }, []);

  const handleDeleteTask = useCallback((cardId: string, colId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId
          ? { ...col, cards: col.cards.filter((card) => card.id !== cardId) }
          : col,
      ),
    );
  }, []);

  const handleDeleteColumn = useCallback((colId: string) => {
    setColumns((prev) => prev.filter((col) => colId !== col.id));
  }, []);

  return (
    <>
      <MainButton action={handleAddColumn} classes="border-lime-500">
        + Add New Phase +
      </MainButton>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))] xl:gap-5 sm:gap-2.5">
        {columns.map((col, idx) => (
          <PhaseCol
            key={col.id}
            isFirstPhase={idx === 0}
            column={col}
            onAddTask={handleAddTask}
            onDeleteCard={handleDeleteTask}
            onDeleteColumn={handleDeleteColumn}
          />
        ))}
      </div>
    </>
  );
}
