import TaskCard from "./TaskCard";
import type { Column, Card } from "../types/boardTypes";
import MainButton from "./MainButton";

interface ColumnProps {
  index: number;
  column: Column;
  cards: Card[];
  onAddTask: (id: string) => void;
}

export default function PhaseCol({
  index,
  column,
  cards,
  onAddTask,
}: ColumnProps) {
  return (
    <div className="flex flex-col gap-5 border border-cyan-700 p-1.5 rounded-md">
      <h2 className="border-b text-xl">{column.title}</h2>
      <div className="flex flex-col gap-1.5">
        {cards.map((card) => (
          <TaskCard key={card.id} card={card} />
        ))}
      </div>
      {index === 0 && (
        <MainButton action={() => onAddTask(column.id)}>
          + New Card +
        </MainButton>
      )}
    </div>
  );
}
