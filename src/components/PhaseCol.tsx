import { memo, useCallback } from "react";
import TaskCard from "./TaskCard";
import type { Column } from "../types/boardTypes";
import MainButton from "./MainButton";

interface ColumnProps {
  isFirstPhase: boolean;
  column: Column;
  onAddTask: (id: string) => void;
  onDeleteCard: (cardId: string, columnId: string) => void;
}

export default memo(function PhaseCol({
  isFirstPhase,
  column,
  onAddTask,
  onDeleteCard,
}: ColumnProps) {
  const handleDeleteCard = useCallback(
    (cardId: string) => onDeleteCard(cardId, column.id),
    [onDeleteCard, column.id],
  );

  return (
    <div className="flex flex-col gap-5 border border-cyan-700 p-1.5 rounded-md">
      <h2 className="border-b text-xl">{column.title}</h2>
      <div className="flex flex-col gap-1.5">
        {column.cards.map((card) => (
          <TaskCard key={card.id} card={card} onDeleteCard={handleDeleteCard} />
        ))}
      </div>
      {isFirstPhase && (
        <MainButton action={() => onAddTask(column.id)}>
          + New Card +
        </MainButton>
      )}
    </div>
  );
});
