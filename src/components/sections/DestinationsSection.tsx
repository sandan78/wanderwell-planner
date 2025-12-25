import { DestinationCard } from "@/components/ui/DestinationCard";

const destinations = [
  {
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600",
    title: "Lalbagh Botanical Garden",
    location: "Bangalore",
    description: "Find tranquility in this 240-acre botanical paradise with over 1,800 species of flora, perfect for morning meditation walks.",
    duration: "3-4 hrs",
  },
  {
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600",
    title: "Alleppey Backwaters",
    location: "Kerala",
    description: "Float through serene backwaters on traditional houseboats, finding inner peace amid Kerala's Venice-like waterways.",
    duration: "Full Day",
  },
];

export const DestinationsSection = () => {
  return (
    <section className="bg-gradient-hero py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">
            Destinations for Your <span className="text-gradient-coral">Soul</span>
          </h2>
          <p className="text-muted-foreground">
            Discover places that understand and nurture your emotional journey
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} {...destination} />
          ))}
        </div>
      </div>
    </section>
  );
};
