
interface ButtonProps {
  label: string;
  variant?: "dark" | "gray" | "orange";
  span?: number;
  onClick?: () => void;

  // Standard mouse/touch events (for long-press AC)
  onMouseDown?: () => void;
  onMouseUp?: () => void;
  onTouchStart?: () => void;
  onTouchEnd?: () => void;
}

export default function Button({
  label,
  variant = "dark",
  span = 1,
  onClick,
  onMouseDown,
  onMouseUp,
  onTouchStart,
  onTouchEnd,
}: ButtonProps) {
  const baseClass =
    "text-2xl rounded-full h-16 flex items-center justify-center active:opacity-70 transition";

  const variantClass = variant === "orange"
      ? "bg-orange-500 text-white hover:bg-orange-600"
      : "bg-gray-300 text-black hover:bg-gray-400";
  

  // Tailwind col-span workaround
 
  return (
    <button
      className={`${baseClass} ${variantClass} col-span- ${span}`}
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {label}
    </button>
  );
}
