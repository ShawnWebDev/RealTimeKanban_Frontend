import type { Card } from "../types/boardTypes";
import React, { useState } from "react";
import MainButton from "./MainButton";

interface CardProps {
  card: Card;
  onDeleteCard: (id: string) => void;
}

function TaskCard({ card, onDeleteCard }: CardProps) {
  const [edit, setEdit] = useState<boolean>(false);
  const [titleEdit, setTitleEdit] = useState<string>(card.title);
  const [descEdit, setDescEdit] = useState<string>(card.description);

  const handleCardEdit = () => {
    // let editedCard: Card = {
    //   id: card.id,
    //   title: titleEdit,
    //   description: descEdit,
    // };
    setEdit(!edit);
    // send to api for validation and update db
  };

  return (
    <div className="border rounded-md p-1.5">
      {edit ? (
        <>
          <form className="flex flex-col gap-0.5">
            {/*figure out why label not on new line??*/}
            <label htmlFor={card.id + "_title"}>
              <b>Title:</b>
            </label>
            <input
              id={card.id + "_title"}
              name={card.id + "_title"}
              type="text"
              value={titleEdit}
              onChange={(e) => setTitleEdit(e.target.value)}
              className="border rounded-md border-lime-200 p-0.5"
            ></input>
            <label htmlFor="description">
              <b>Description:</b>
            </label>
            <textarea
              name="description"
              value={descEdit}
              onChange={(e) => setDescEdit(e.target.value)}
              className="border rounded-md border-lime-200 p-0.5"
            ></textarea>
            <MainButton action={handleCardEdit}>Confirm</MainButton>
          </form>
        </>
      ) : (
        <>
          <header>
            <h3 className="border-b text-lg">{titleEdit}</h3>
          </header>
          <p>{descEdit}</p>
          <MainButton action={() => setEdit(!edit)}>Edit</MainButton>
          <MainButton action={() => onDeleteCard(card.id)}>Delete</MainButton>
        </>
      )}
    </div>
  );
}

export default React.memo(TaskCard);
