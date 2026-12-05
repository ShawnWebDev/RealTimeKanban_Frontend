import MainButton from "./MainButton";

interface BoardHeadProps {
  onAddColumn: () => void;
}

export default function BoardHead({ onAddColumn }: BoardHeadProps) {
  return (
    <>
      <header>
        <h1 className="text-center text-5xl">Kanban</h1>
      </header>
      <MainButton action={onAddColumn} classes="border-lime-500">
        + New Phase +
      </MainButton>
    </>
  );
}
