import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/StatCard";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { MapPin, Heart, Waves, Mountain, Leaf, Ship, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const destinations = [
  {
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600",
    title: "Alleppey",
    location: "Kerala",
    description: "Float through serene backwaters on traditional houseboats, finding inner peace amid Kerala's Venice-like waterways.",
    duration: "Full Day",
  },
  {
    image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=600",
    title: "Munnar",
    location: "Kerala",
    description: "Breathe fresh mountain air amidst endless tea plantations and misty hills, perfect for mind-clearing soul work.",
    duration: "2-3 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600",
    title: "Thekkady",
    location: "Kerala",
    description: "Embark on wildlife adventures in Periyar National Park where encounters with nature's beauty transform you adventurous spirit.",
    duration: "2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    title: "Kochi",
    location: "Kerala",
    description: "Explore the historic port city where Portuguese, Dutch, and British rule left their mark on fascinating harmony.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600",
    title: "Wayanad",
    location: "Kerala",
    description: "Disconnect from the digital world in Wayanad's lush countryside jungles for a soul cleansing getaway.",
    duration: "2-3 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
    title: "Varkala",
    location: "Kerala",
    description: "Find spiritual solace on Varkala's dramatic clifftop beaches, where ancient temples and crashing bay inspire serenity traditions.",
    duration: "2-3 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600",
    title: "Kumarakom",
    location: "Kerala",
    description: "Experience serenity at Kumarakom Bird Sanctuary and backwater cruises, perfect for nature lovers seeking tranquil retreats.",
    duration: "1-2 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600",
    title: "Kovalam",
    location: "Kerala",
    description: "Unwind on pristine crescent beaches with Ayurvedic massages and lighthouse views ideal for rest and rejuvenation.",
    duration: "2-3 Days",
  },
  {
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600",
    title: "Athirappilly",
    location: "Kerala",
    description: "Marvel at Kerala's Niagara - the powerful Athirappilly Falls surrounded by lush rainforest, perfect for adventure seekers.",
    duration: "1 Day",
  },
];

const features = [
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Ayurvedic Healing",
    description: "Experience authentic Ayurveda spa and holistic therapies practiced over thousands of years of tradition.",
  },
  {
    icon: <Ship className="h-6 w-6" />,
    title: "Backwater Meditation",
    description: "Find inner peace cruising through serene backwaters on traditional houseboats.",
  },
  {
    icon: <Mountain className="h-6 w-6" />,
    title: "Mountain Rejuvenation",
    description: "Breathe pure air in misty mountains surrounded by tea gardens and green plantations.",
  },
];

const Kerala = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] bg-gradient-kerala overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
        
        <div className="container relative z-10 flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2">
            <Waves className="h-4 w-4 text-emerald-400" />
            <span className="text-sm text-emerald-300">God's Own Country</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            <span className="text-foreground">Kerala's</span>
            <br />
            <span className="text-gradient-emerald">Aquatic Symphony</span>
          </h1>

          <p className="mb-8 max-w-2xl text-muted-foreground">
            Immerse yourself in Kerala's harmonious blend of backwaters, spice-scented hills, pristine beaches, and ancient Ayurvedic wisdom - where nature becomes your healer.
          </p>

          <div className="flex gap-4">
            <StatCard icon={<Heart className="h-5 w-5" />} value="10+" label="Healing Destinations" />
            <StatCard icon={<Waves className="h-5 w-5" />} value="44" label="Rivers & Backwaters" />
            <StatCard icon={<Leaf className="h-5 w-5" />} value="5000+" label="Years Ayurveda" />
          </div>
        </div>
      </section>

      {/* Natural Therapy Section */}
      <section className="bg-background py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              ✨ Kerala's Natural Therapy
            </h2>
            <p className="text-muted-foreground">
              Discover how Kerala's natural elements work together to heal mind, body, and soul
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
      <section className="bg-gradient-kerala py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Kerala's <span className="text-gradient-emerald">Emotional Sanctuaries</span>
            </h2>
            <p className="text-muted-foreground">
              Each corner of Kerala offers unique emotional experiences - from peaceful backwaters to adventurous wildlife encounters that reconnect you with nature's rhythm.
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
              Navigate Kerala's <span className="text-gradient-emerald">Waterways</span>
            </h2>
            <p className="text-muted-foreground">
              Discover backwaters, hill stations, beaches, and Ayurvedic centers across God's Own Country
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Explore Kerala on Map</span>
            </div>
            <div className="flex gap-2">
              <Input placeholder="Search for places in Kerala... (e.g., backwaters, beaches, hill stations)" className="flex-1" />
              <Button className="bg-emerald-600 hover:bg-emerald-700">Search</Button>
            </div>
            <div className="mt-4 h-64 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground">
              Interactive Map Placeholder
            </div>
          </div>
        </div>
      </section>

      {/* Wellness Mastery Section */}
      <section className="bg-card py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-bold">Kerala Wellness Mastery</h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                🌧️ Monsoon Magic
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Monsoon Season</p>
                    <p className="text-sm text-muted-foreground">Peak Ayurvedic treatments, lush landscapes</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-400">Jun-Aug</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Beach Season</p>
                    <p className="text-sm text-muted-foreground">Perfect weather, pristine beaches</p>
                  </div>
                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs text-cyan-400">Oct-Mar</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Summer Escape</p>
                    <p className="text-sm text-muted-foreground">Hill stations, honey months, fuller places</p>
                  </div>
                  <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs text-orange-400">Mar-May</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                ⭐ Cultural Immersion
              </h3>
              <div className="space-y-3">
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Kathakali Evenings</p>
                  <p className="text-sm text-muted-foreground">Traditional dance performances tell ancient stories</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Spice Route Heritage</p>
                  <p className="text-sm text-muted-foreground">Visit spice gardens and learn ancient trading secrets</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Houseboat Traditions</p>
                  <p className="text-sm text-muted-foreground">Experience life on water with traditional food traditions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Kerala;
