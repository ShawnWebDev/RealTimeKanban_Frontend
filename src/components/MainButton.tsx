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
      className={`border-2 border-mist-600 rounded-md p-1.5 cursor-pointer bg-mist-600 hover:bg-mist-900 ${classes}`}
      onClick={action}
    >
      {children}
    </button>
  );
}
