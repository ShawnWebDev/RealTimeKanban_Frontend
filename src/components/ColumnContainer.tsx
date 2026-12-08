import PhaseCol from "../components/PhaseCol";
import type { Column } from "../types/boardTypes";

interface ColumnContainerProps {
  columns: Column[];
  handleAddTask: (id: string) => void;
  handleDeleteTask: (cardId: string, columnId: string) => void;
}

export default function ColumnContainer({
  columns,
  handleAddTask,
  handleDeleteTask,
}: ColumnContainerProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))] xl:gap-5 sm:gap-2.5">
      {columns.map((col, idx) => (
        <PhaseCol
          key={col.id}
          isFirstPhase={idx === 0}
          column={col}
          onAddTask={handleAddTask}
          onDeleteCard={handleDeleteTask}
        />
      ))}
    </div>
  );
}
