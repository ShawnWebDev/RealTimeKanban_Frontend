interface ButtonProps {
  children: string;
  action: () => void;
  classes?: string;
}

export default function MainButton({
  children,
  action,
  classes = "",
}: ButtonProps) {
  return (
    <button
      className={`border border-lime-500 rounded-md p-1.5 cursor-pointer hover:bg-mist-900 ${classes}`}
      onClick={action}
    >
      {children}
    </button>
  );
}
