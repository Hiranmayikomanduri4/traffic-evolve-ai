import { useState } from "react";
import Navigation from "@/components/Navigation";
import TrafficDashboard from "@/components/TrafficDashboard";
import TrafficSignalControl from "@/components/TrafficSignalControl";
import EmergencyPriority from "@/components/EmergencyPriority";
import LiveTrafficAlerts from "@/components/LiveTrafficAlerts";
import heroImage from "@/assets/traffic-hero.jpg";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <TrafficDashboard />;
      case "signals":
        return <TrafficSignalControl />;
      case "emergency":
        return <EmergencyPriority />;
      case "alerts":
        return <LiveTrafficAlerts />;
      case "analytics":
        return (
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Traffic Analytics</h2>
            <p className="text-muted-foreground">Advanced traffic flow analysis and predictive insights coming soon.</p>
          </div>
        );
      case "map":
        return (
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Interactive Traffic Map</h2>
            <p className="text-muted-foreground">Real-time traffic visualization with IoT sensor data integration.</p>
          </div>
        );
      default:
        return <TrafficDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/90" />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Smart Traffic Management
            </h1>
            <p className="text-muted-foreground mt-2">AI-Powered Urban Traffic Control System</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
