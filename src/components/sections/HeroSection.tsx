import { Heart, Sparkles, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] bg-gradient-hero overflow-hidden flex items-center justify-center">
      {/* Background glow effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full" />
      </div>

      {/* Mountains Background */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        {/* Far mountains - darker */}
        <svg className="absolute bottom-0 w-full h-[300px]" viewBox="0 0 1440 300" preserveAspectRatio="none">
          <path 
            d="M0,300 L0,180 L120,140 L240,170 L360,100 L480,150 L600,80 L720,130 L840,60 L960,120 L1080,70 L1200,110 L1320,90 L1440,140 L1440,300 Z" 
            fill="rgba(15, 23, 42, 0.6)"
          />
        </svg>
        
        {/* Mid mountains - medium */}
        <svg className="absolute bottom-0 w-full h-[250px]" viewBox="0 0 1440 250" preserveAspectRatio="none">
          <path 
            d="M0,250 L0,150 L180,100 L300,140 L450,70 L600,120 L750,50 L900,100 L1050,60 L1200,90 L1350,70 L1440,110 L1440,250 Z" 
            fill="rgba(30, 41, 59, 0.7)"
          />
        </svg>
        
        {/* Near mountains - lighter with gradient */}
        <svg className="absolute bottom-0 w-full h-[200px]" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0.1)" />
              <stop offset="100%" stopColor="rgba(15, 23, 42, 0.9)" />
            </linearGradient>
          </defs>
          <path 
            d="M0,200 L0,120 L100,80 L200,110 L350,40 L500,90 L650,30 L800,80 L950,50 L1100,70 L1250,40 L1400,80 L1440,60 L1440,200 Z" 
            fill="url(#mountainGradient)"
          />
        </svg>

        {/* Snow caps on peaks */}
        <svg className="absolute bottom-0 w-full h-[200px]" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path 
            d="M350,40 L370,50 L330,50 Z M650,30 L670,42 L630,42 Z M950,50 L970,62 L930,62 Z M1250,40 L1270,52 L1230,52 Z" 
            fill="rgba(255, 255, 255, 0.3)"
          />
        </svg>
      </div>

      {/* Animated Road/Path */}
      <div className="absolute bottom-0 left-0 right-0 h-[150px] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 150" preserveAspectRatio="none">
          <defs>
            <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="20%" stopColor="rgba(34, 211, 238, 0.3)" />
              <stop offset="80%" stopColor="rgba(16, 185, 129, 0.3)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {/* Winding road */}
          <path 
            d="M-50,150 Q200,100 400,120 T800,80 T1200,100 T1500,70" 
            stroke="url(#roadGradient)" 
            strokeWidth="4" 
            fill="none"
            strokeDasharray="20 10"
            className="animate-pulse"
          />
          {/* Road glow */}
          <path 
            d="M-50,150 Q200,100 400,120 T800,80 T1200,100 T1500,70" 
            stroke="rgba(34, 211, 238, 0.1)" 
            strokeWidth="20" 
            fill="none"
            className="blur-sm"
          />
        </svg>
      </div>

      {/* Flying Airplane */}
      <div className="absolute top-20 right-10 md:right-20 animate-bounce" style={{ animationDuration: '3s' }}>
        <div className="relative">
          <Plane className="w-8 h-8 md:w-12 md:h-12 text-cyan-400 rotate-[-30deg]" />
          {/* Plane trail */}
          <div className="absolute top-1/2 right-full w-20 md:w-32 h-[2px] bg-gradient-to-l from-cyan-400/60 to-transparent" />
          <div className="absolute top-1/2 right-full mt-1 w-16 md:w-24 h-[1px] bg-gradient-to-l from-cyan-400/30 to-transparent" />
        </div>
      </div>

      {/* Second airplane - smaller, different position */}
      <div className="absolute top-40 left-10 md:left-32 opacity-50" style={{ animation: 'pulse 4s ease-in-out infinite' }}>
        <div className="relative">
          <Plane className="w-5 h-5 md:w-7 md:h-7 text-emerald-400 rotate-[15deg]" />
          <div className="absolute top-1/2 left-full w-12 md:w-20 h-[1px] bg-gradient-to-r from-emerald-400/40 to-transparent" />
        </div>
      </div>

      {/* Floating clouds */}
      <div className="absolute top-32 left-[15%] w-20 h-8 bg-white/5 rounded-full blur-xl animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute top-24 right-[25%] w-32 h-10 bg-white/5 rounded-full blur-xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
      <div className="absolute top-48 left-[60%] w-24 h-6 bg-cyan-500/5 rounded-full blur-xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />

      {/* Stars/sparkles */}
      <div className="absolute top-16 left-[20%] w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDuration: '2s' }} />
      <div className="absolute top-28 right-[30%] w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
      <div className="absolute top-36 left-[40%] w-1 h-1 bg-emerald-400 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '1s' }} />
      <div className="absolute top-20 right-[45%] w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1.5s' }} />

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
