import { Layout } from "@/components/layout/Layout";
import { Heart, Brain, Globe, Users, Calendar, MapPin, ArrowRight, Star, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/StatCard";
import { RegionCard } from "@/components/ui/RegionCard";
import { Link } from "react-router-dom";

const emotionCategories = [
  {
    emoji: "😰",
    tag: "Stressed & Overwhelmed",
    tagColor: "bg-orange-500/20 text-orange-400",
    description: "Find peace in nature's embrace",
    destinations: ["Kerala Backwaters", "Ooty Tea Gardens", "Bangalore Parks"],
  },
  {
    emoji: "🎢",
    tag: "Adventurous & Excited",
    tagColor: "bg-pink-500/20 text-pink-400",
    description: "Channel your energy into exploration",
    destinations: ["Nandi Hills Cycling", "Thekkady Wildlife", "Mahabalipuram Exploration"],
  },
  {
    emoji: "🧘",
    tag: "Reflective & Contemplative",
    tagColor: "bg-cyan-500/20 text-cyan-400",
    description: "Spaces for deep introspection",
    destinations: ["Thanjavur Temples", "Kanyakumari Sunsets", "Lalbagh Gardens"],
  },
  {
    emoji: "🎉",
    tag: "Joyful & Celebratory",
    tagColor: "bg-emerald-500/20 text-emerald-400",
    description: "Amplify your happiness",
    destinations: ["Kochi Cultural Shows", "Bangalore Film City", "Varkala Beach"],
  },
];

const journeySteps = [
  {
    step: 1,
    icon: <Heart className="h-6 w-6" />,
    title: "Share Your Feelings",
    description: "Tell us how you're feeling and what kind of experience you're seeking through our intuitive emotion selector.",
    gradient: "from-pink-500/20 to-purple-500/20",
  },
  {
    step: 2,
    icon: <Brain className="h-6 w-6" />,
    title: "Get AI Recommendations",
    description: "Our advanced AI analyzes your emotions and suggests destinations that perfectly match your current state of mind.",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    step: 3,
    icon: <Globe className="h-6 w-6" />,
    title: "Explore & Transform",
    description: "Embark on your personalized journey with cultural insights, safety information, and emotional support throughout.",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
];

const Discover = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] bg-gradient-discover overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/10 via-transparent to-transparent" />
        
        <div className="container relative z-10 flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2">
            <Compass className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-cyan-300">Discover Your Journey</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            <span className="text-foreground">Your Emotions,</span>
            <br />
            <span className="text-gradient-cyan">Your Adventure</span>
          </h1>

          <p className="mb-8 max-w-2xl text-muted-foreground">
            Every emotion tells a story, and every story deserves the perfect destination.
            Discover how our AI transforms your feelings into extraordinary travel experiences.
          </p>

          <Link to="/">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
              Start Your Emotional Journey
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Emotion Matching Section */}
      <section className="bg-gradient-discover py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              How We Match Your <span className="text-gradient-cyan">Emotions</span>
            </h2>
            <p className="text-muted-foreground">
              Our advanced AI analyzes your emotional state and cultural preferences to create personalized travel experiences that heal and inspire
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {emotionCategories.map((category, index) => (
              <div key={index} className="rounded-2xl border border-border bg-card/50 p-6 transition-all duration-300 hover:scale-[1.02] hover:bg-card">
                <div className="mb-4 text-4xl">{category.emoji}</div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${category.tagColor}`}>
                  {category.tag}
                </span>
                <p className="mt-4 text-sm text-muted-foreground">{category.description}</p>
                <div className="mt-4">
                  <p className="mb-2 text-xs font-medium text-foreground">Perfect Destinations:</p>
                  <div className="flex flex-wrap gap-2">
                    {category.destinations.map((dest, i) => (
                      <span key={i} className="rounded-full bg-secondary/50 px-3 py-1 text-xs text-muted-foreground">
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Steps Section */}
      <section className="bg-gradient-discover py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Your Journey in <span className="text-gradient-coral">3 Cinematic Steps</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {journeySteps.map((step) => (
              <div key={step.step} className="relative">
                <div className="absolute -top-3 left-6 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {step.step}
                </div>
                <div className={`rounded-2xl bg-gradient-to-br ${step.gradient} border border-border p-6 pt-8`}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {step.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-card/50 py-16">
        <div className="container">
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-violet/10 border border-primary/20 p-12">
            <h2 className="mb-8 text-center text-2xl font-bold">
              Trusted by Thousands of Emotional Travelers
            </h2>
            <div className="grid gap-6 md:grid-cols-4">
              <StatCard icon={<Users className="h-6 w-6" />} value="15K+" label="Happy Travelers" variant="cyan" />
              <StatCard icon={<MapPin className="h-6 w-6" />} value="50+" label="Destinations" variant="coral" />
              <StatCard icon={<Star className="h-6 w-6" />} value="98%" label="Satisfaction" variant="emerald" />
              <StatCard icon={<Calendar className="h-6 w-6" />} value="365" label="Days Support" variant="primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Regions */}
      <section className="bg-gradient-discover py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Explore Our <span className="text-gradient-coral">Featured Regions</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <RegionCard
              icon="🏛️"
              title="Tamil Nadu"
              description="Ancient temples, hill stations, and cultural heritage that speaks to your soul through millennia of wisdom."
              path="/tamil-nadu"
              variant="tamil-nadu"
            />
            <RegionCard
              icon="🌴"
              title="Kerala"
              description="Backwaters, Ayurveda, and natural beauty for complete emotional healing and spiritual awakening."
              path="/kerala"
              variant="kerala"
            />
            <RegionCard
              icon="🌳"
              title="Bangalore"
              description="Perfect climate, innovation energy, and urban wellness for modern stress relief and inspiration."
              path="/bangalore"
              variant="bangalore"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Discover;
