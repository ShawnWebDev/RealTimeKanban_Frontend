import { useState } from "react";
import BoardHead from "../components/BoardHead";
import PhaseCol from "../components/PhaseCol";
import type { Card, Column } from "../types/boardTypes";
import { mockCards, mockColumns } from "../mockdata";

export default function BoardPage() {
  const [columns, setColumns] = useState<Column[]>(mockColumns);
  const [cards, setCards] = useState<Card[]>(mockCards);

  const handleAddColumn = () => {
    const newCol: Column = {
      id: crypto.randomUUID(),
      title: "New Phase",
    };
    setColumns((prevCols) => [...prevCols, newCol]);
  };

  const handleAddTask = (colId: string) => {
    console.log("col id:", colId);
    const newCard: Card = {
      id: crypto.randomUUID(),
      title: "New Card",
      description: "",
      columnId: colId,
    };
    setCards((prevCards) => [...prevCards, newCard]);
  };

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
            cards={cards.filter((card) => card.columnId === col.id)}
            onAddTask={handleAddTask}
          />
        ))}
      </div>
    </div>
  );
}
