import { Heart, Sparkles, Plane, MapPin, Compass, Camera, Mountain, Palmtree, Ship } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] bg-gradient-hero overflow-hidden flex items-center justify-center">
      {/* Background glow effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full" />
      </div>

      {/* Left side floating elements */}
      <div className="absolute left-0 top-0 h-full w-1/4 pointer-events-none hidden lg:block">
        {/* Floating cards/icons on left */}
        <div className="absolute top-[15%] left-[10%] animate-float-slow">
          <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 backdrop-blur-sm border border-white/10 p-4 shadow-xl">
            <Plane className="h-8 w-8 text-cyan-400" />
          </div>
        </div>
        
        <div className="absolute top-[35%] left-[25%] animate-float-medium">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 backdrop-blur-sm border border-white/10 p-3 shadow-xl">
            <Mountain className="h-6 w-6 text-emerald-400" />
          </div>
        </div>

        <div className="absolute top-[55%] left-[8%] animate-float-fast">
          <div className="rounded-full bg-gradient-to-br from-violet-500/20 to-pink-500/10 backdrop-blur-sm border border-white/10 p-4 shadow-xl">
            <Camera className="h-7 w-7 text-violet-400" />
          </div>
        </div>

        <div className="absolute top-[75%] left-[20%] animate-float-slow">
          <div className="rounded-xl bg-gradient-to-br from-orange-500/20 to-yellow-500/10 backdrop-blur-sm border border-white/10 p-3 shadow-xl">
            <Compass className="h-5 w-5 text-orange-400" />
          </div>
        </div>

        {/* Decorative lines/paths */}
        <svg className="absolute top-[20%] left-[5%] w-48 h-48 opacity-20" viewBox="0 0 100 100">
          <path d="M10,50 Q30,20 50,50 T90,50" stroke="url(#gradient1)" strokeWidth="0.5" fill="none" strokeDasharray="2,2" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating destination preview */}
        <div className="absolute bottom-[20%] left-[5%] animate-float-medium">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl w-32 transform -rotate-6">
            <img 
              src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=200" 
              alt="Kerala backwaters" 
              className="w-full h-20 object-cover"
            />
            <div className="bg-black/60 backdrop-blur-sm p-2">
              <p className="text-xs text-white font-medium">Kerala</p>
              <p className="text-[10px] text-gray-400">Backwaters</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side floating elements */}
      <div className="absolute right-0 top-0 h-full w-1/4 pointer-events-none hidden lg:block">
        {/* Floating cards/icons on right */}
        <div className="absolute top-[20%] right-[15%] animate-float-medium">
          <div className="rounded-2xl bg-gradient-to-br from-pink-500/20 to-violet-500/10 backdrop-blur-sm border border-white/10 p-4 shadow-xl">
            <MapPin className="h-7 w-7 text-pink-400" />
          </div>
        </div>

        <div className="absolute top-[40%] right-[8%] animate-float-fast">
          <div className="rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/10 backdrop-blur-sm border border-white/10 p-3 shadow-xl">
            <Palmtree className="h-6 w-6 text-amber-400" />
          </div>
        </div>

        <div className="absolute top-[60%] right-[22%] animate-float-slow">
          <div className="rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 backdrop-blur-sm border border-white/10 p-3 shadow-xl">
            <Ship className="h-5 w-5 text-cyan-400" />
          </div>
        </div>

        {/* Decorative curved path */}
        <svg className="absolute top-[30%] right-[5%] w-40 h-40 opacity-20" viewBox="0 0 100 100">
          <path d="M90,20 Q60,40 80,70 T50,90" stroke="url(#gradient2)" strokeWidth="0.5" fill="none" strokeDasharray="2,2" />
          <defs>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating destination preview */}
        <div className="absolute top-[12%] right-[5%] animate-float-slow">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl w-32 transform rotate-6">
            <img 
              src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=200" 
              alt="Ooty hills" 
              className="w-full h-20 object-cover"
            />
            <div className="bg-black/60 backdrop-blur-sm p-2">
              <p className="text-xs text-white font-medium">Tamil Nadu</p>
              <p className="text-[10px] text-gray-400">Hill Stations</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[25%] right-[10%] animate-float-fast">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl w-28 transform rotate-3">
            <img 
              src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=200" 
              alt="Bangalore garden" 
              className="w-full h-16 object-cover"
            />
            <div className="bg-black/60 backdrop-blur-sm p-2">
              <p className="text-xs text-white font-medium">Bangalore</p>
              <p className="text-[10px] text-gray-400">Gardens</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="container relative z-10 flex flex-col items-center justify-center py-16 text-center max-w-4xl">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5">
          <Heart className="h-4 w-4 text-cyan-400" />
          <span className="text-sm text-gray-300">
            Emotional Travel Intelligence • Feel-First Journey
          </span>
          <Sparkles className="h-4 w-4 text-cyan-400" />
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight italic">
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
        
        <p className="mb-8 text-lg md:text-xl text-gray-400">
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
