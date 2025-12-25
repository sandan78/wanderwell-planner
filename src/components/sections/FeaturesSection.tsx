import { Brain, Globe, Shield, Heart, MapPin, Calendar } from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";

const features = [
  {
    icon: <Brain className="h-6 w-6" />,
    title: "AI Emotion Analysis",
    description: "Advanced AI technology understands your feelings and matches them with perfect destinations.",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Cultural Immersion",
    description: "Discover local festivals, traditions, cuisine, and customs for an authentic travel experience.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Real-time Safety",
    description: "Live updates on weather, natural disasters, political situations, and travel advisories.",
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: "Emotional Wellness",
    description: "Find accommodations and activities that support your mental health and emotional needs.",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Smart Recommendations",
    description: "Personalized suggestions for destinations, activities, and experiences based on your profile.",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Perfect Timing",
    description: "AI considers seasonal patterns, local events, and optimal travel windows for your preferences.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="bg-background py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">
            Intelligent Travel <span className="text-gradient-coral">Planning</span>
          </h2>
          <p className="text-muted-foreground">
            Experience the future of travel with our AI-powered platform that understands you
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
