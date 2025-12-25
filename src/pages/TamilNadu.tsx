import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/StatCard";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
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
    icon: <Landmark className="h-6 w-6" />,
    title: "Dravidian Architecture",
    description: "Marvel at towering gopurams and intricate stone carvings that have stood for millennia.",
  },
  {
    icon: <Music className="h-6 w-6" />,
    title: "Classical Arts Heritage",
    description: "Experience Bharatanatyam, Carnatic music, and traditional performances to the temple.",
  },
  {
    icon: <Mountain className="h-6 w-6" />,
    title: "Diverse Landscapes",
    description: "From misty hill stations to golden beaches, nature's canvas in serene hues.",
  },
];

const TamilNadu = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] bg-gradient-tamil-nadu overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/10 via-transparent to-transparent" />
        
        <div className="container relative z-10 flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2">
            <Landmark className="h-4 w-4 text-violet-400" />
            <span className="text-sm text-violet-300">Tamil Nadu Heritage</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            <span className="text-foreground">Tamil Nadu's</span>
            <br />
            <span className="text-gradient-violet">Timeless Majesty</span>
          </h1>

          <p className="mb-8 max-w-2xl text-muted-foreground">
            Journey through ancient temples, misty hill stations, and vibrant cultural heritage where every stone tells a story and every landscape heals the soul.
          </p>

          <div className="flex gap-4">
            <StatCard icon={<Star className="h-5 w-5" />} value="9+" label="Sacred Destinations" />
            <StatCard icon={<Clock className="h-5 w-5" />} value="2000+" label="Years of Heritage" />
            <StatCard icon={<Star className="h-5 w-5" />} value="100%" label="Cultural Immersion" />
          </div>
        </div>
      </section>

      {/* Cultural DNA Section */}
      <section className="bg-background py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              ✨ Tamil Nadu's Cultural DNA
            </h2>
            <p className="text-muted-foreground">
              Discover the essence that makes Tamil Nadu a spiritual and cultural powerhouse
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="bg-gradient-tamil-nadu py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Sacred <span className="text-gradient-coral">Emotional Journeys</span>
            </h2>
            <p className="text-muted-foreground">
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
      <section className="bg-secondary/30 py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Explore Tamil Nadu <span className="text-gradient-coral">on Map</span>
            </h2>
            <p className="text-muted-foreground">
              Navigate through temples, hill stations, beaches, and cultural sites across the land of ancient wisdom
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Explore Tamil Nadu on Map</span>
            </div>
            <div className="flex gap-2">
              <Input placeholder="Search for places in Tamil Nadu... (e.g., temples, beaches, hill stations)" className="flex-1" />
              <Button>Search</Button>
            </div>
            <div className="mt-4 h-64 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground">
              Interactive Map Placeholder
            </div>
          </div>
        </div>
      </section>

      {/* Travel Mastery Section */}
      <section className="bg-card py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-bold">Tamil Nadu Travel Mastery</h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                📅 Perfect Timing
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Hill Stations</p>
                    <p className="text-sm text-muted-foreground">Cool weather for all outdoor activities</p>
                  </div>
                  <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs text-violet-400">Apr-Oct</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Coastal Areas</p>
                    <p className="text-sm text-muted-foreground">Golden beaches, gentle waves</p>
                  </div>
                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs text-cyan-400">Oct-Mar</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Temple Towns</p>
                    <p className="text-sm text-muted-foreground">Colorful festivals, spiritual vibes</p>
                  </div>
                  <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs text-orange-400">Oct-Feb</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                ⭐ Cultural Wisdom
              </h3>
              <div className="space-y-3">
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Temple Etiquette</p>
                  <p className="text-sm text-muted-foreground">Remove shoes, dress modestly, photography rules vary</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Local Connection</p>
                  <p className="text-sm text-muted-foreground">Learn basic Tamil greetings for authentic interactions</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Spiritual Timing</p>
                  <p className="text-sm text-muted-foreground">Early morning temple visits offering pure spiritual experience</p>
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
