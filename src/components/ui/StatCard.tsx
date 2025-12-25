import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon?: ReactNode;
  value: string;
  label: string;
  variant?: "default" | "primary" | "coral" | "cyan" | "emerald";
  className?: string;
}

const variantStyles = {
  default: "text-foreground",
  primary: "text-primary",
  coral: "text-orange-400",
  cyan: "text-cyan-400",
  emerald: "text-emerald-400",
};

export const StatCard = ({ icon, value, label, variant = "default", className }: StatCardProps) => {
  return (
    <div className={cn("flex flex-col items-center gap-2 rounded-xl bg-secondary/50 px-6 py-4", className)}>
      {icon && <div className="text-muted-foreground">{icon}</div>}
      <span className={cn("text-2xl font-bold", variantStyles[variant])}>{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
};
