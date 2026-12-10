import { memo, useCallback, useState } from "react";
import TaskCard from "./TaskCard";
import type { Column } from "../types/boardTypes";
import MainButton from "./MainButton";

interface ColumnProps {
  isFirstPhase: boolean;
  column: Column;
  onAddTask: (id: string) => void;
  onDeleteCard: (cardId: string, columnId: string) => void;
  onDeleteColumn: (columnId: string) => void;
}

export default memo(function PhaseCol({
  isFirstPhase,
  column,
  onAddTask,
  onDeleteCard,
  onDeleteColumn,
}: ColumnProps) {
  const [edit, setEdit] = useState<boolean>(false);
  const [titleEdit, setTitleEdit] = useState<string>(column.title);

  const handleDeleteCard = useCallback(
    (cardId: string) => onDeleteCard(cardId, column.id),
    [onDeleteCard, column.id],
  );

  const handleColumnEdit = () => {
    setEdit(false);
  };

  return (
    <div className="flex flex-col gap-5 border-2 border-cyan-700 p-1.5 rounded-md">
      <MainButton action={() => onDeleteColumn(column.id)} classes="">
        Remove Phase
      </MainButton>
      {edit ? (
        <>
          <div className="flex justify-between">
            <input
              id={column.id + "_title"}
              name={column.id + "_title"}
              type="text"
              value={titleEdit}
              onChange={(e) => setTitleEdit(e.target.value)}
              className="border rounded-md border-lime-200 flex-1"
            ></input>
            <MainButton action={handleColumnEdit}>Ok</MainButton>
          </div>
        </>
      ) : (
        <div className="flex justify-between">
          <h2 className="border-b text-xl flex-1">{titleEdit}</h2>
          <MainButton action={() => setEdit(true)}>Edit title</MainButton>
        </div>
      )}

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
