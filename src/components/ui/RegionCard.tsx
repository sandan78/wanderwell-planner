import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { ReactNode } from "react";

interface RegionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  path: string;
  variant: "tamil-nadu" | "kerala" | "bangalore";
  className?: string;
}

const variantStyles = {
  "tamil-nadu": "from-violet-900/80 to-purple-900/80",
  "kerala": "from-emerald-900/80 to-teal-900/80",
  "bangalore": "from-amber-900/80 to-orange-900/80",
};

const buttonStyles = {
  "tamil-nadu": "bg-violet-600 hover:bg-violet-700",
  "kerala": "bg-emerald-600 hover:bg-emerald-700",
  "bangalore": "bg-amber-700 hover:bg-amber-800",
};

export const RegionCard = ({
  icon,
  title,
  description,
  path,
  variant,
  className,
}: RegionCardProps) => {
  return (
    <div
      className={cn(
        "group rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02]",
        `bg-gradient-to-br ${variantStyles[variant]}`,
        className
      )}
    >
      <div className="mb-4 text-4xl">{icon}</div>
      <h3 className="mb-2 text-xl font-bold text-foreground">{title}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      <Link to={path}>
        <Button className={cn("w-full", buttonStyles[variant])}>
          Explore {title}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  );
};
