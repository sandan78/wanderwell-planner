import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmotionButtonProps {
  icon: ReactNode;
  label: string;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
}

export const EmotionButton = ({
  icon,
  label,
  isSelected = false,
  onClick,
  className,
}: EmotionButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 rounded-xl border px-6 py-4 transition-all duration-200",
        isSelected
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
        className
      )}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
};
