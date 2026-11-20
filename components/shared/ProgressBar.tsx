import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  className?: string;
}

export default function ProgressBar({
  value,
  max = 100,
  color = "#D9B565",
  height = 3,
  showLabel = false,
  className,
}: ProgressBarProps) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-parchment/75 mb-1">
          <span>{value} / {max}</span>
          <span>{percent}%</span>
        </div>
      )}
      <div
        className="w-full overflow-hidden bg-parchment/15"
        style={{ height }}
      >
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
