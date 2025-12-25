import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "default" | "gradient";
  className?: string;
}

export const FeatureCard = ({
  icon,
  title,
  description,
  variant = "default",
  className,
}: FeatureCardProps) => {
  return (
    <div
      className={cn(
        "rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]",
        variant === "gradient"
          ? "bg-gradient-to-br from-primary/20 to-violet/20 border border-primary/30"
          : "bg-card border border-border",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};
