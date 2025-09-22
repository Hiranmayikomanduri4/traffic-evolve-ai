import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Truck, 
  Navigation, 
  Clock, 
  MapPin, 
  AlertTriangle,
  CheckCircle,
  Radio,
  Zap
} from "lucide-react";

interface EmergencyVehicle {
  id: string;
  type: "ambulance" | "fire" | "police";
  callSign: string;
  currentLocation: string;
  destination: string;
  priority: "high" | "critical";
  eta: number;
  status: "enroute" | "arriving" | "cleared";
  routeCleared: boolean;
}

const EmergencyPriority = () => {
  const [emergencyVehicles, setEmergencyVehicles] = useState<EmergencyVehicle[]>([
    {
      id: "EMG001",
      type: "ambulance",
      callSign: "AMBU-47",
      currentLocation: "3rd St & Oak Ave",
      destination: "General Hospital",
      priority: "critical",
      eta: 4,
      status: "enroute",
      routeCleared: true
    },
    {
      id: "EMG002",
      type: "fire",
      callSign: "FIRE-23",
      currentLocation: "Highway 101",
      destination: "Industrial District",
      priority: "high",
      eta: 7,
      status: "enroute",
      routeCleared: false
    },
    {
      id: "EMG003",
      type: "police",
      callSign: "UNIT-156",
      currentLocation: "Downtown Plaza",
      destination: "Bank St & 2nd Ave", 
      priority: "high",
      eta: 2,
      status: "arriving",
      routeCleared: true
    }
  ]);

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "ambulance": return <Truck className="h-5 w-5 text-traffic-red" />;
      case "fire": return <AlertTriangle className="h-5 w-5 text-traffic-red" />;
      case "police": return <Radio className="h-5 w-5 text-accent" />;
      default: return <Navigation className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-traffic-red/20 text-traffic-red border-traffic-red/50 animate-pulse-glow";
      case "high": return "bg-traffic-amber/20 text-traffic-amber border-traffic-amber/50";
      default: return "bg-muted/20 text-muted-foreground border-muted/50";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "enroute": return "bg-accent/20 text-accent border-accent/50";
      case "arriving": return "bg-traffic-amber/20 text-traffic-amber border-traffic-amber/50";
      case "cleared": return "bg-traffic-green/20 text-traffic-green border-traffic-green/50";
      default: return "bg-muted/20 text-muted-foreground border-muted/50";
    }
  };

  const clearRoute = (vehicleId: string) => {
    setEmergencyVehicles(prev => prev.map(vehicle => 
      vehicle.id === vehicleId 
        ? { ...vehicle, routeCleared: true }
        : vehicle
    ));
  };

  const completeCall = (vehicleId: string) => {
    setEmergencyVehicles(prev => prev.map(vehicle => 
      vehicle.id === vehicleId 
        ? { ...vehicle, status: "cleared" as const }
        : vehicle
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Emergency Vehicle Priority</h2>
            <p className="text-muted-foreground">Real-time emergency response coordination</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Active Emergencies</p>
              <p className="text-2xl font-bold text-traffic-red">{emergencyVehicles.filter(v => v.status !== "cleared").length}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Routes Cleared</p>
              <p className="text-2xl font-bold text-traffic-green">{emergencyVehicles.filter(v => v.routeCleared).length}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Emergency Vehicles List */}
      <div className="space-y-4">
        {emergencyVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
            <div className="space-y-4">
              {/* Vehicle Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-secondary/50">
                    {getVehicleIcon(vehicle.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{vehicle.callSign}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{vehicle.type} Unit</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={getPriorityColor(vehicle.priority)}>
                    {vehicle.priority.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(vehicle.status)}>
                    {vehicle.status.toUpperCase()}
                  </Badge>
                </div>
              </div>

              {/* Route Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="text-sm text-muted-foreground">Current Location</span>
                  </div>
                  <p className="text-foreground font-medium">{vehicle.currentLocation}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Navigation className="h-4 w-4 text-accent" />
                    <span className="text-sm text-muted-foreground">Destination</span>
                  </div>
                  <p className="text-foreground font-medium">{vehicle.destination}</p>
                </div>
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/30">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="text-sm text-muted-foreground">ETA:</span>
                    <span className="font-bold text-foreground">{vehicle.eta} min</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {vehicle.routeCleared ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-traffic-green" />
                        <span className="text-sm text-traffic-green font-medium">Route Cleared</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-4 w-4 text-traffic-amber" />
                        <span className="text-sm text-traffic-amber font-medium">Route Pending</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  {!vehicle.routeCleared && vehicle.status !== "cleared" && (
                    <Button 
                      size="sm" 
                      onClick={() => clearRoute(vehicle.id)}
                      className="bg-traffic-green/20 text-traffic-green border-traffic-green/50 hover:bg-traffic-green/30"
                      variant="outline"
                    >
                      <Zap className="h-4 w-4 mr-1" />
                      Clear Route
                    </Button>
                  )}
                  
                  {vehicle.status !== "cleared" && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => completeCall(vehicle.id)}
                      className="border-accent/50 text-accent hover:bg-accent/10"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Complete
                    </Button>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Route Progress</span>
                  <span className="text-foreground">{vehicle.status === "cleared" ? "100%" : `${Math.max(0, 100 - (vehicle.eta * 10))}%`}</span>
                </div>
                <div className="w-full bg-secondary/30 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      vehicle.status === "cleared" 
                        ? "bg-traffic-green" 
                        : vehicle.priority === "critical" 
                          ? "bg-traffic-red animate-pulse" 
                          : "bg-accent"
                    }`}
                    style={{ width: vehicle.status === "cleared" ? "100%" : `${Math.max(0, 100 - (vehicle.eta * 10))}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EmergencyPriority;