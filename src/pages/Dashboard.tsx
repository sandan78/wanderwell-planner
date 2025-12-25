import { Layout } from "@/components/layout/Layout";
import { Heart, Settings, User, Calendar, Edit, MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <MapPin className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-gradient-emerald">Emotion Escapes</span>
          </Link>

          <div className="flex items-center gap-1">
            <Link to="/" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
              Home
            </Link>
            <Link to="/tamil-nadu" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
              Tamil Nadu
            </Link>
            <Link to="/kerala" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
              Kerala
            </Link>
            <Link to="/bangalore" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
              Bangalore
            </Link>
            <Link to="/discover" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
              Discover
            </Link>
            <Link to="/dashboard" className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>
      <main className="bg-gradient-to-b from-slate-50 to-white">{children}</main>
    </div>
  );
};

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="container py-12">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Your Travel Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Manage and track your personalized travel experiences
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Settings className="h-4 w-4" />
            Customize
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-3xl font-bold text-primary">0</p>
            <p className="mt-1 text-sm text-muted-foreground">Selected Plans</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-3xl font-bold text-primary">0</p>
            <p className="mt-1 text-sm text-muted-foreground">Ongoing Plans</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-3xl font-bold text-coral">0</p>
            <p className="mt-1 text-sm text-muted-foreground">Completed</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-3xl font-bold text-emerald">0%</p>
            <p className="mt-1 text-sm text-muted-foreground">Progress</p>
            <Progress value={0} className="mt-2" />
          </div>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="overview" className="mb-8">
          <TabsList className="w-full justify-start rounded-xl bg-slate-100 p-1">
            <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
            <TabsTrigger value="selected" className="rounded-lg">Selected</TabsTrigger>
            <TabsTrigger value="ongoing" className="rounded-lg">Ongoing</TabsTrigger>
            <TabsTrigger value="completed" className="rounded-lg">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 md:grid-cols-3">
              {/* Recent Activity */}
              <div className="col-span-2 rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-muted-foreground" />
                  <h2 className="text-lg font-semibold">Recent Activity</h2>
                </div>
                
                <div className="flex min-h-[200px] flex-col items-center justify-center text-center">
                  <Heart className="mb-4 h-12 w-12 text-muted-foreground/30" />
                  <p className="text-muted-foreground">No travel plans yet</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Start exploring{" "}
                    <Link to="/tamil-nadu" className="text-primary hover:underline">Tamil Nadu</Link>,{" "}
                    <Link to="/kerala" className="text-primary hover:underline">Kerala</Link>, or{" "}
                    <Link to="/bangalore" className="text-primary hover:underline">Bangalore</Link>{" "}
                    to add plans!
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Settings className="h-5 w-5 text-muted-foreground" />
                  <h2 className="text-lg font-semibold">Quick Actions</h2>
                </div>
                
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <User className="h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Heart className="h-4 w-4" />
                    Update Preferences
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Calendar className="h-4 w-4" />
                    Plan New Trip
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Edit className="h-4 w-4" />
                    Customize Dashboard
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="selected" className="mt-6">
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-border bg-card p-12 text-center">
              <Heart className="mb-4 h-16 w-16 text-muted-foreground/30" />
              <p className="text-lg text-muted-foreground">No selected plans yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Browse destinations and add plans to see them here
              </p>
              <Link to="/discover">
                <Button className="mt-4">Explore Destinations</Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="ongoing" className="mt-6">
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-border bg-card p-12 text-center">
              <Calendar className="mb-4 h-16 w-16 text-muted-foreground/30" />
              <p className="text-lg text-muted-foreground">No ongoing trips</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Start a trip to track your journey
              </p>
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-border bg-card p-12 text-center">
              <MapPin className="mb-4 h-16 w-16 text-muted-foreground/30" />
              <p className="text-lg text-muted-foreground">No completed trips yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Your travel memories will appear here
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
