import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] bg-gradient-hero overflow-hidden flex items-center justify-center">
      {/* Background glow effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full" />
      </div>
      
      <div className="container relative z-10 flex flex-col items-center justify-center py-24 text-center">
        {/* Badge */}
        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5">
          <Heart className="h-4 w-4 text-cyan-400" />
          <span className="text-sm text-gray-300">
            Emotional Travel Intelligence • Feel-First Journey
          </span>
          <Sparkles className="h-4 w-4 text-cyan-400" />
        </div>

        {/* Main Heading */}
        <h1 className="mb-8 text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight italic">
          <span className="block text-white">Journey</span>
          <span className="block text-white">Beyond</span>
          <span className="block text-gradient-hero-title">Emotions</span>
        </h1>

        {/* Tagline */}
        <div className="mb-2 text-lg md:text-xl max-w-2xl">
          <span className="text-gradient-cyan font-medium">Discover your emotional compass</span>
          <span className="text-gray-400"> and let your feelings guide you to </span>
          <span className="text-gradient-cyan font-medium">extraordinary destinations</span>
          <span className="text-gray-400">.</span>
        </div>
        
        <p className="mb-10 text-lg md:text-xl text-gray-400">
          Travel that <span className="text-gradient-emerald font-medium">heals, inspires & transforms</span> your soul.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/discover">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-semibold px-8 py-6 text-base rounded-full shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-105"
            >
              Start Your Journey
            </Button>
          </Link>
          <Link to="/discover">
            <Button 
              size="lg" 
              variant="outline"
              className="border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-6 text-base rounded-full backdrop-blur-sm transition-all duration-300 hover:border-white/30"
            >
              Discover Emotions
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
