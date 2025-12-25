import { MapPin, Clock, ArrowRight, Plus } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  description: string;
  duration?: string;
  className?: string;
}

export const DestinationCard = ({
  image,
  title,
  location,
  description,
  duration,
  className,
}: DestinationCardProps) => {
  return (
    <div className={cn("group overflow-hidden rounded-xl bg-card card-hover", className)}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        
        <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{location}</span>
        </div>
        
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{description}</p>
        
        {duration && (
          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{duration}</span>
          </div>
        )}
        
        <div className="mt-4 flex gap-2">
          <Button size="sm" className="flex-1">
            Explore
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Get Going
          </Button>
          <Button size="sm" variant="ghost">
            <Plus className="h-4 w-4" />
            Add Plan
          </Button>
        </div>
      </div>
    </div>
  );
};
