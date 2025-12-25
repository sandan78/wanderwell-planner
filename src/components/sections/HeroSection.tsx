import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] bg-gradient-hero overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container relative z-10 flex flex-col items-center justify-center py-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
          <Heart className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground">
            Emotional Travel Intelligence • Feel-First Journey
          </span>
          <Sparkles className="h-4 w-4 text-primary" />
        </div>

        <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
          <span className="text-foreground">Journey</span>
          <br />
          <span className="text-foreground">Beyond</span>
          <br />
          <span className="text-gradient-coral">Emotions</span>
        </h1>

        <p className="mb-8 max-w-2xl text-muted-foreground">
          Discover your <span className="text-gradient-cyan">emotional compass</span> and let your feelings guide you to{" "}
          <span className="text-gradient-cyan">extraordinary destinations</span>.
          <br />
          Travel that <span className="text-gradient-emerald">heals, inspires & transforms</span> your soul.
        </p>

        <div className="flex gap-4">
          <Link to="/discover">
            <Button size="lg" className="animate-pulse-glow">
              Start Your Journey
            </Button>
          </Link>
          <Link to="/discover">
            <Button size="lg" variant="outline">
              Discover Emotions
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
