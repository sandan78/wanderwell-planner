import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/StatCard";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { MapPin, Star, Clock, Landmark, Music, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const destinations = [
  {
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600",
    title: "Ooty",
    location: "Tamil Nadu",
    description: "Escape to the serene hill station of Ooty with its tea gardens, misty mountains, and colonial charm for a tranquil mountain retreat.",
    duration: "2-3 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1621621069192-c1ac08ec4d8b?w=600",
    title: "Mahabalipuram",
    location: "Tamil Nadu",
    description: "Discover ancient rock-cut temples and sculptures while enjoying peaceful beachside walks at this UNESCO World Heritage site.",
    duration: "1 Day",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    title: "Kodaikanal",
    location: "Tamil Nadu",
    description: "The 'Princess of Hill Stations' offers misty lakes, pine forests, and cozy another perfect for quiet couples getaways.",
    duration: "2-3 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600",
    title: "Kanyakumari",
    location: "Tamil Nadu",
    description: "Experience the magical convergence of three seas at India's southernmost tip, a spiritual haven for soul-seekers.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1590579491624-f98f36d4c763?w=600",
    title: "Yercaud",
    location: "Tamil Nadu",
    description: "A lesser-known gem in the Shevaroy Hills, perfect for those seeking solitude amid coffee plantations and serene lakes.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=600",
    title: "Thanjavur",
    location: "Tamil Nadu",
    description: "Immerse yourself in the heart of Chola heritage with majestic Brihadeeswara Temple, classical music, and traditional art forms.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600",
    title: "Madurai",
    location: "Tamil Nadu",
    description: "Discover the divine energy of Meenakshi Temple and immerse in the vibrant temple city culture and traditions.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    title: "Rameswaram",
    location: "Tamil Nadu",
    description: "Walk along calm sacred island beaches with pristine beaches and ancient temples offering deep meditative experiences.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600",
    title: "Pondicherry",
    location: "Tamil Nadu",
    description: "Experience French colonial charm mixed with spiritual ashrams in Australia-styled cafes and peaceful beaches.",
    duration: "2-3 Days",
  },
];

const features = [
  {
    icon: <Landmark className="h-8 w-8" />,
    title: "Dravidian Architecture",
    description: "Marvel at towering gopurams and intricate stone carvings that have stood for millennia.",
  },
  {
    icon: <Music className="h-8 w-8" />,
    title: "Classical Arts Heritage",
    description: "Experience Bharatanatyam, Carnatic music, and traditional performances to the temple.",
  },
  {
    icon: <Mountain className="h-8 w-8" />,
    title: "Diverse Landscapes",
    description: "From misty hill stations to golden beaches, nature's canvas in serene hues.",
  },
];

const TamilNadu = () => {
  return (
    <Layout>
      {/* Hero Section with Glassmorphism */}
      <section className="relative min-h-[70vh] bg-gradient-tamil-nadu overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/20 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-violet-600/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-indigo-600/10 blur-[80px] rounded-full" />
        
        <div className="container relative z-10 flex flex-col items-center justify-center py-20">
          {/* Glass Card Container */}
          <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-14 text-center shadow-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/20 px-5 py-2">
              <Landmark className="h-4 w-4 text-violet-400" />
              <span className="text-sm font-medium text-violet-300">Tamil Nadu Heritage</span>
            </div>

            <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-white">Tamil Nadu's</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">Timeless Majesty</span>
            </h1>

            <p className="mb-10 max-w-xl mx-auto text-gray-400 leading-relaxed">
              Journey through ancient temples, misty hill stations, and vibrant cultural heritage where every stone tells a story and every landscape heals the soul.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-3">
                <Star className="h-5 w-5 text-violet-400" />
                <div className="text-left">
                  <p className="text-xl font-bold text-white">9+</p>
                  <p className="text-xs text-gray-400">Sacred Destinations</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-3">
                <Clock className="h-5 w-5 text-violet-400" />
                <div className="text-left">
                  <p className="text-xl font-bold text-white">2000+</p>
                  <p className="text-xs text-gray-400">Years of Heritage</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-3">
                <Star className="h-5 w-5 text-violet-400" />
                <div className="text-left">
                  <p className="text-xl font-bold text-white">100%</p>
                  <p className="text-xs text-gray-400">Cultural Immersion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural DNA Section */}
      <section className="bg-[#0c0e1a] py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              ✨ <span className="text-white">Tamil Nadu's</span>{" "}
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Cultural DNA</span>
            </h2>
            <p className="text-gray-400">
              Discover the essence that makes Tamil Nadu a spiritual and cultural powerhouse
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-8 text-center transition-all duration-300 hover:bg-white/10 hover:border-violet-500/30"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 p-4 text-violet-400">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="bg-gradient-tamil-nadu py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              <span className="text-white">Sacred</span>{" "}
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">Emotional Journeys</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Each destination in Tamil Nadu offers a unique emotional experience, from peaceful hill retreats to spiritually enriching temple towns that awaken your inner self.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination, index) => (
              <DestinationCard key={index} {...destination} />
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-[#0c0e1a] py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              <span className="text-white">Explore Tamil Nadu</span>{" "}
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">on Map</span>
            </h2>
            <p className="text-gray-400">
              Navigate through temples, hill stations, beaches, and cultural sites across the land of ancient wisdom
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-400">Explore Tamil Nadu on Map</span>
            </div>
            <div className="flex gap-2">
              <Input 
                placeholder="Search for places in Tamil Nadu... (e.g., temples, beaches, hill stations)" 
                className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500" 
              />
              <Button className="bg-violet-600 hover:bg-violet-700 text-white">
                <MapPin className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
            <div className="mt-4 h-64 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">
              Interactive Map Placeholder
            </div>
          </div>
        </div>
      </section>

      {/* Travel Mastery Section */}
      <section className="bg-[#12152a] py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">Tamil Nadu Travel Mastery</h2>
          
          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                📅 Perfect Timing
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 p-4">
                  <div>
                    <p className="font-medium text-white">Hill Stations</p>
                    <p className="text-sm text-gray-400">Cool weather for all outdoor activities</p>
                  </div>
                  <span className="rounded-full bg-violet-500/20 border border-violet-500/30 px-3 py-1 text-xs font-medium text-violet-400">Apr-Oct</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 p-4">
                  <div>
                    <p className="font-medium text-white">Coastal Areas</p>
                    <p className="text-sm text-gray-400">Golden beaches, gentle waves</p>
                  </div>
                  <span className="rounded-full bg-cyan-500/20 border border-cyan-500/30 px-3 py-1 text-xs font-medium text-cyan-400">Oct-Mar</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 p-4">
                  <div>
                    <p className="font-medium text-white">Temple Towns</p>
                    <p className="text-sm text-gray-400">Colorful festivals, spiritual vibes</p>
                  </div>
                  <span className="rounded-full bg-orange-500/20 border border-orange-500/30 px-3 py-1 text-xs font-medium text-orange-400">Oct-Feb</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                ⭐ Cultural Wisdom
              </h3>
              <div className="space-y-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <p className="font-medium text-white">Temple Etiquette</p>
                  <p className="text-sm text-gray-400">Remove shoes, dress modestly, photography rules vary</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <p className="font-medium text-white">Local Connection</p>
                  <p className="text-sm text-gray-400">Learn basic Tamil greetings for authentic interactions</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <p className="font-medium text-white">Spiritual Timing</p>
                  <p className="text-sm text-gray-400">Early morning temple visits offering pure spiritual experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TamilNadu;
