import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Car, 
  Construction,
  Zap,
  X,
  Bell,
  Navigation
} from "lucide-react";

interface TrafficAlert {
  id: string;
  type: "accident" | "construction" | "congestion" | "weather" | "emergency";
  severity: "low" | "medium" | "high" | "critical";
  location: string;
  description: string;
  timestamp: Date;
  estimatedClearance: number; // minutes
  affectedRoutes: string[];
  resolved: boolean;
}

const LiveTrafficAlerts = () => {
  const [alerts, setAlerts] = useState<TrafficAlert[]>([
    {
      id: "ALT001",
      type: "accident",
      severity: "high",
      location: "Highway 101 Northbound, Mile 15",
      description: "Multi-vehicle collision blocking 2 lanes",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      estimatedClearance: 45,
      affectedRoutes: ["Route 101N", "Exit 15A", "Local detours"],
      resolved: false
    },
    {
      id: "ALT002",
      type: "construction",
      severity: "medium",
      location: "Main St between 5th & 7th Ave",
      description: "Lane closure for utility work",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      estimatedClearance: 120,
      affectedRoutes: ["Main St", "Downtown route"],
      resolved: false
    },
    {
      id: "ALT003",
      type: "congestion",
      severity: "medium", 
      location: "Airport Junction",
      description: "Heavy traffic due to event at stadium",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      estimatedClearance: 90,
      affectedRoutes: ["Airport Rd", "Stadium access"],
      resolved: false
    },
    {
      id: "ALT004",
      type: "emergency",
      severity: "critical",
      location: "Downtown Bridge",
      description: "Emergency vehicle response - bridge temporary closure",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      estimatedClearance: 20,
      affectedRoutes: ["Bridge route", "River crossing"],
      resolved: false
    }
  ]);

  const [newAlertsCount, setNewAlertsCount] = useState(0);

  useEffect(() => {
    // Simulate new alerts
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setNewAlertsCount(prev => prev + 1);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "accident": return <Car className="h-5 w-5 text-traffic-red" />;
      case "construction": return <Construction className="h-5 w-5 text-traffic-amber" />;
      case "congestion": return <AlertTriangle className="h-5 w-5 text-traffic-amber" />;
      case "weather": return <Zap className="h-5 w-5 text-accent" />;
      case "emergency": return <AlertTriangle className="h-5 w-5 text-traffic-red" />;
      default: return <AlertTriangle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "bg-traffic-green/20 text-traffic-green border-traffic-green/50";
      case "medium": return "bg-traffic-amber/20 text-traffic-amber border-traffic-amber/50";
      case "high": return "bg-traffic-red/20 text-traffic-red border-traffic-red/50";
      case "critical": return "bg-traffic-red/30 text-traffic-red border-traffic-red animate-pulse-glow";
      default: return "bg-muted/20 text-muted-foreground border-muted/50";
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const diff = Math.floor((Date.now() - timestamp.getTime()) / (1000 * 60));
    if (diff < 1) return "Just now";
    if (diff < 60) return `${diff}m ago`;
    const hours = Math.floor(diff / 60);
    return `${hours}h ${diff % 60}m ago`;
  };

  const resolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, resolved: true } : alert
    ));
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const activeAlerts = alerts.filter(alert => !alert.resolved);
  const resolvedAlerts = alerts.filter(alert => alert.resolved);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Live Traffic Alerts</h2>
            <p className="text-muted-foreground">Real-time incident monitoring and management</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {newAlertsCount > 0 && (
              <Button 
                variant="outline" 
                className="border-accent/50 text-accent hover:bg-accent/10"
                onClick={() => setNewAlertsCount(0)}
              >
                <Bell className="h-4 w-4 mr-2" />
                {newAlertsCount} New Alert{newAlertsCount > 1 ? 's' : ''}
              </Button>
            )}
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Active Alerts</p>
              <p className="text-2xl font-bold text-traffic-red">{activeAlerts.length}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Active Incidents</h3>
          {activeAlerts.map((alert) => (
            <Card key={alert.id} className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
              <div className="space-y-4">
                {/* Alert Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-secondary/50">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-foreground capitalize">{alert.type}</h3>
                        <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <MapPin className="h-4 w-4 text-accent" />
                        <p className="text-sm text-muted-foreground">{alert.location}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => dismissAlert(alert.id)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Alert Description */}
                <p className="text-foreground">{alert.description}</p>

                {/* Alert Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">Reported</p>
                      <p className="text-sm font-medium text-foreground">{getTimeAgo(alert.timestamp)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">Est. Clearance</p>
                      <p className="text-sm font-medium text-foreground">{alert.estimatedClearance} min</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Navigation className="h-4 w-4 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">Affected Routes</p>
                      <p className="text-sm font-medium text-foreground">{alert.affectedRoutes.length} route{alert.affectedRoutes.length > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </div>

                {/* Affected Routes */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Affected Routes:</p>
                  <div className="flex flex-wrap gap-2">
                    {alert.affectedRoutes.map((route, index) => (
                      <Badge key={index} variant="outline" className="border-muted/50 text-muted-foreground">
                        {route}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    onClick={() => resolveAlert(alert.id)}
                    className="bg-traffic-green/20 text-traffic-green border-traffic-green/50 hover:bg-traffic-green/30"
                    variant="outline"
                  >
                    Mark Resolved
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="border-accent/50 text-accent hover:bg-accent/10"
                  >
                    <Navigation className="h-4 w-4 mr-1" />
                    View on Map
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Resolved Alerts */}
      {resolvedAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-muted-foreground">Recently Resolved</h3>
          <div className="space-y-2">
            {resolvedAlerts.slice(0, 3).map((alert) => (
              <Card key={alert.id} className="p-4 bg-secondary/20 border-border/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-1 rounded bg-traffic-green/20">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{alert.location}</p>
                      <p className="text-xs text-muted-foreground">{alert.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="bg-traffic-green/20 text-traffic-green border-traffic-green/50">
                      RESOLVED
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveTrafficAlerts;