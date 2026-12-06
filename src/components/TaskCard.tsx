import type { Card } from "../types/boardTypes";
import React from "react";

interface CardProps {
  card: Card;
}

function TaskCard({ card }: CardProps) {
  return (
    <div className="border rounded-md p-1.5">
      <header>
        <h3 className="border-b text-lg">{card.title}</h3>
      </header>
      <p>{card.description}</p>
      {/*add delete card*/}
    </div>
  );
}

export default React.memo(TaskCard);
