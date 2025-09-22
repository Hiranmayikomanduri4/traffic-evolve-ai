import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  Activity, 
  MapPin, 
  Clock, 
  Users,
  Car,
  Truck,
  Zap,
  Shield
} from "lucide-react";

interface TrafficData {
  id: string;
  location: string;
  congestionLevel: "low" | "medium" | "high";
  avgSpeed: number;
  vehicleCount: number;
  status: "normal" | "alert" | "emergency";
}

const TrafficDashboard = () => {
  const [trafficData, setTrafficData] = useState<TrafficData[]>([
    {
      id: "T001",
      location: "Main St & 5th Ave",
      congestionLevel: "medium",
      avgSpeed: 25,
      vehicleCount: 147,
      status: "normal"
    },
    {
      id: "T002", 
      location: "Highway 101 North",
      congestionLevel: "high",
      avgSpeed: 15,
      vehicleCount: 289,
      status: "alert"
    },
    {
      id: "T003",
      location: "Downtown Circle",
      congestionLevel: "low",
      avgSpeed: 35,
      vehicleCount: 92,
      status: "normal"
    },
    {
      id: "T004",
      location: "Airport Junction",
      congestionLevel: "medium",
      avgSpeed: 28,
      vehicleCount: 156,
      status: "emergency"
    }
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getCongestionColor = (level: string) => {
    switch (level) {
      case "low": return "text-traffic-green";
      case "medium": return "text-traffic-amber";
      case "high": return "text-traffic-red";
      default: return "text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "bg-traffic-green/20 text-traffic-green border-traffic-green/50";
      case "alert": return "bg-traffic-amber/20 text-traffic-amber border-traffic-amber/50";
      case "emergency": return "bg-traffic-red/20 text-traffic-red border-traffic-red/50";
      default: return "bg-muted/20 text-muted-foreground border-muted/50";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Smart Traffic Control
          </h1>
          <p className="text-muted-foreground">AI-Powered Traffic Management System</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Current Time</div>
          <div className="text-xl font-mono text-accent">
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-card border-border/50 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-primary/20">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Sensors</p>
              <p className="text-2xl font-bold text-foreground">347</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-card border-border/50 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-traffic-green/20">
              <Car className="h-5 w-5 text-traffic-green" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Vehicles Tracked</p>
              <p className="text-2xl font-bold text-foreground">12,547</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-card border-border/50 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-traffic-amber/20">
              <AlertTriangle className="h-5 w-5 text-traffic-amber" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Alerts</p>
              <p className="text-2xl font-bold text-foreground">8</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-card border-border/50 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-accent/20">
              <Zap className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Response</p>
              <p className="text-2xl font-bold text-foreground">2.3s</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Traffic Intersections */}
      <Card className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Real-Time Traffic Status</h2>
          <Button variant="outline" size="sm" className="border-accent/50 text-accent hover:bg-accent/10">
            <Activity className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
        </div>
        
        <div className="space-y-4">
          {trafficData.map((intersection) => (
            <div key={intersection.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/30">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">{intersection.location}</span>
                </div>
                <Badge variant="outline" className={getStatusColor(intersection.status)}>
                  {intersection.status.toUpperCase()}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Congestion</p>
                  <p className={`font-semibold ${getCongestionColor(intersection.congestionLevel)}`}>
                    {intersection.congestionLevel.toUpperCase()}
                  </p>
                </div>
                
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Speed</p>
                  <p className="font-semibold text-foreground">{intersection.avgSpeed} mph</p>
                </div>
                
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Vehicles</p>
                  <p className="font-semibold text-foreground">{intersection.vehicleCount}</p>
                </div>
                
                <Button size="sm" variant="ghost" className="text-accent hover:text-accent/80">
                  <Shield className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default TrafficDashboard;