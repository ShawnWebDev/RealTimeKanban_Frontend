import { useCallback, useState } from "react";
import BoardHead from "../components/BoardHead";
import PhaseCol from "../components/PhaseCol";
import type { Card, Column } from "../types/boardTypes";
import { mockColumns } from "../mockdata";

export default function BoardPage() {
  const [columns, setColumns] = useState<Column[]>(mockColumns);

  const handleAddColumn = () => {
    const newCol: Column = {
      id: crypto.randomUUID(),
      title: "New Phase",
      cards: [],
    };
    setColumns((prevCols) => [...prevCols, newCol]);
  };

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
      {/* grid that fills in next row when space runs out */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))] xl:gap-5 sm:gap-2.5">
        {columns.map((col, idx) => (
          <PhaseCol
            key={col.id}
            index={idx}
            column={col}
            onAddTask={handleAddTask}
          />
        ))}
      </div>
    </div>
  );
}
