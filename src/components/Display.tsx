
interface DisplayProps {
  value: string;
  className?: string; // ✅ allow custom classes
}

export default function Display({ value, className }: DisplayProps) {
  return (
    <div
      className={`w-full bg-gray-900 text-white rounded-xl p-4 text-right text-3xl font-mono ${className}`}
    >
      {value}
    </div>
  );
}
