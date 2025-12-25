import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/StatCard";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { MapPin, Cpu, TreeDeciduous, Sparkles, Building2, Star, Thermometer, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const destinations = [
  {
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600",
    title: "Lalbagh Botanical Garden",
    location: "Bangalore",
    description: "Find tranquility in this 240-acre botanical paradise with over 1,800 species of flora, perfect for morning meditation walks.",
    duration: "3-4 hrs",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    title: "Nandi Hills",
    location: "Near Bangalore",
    description: "Watch breathtaking sunrise from this ancient fort, just 60km from Bangalore - perfect for weekend escapes and cycling.",
    duration: "Half Day",
  },
  {
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600",
    title: "Cubbon Park",
    location: "Bangalore",
    description: "Escape city stress in this 300-acre urban oasis in the heart of the city, with jogging paths and peaceful spots.",
    duration: "2-3 hrs",
  },
  {
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600",
    title: "UB City Mall",
    location: "Bangalore",
    description: "Indulge in luxury shopping and fine dining in India's most premium mall, perfect for treating yourself and boosting confidence.",
    duration: "4-5 hrs",
  },
  {
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600",
    title: "Bangalore Palace",
    location: "Bangalore",
    description: "Step into royal grandeur of the Tudor-style palace, inspiring awe with its architecture and stories of the Mysore royals.",
    duration: "2-3 hrs",
  },
  {
    image: "https://images.unsplash.com/photo-1575936123452-b67c3203c357?w=600",
    title: "Innovative Film City",
    location: "Near Bangalore",
    description: "Experience Bollywood magic and ride coasters at this sprawling theme park, perfect for letting loose and feeling like a kid.",
    duration: "Full Day",
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    title: "Chikballapur",
    location: "Near Bangalore",
    description: "Explore ancient hilltop temples and caves in rolling countryside, perfect for those seeking peaceful spiritual experiences.",
    duration: "Full Day",
  },
  {
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600",
    title: "Wonderla",
    location: "Near Bangalore",
    description: "Feel your adrenaline pumping at one of India's best amusement parks with world-class rides and water attractions.",
    duration: "Full Day",
  },
  {
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600",
    title: "Bannerghatta National Park",
    location: "Near Bangalore",
    description: "Connect with nature through wildlife safaris and zoo experiences to get the feel of nature with forest retreats.",
    duration: "Half Day",
  },
];

const features = [
  {
    icon: <TreeDeciduous className="h-6 w-6" />,
    title: "Climate Therapy",
    description: "Year-round pleasant weather that naturally elevates mood and inspires outdoor exploration.",
  },
  {
    icon: <Trees className="h-6 w-6" />,
    title: "Urban Forest Healing",
    description: "Countless parks and green corridors providing respite from the bustling city.",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Innovation Energy",
    description: "Dynamic startup ecosystem and tech culture that inspire creativity and personal growth.",
  },
];

const Bangalore = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] bg-gradient-bangalore overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        
        <div className="container relative z-10 flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2">
            <Cpu className="h-4 w-4 text-amber-400" />
            <span className="text-sm text-amber-300">Silicon Valley of India</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            <span className="text-foreground">Bangalore's</span>
            <br />
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Innovation Oasis</span>
          </h1>

          <p className="mb-8 max-w-2xl text-muted-foreground">
            Experience Bangalore's perfect fusion of cutting-edge innovation and natural tranquility, where technology meets serenity in India's most liveable Garden City.
          </p>

          <div className="flex gap-4">
            <StatCard icon={<Building2 className="h-5 w-5" />} value="9+" label="Urban Sanctuaries" />
            <StatCard icon={<Thermometer className="h-5 w-5" />} value="20°C" label="Perfect Climate" />
            <StatCard icon={<Trees className="h-5 w-5" />} value="1000+" label="Green Spaces" />
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="bg-background py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              ✨ Where Innovation Meets Tranquility
            </h2>
            <p className="text-muted-foreground">
              Discover how Bangalore uniquely balances technological advancement with natural healing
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
      <section className="bg-gradient-bangalore py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Bangalore's <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Tech-Nature Fusion</span>
            </h2>
            <p className="text-muted-foreground">
              From serene botanical gardens to vibrant innovation hubs, Bangalore offers diverse experiences for every emotional need in the modern world.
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
              Navigate Bangalore's <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Innovation Map</span>
            </h2>
            <p className="text-muted-foreground">
              Find parks, tech hubs, cafes, and urban attractions in India's most dynamic Silicon Valley
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Explore Bangalore on Map</span>
            </div>
            <div className="flex gap-2">
              <Input placeholder="Search for parks, cafes, tech hubs, malls, nature..." className="flex-1" />
              <Button className="bg-amber-600 hover:bg-amber-700">Search</Button>
            </div>
            <div className="mt-4 h-64 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground">
              Interactive Map Placeholder
            </div>
          </div>
        </div>
      </section>

      {/* Living Mastery Section */}
      <section className="bg-card py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-bold">Bangalore Living Mastery</h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                📅 Perfect Timing
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Peak Season</p>
                    <p className="text-sm text-muted-foreground">Ideal weather for all outdoor activities</p>
                  </div>
                  <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs text-amber-400">Oct-Feb</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Pleasant Summers</p>
                    <p className="text-sm text-muted-foreground">Naturally comfortable, fewer tourists</p>
                  </div>
                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs text-cyan-400">Mar-May</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div>
                    <p className="font-medium">Monsoon Magic</p>
                    <p className="text-sm text-muted-foreground">Lush greenery, romantic weather</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-400">Jun-Sep</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                ⭐ Local Experiences
              </h3>
              <div className="space-y-3">
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Sunrise Cycling</p>
                  <p className="text-sm text-muted-foreground">Join weekend groups for hill-top breathtaking sunrises</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Street Food Adventures</p>
                  <p className="text-sm text-muted-foreground">Taste VV Puram's legendary street food culture</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <p className="font-medium">Craft Beer Culture</p>
                  <p className="text-sm text-muted-foreground">Experience India's craft beer capital's best breweries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Bangalore;
