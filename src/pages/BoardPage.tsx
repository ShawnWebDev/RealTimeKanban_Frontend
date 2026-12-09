import BoardHead from "../components/BoardHead";
import ColumnContainer from "../components/ColumnContainer";
import { useState } from "react";
import type { Board } from "../types/boardTypes";
import { mockBoard } from "../mockdata";

export default function BoardPage() {
  // useEffect for init then SSE for changes?
  const [board, setBoard] = useState<Board>(mockBoard);

  // edit board title, description
  return (
    <div className="flex flex-col gap-5 p-5">
      <BoardHead />
      <ColumnContainer boardId={board.id} />
    </div>
  );
}
