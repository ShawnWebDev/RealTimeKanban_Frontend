import BoardHead from "../components/BoardHead";
import ColumnContainer from "../components/ColumnContainer";
import { useState, useCallback } from "react";
import { mockColumns } from "../mockdata";
import type { Column, Card } from "../types/boardTypes";

export default function BoardPage() {
  const [columns, setColumns] = useState<Column[]>(mockColumns);

  const handleAddColumn = useCallback(() => {
    const newCol: Column = {
      id: crypto.randomUUID(),
      title: "New Phase",
      cards: [],
    };
    setColumns((prevCols) => [...prevCols, newCol]);
  }, []);

  const handleAddTask = useCallback((colId: string) => {
    const newCard: Card = {
      id: crypto.randomUUID(),
      title: "New Card",
      description: "Add task description",
    };
    // setting column with new card only, other columns are the same object.
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId ? { ...col, cards: [...col.cards, newCard] } : col,
      ),
    );
  }, []);

  return (
    <div className="flex flex-col gap-5 p-5">
      <BoardHead onAddColumn={handleAddColumn} />
      <ColumnContainer columns={columns} handleAddTask={handleAddTask} />
    </div>
  );
}
