import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Circle, 
  Square, 
  Play, 
  Pause, 
  RotateCw, 
  AlertTriangle,
  Clock,
  Brain
} from "lucide-react";

interface TrafficSignal {
  id: string;
  location: string;
  currentPhase: "red" | "amber" | "green";
  timeRemaining: number;
  mode: "auto" | "manual" | "emergency";
  aiOptimized: boolean;
}

const TrafficSignalControl = () => {
  const [signals, setSignals] = useState<TrafficSignal[]>([
    {
      id: "SIG001",
      location: "Main St & 5th Ave",
      currentPhase: "green",
      timeRemaining: 45,
      mode: "auto",
      aiOptimized: true
    },
    {
      id: "SIG002", 
      location: "Highway 101 North",
      currentPhase: "red",
      timeRemaining: 30,
      mode: "emergency",
      aiOptimized: false
    },
    {
      id: "SIG003",
      location: "Downtown Circle",
      currentPhase: "amber",
      timeRemaining: 8,
      mode: "auto",
      aiOptimized: true
    },
    {
      id: "SIG004",
      location: "Airport Junction",
      currentPhase: "green",
      timeRemaining: 60,
      mode: "manual",
      aiOptimized: false
    }
  ]);

  const [emergencyMode, setEmergencyMode] = useState(false);

  const getPhaseIcon = (phase: string) => {
    const baseClasses = "h-6 w-6 rounded-full";
    switch (phase) {
      case "red":
        return <Circle className={`${baseClasses} text-traffic-red shadow-glow-traffic-red fill-current`} />;
      case "amber":
        return <Circle className={`${baseClasses} text-traffic-amber fill-current animate-pulse-glow`} />;
      case "green":
        return <Circle className={`${baseClasses} text-traffic-green shadow-glow-traffic-green fill-current`} />;
      default:
        return <Circle className={`${baseClasses} text-muted-foreground`} />;
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "auto": return "bg-accent/20 text-accent border-accent/50";
      case "manual": return "bg-traffic-amber/20 text-traffic-amber border-traffic-amber/50";
      case "emergency": return "bg-traffic-red/20 text-traffic-red border-traffic-red/50";
      default: return "bg-muted/20 text-muted-foreground border-muted/50";
    }
  };

  const toggleSignalMode = (signalId: string) => {
    setSignals(prev => prev.map(signal => 
      signal.id === signalId 
        ? { ...signal, mode: signal.mode === "auto" ? "manual" : "auto" }
        : signal
    ));
  };

  const triggerEmergencyOverride = () => {
    setEmergencyMode(!emergencyMode);
    setSignals(prev => prev.map(signal => ({
      ...signal,
      mode: emergencyMode ? "auto" : "emergency",
      currentPhase: emergencyMode ? signal.currentPhase : "red"
    })));
  };

  return (
    <div className="space-y-6">
      {/* Header & Emergency Controls */}
      <Card className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Traffic Signal Control</h2>
            <p className="text-muted-foreground">Adaptive AI-powered signal management</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-accent" />
              <span className="text-sm text-muted-foreground">AI Optimization</span>
              <Switch defaultChecked />
            </div>
            
            <Button 
              variant={emergencyMode ? "destructive" : "outline"}
              onClick={triggerEmergencyOverride}
              className={emergencyMode ? "animate-pulse-glow" : "border-traffic-red/50 text-traffic-red hover:bg-traffic-red/10"}
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              {emergencyMode ? "Exit Emergency" : "Emergency Override"}
            </Button>
          </div>
        </div>

        {emergencyMode && (
          <div className="p-4 rounded-lg bg-traffic-red/10 border border-traffic-red/30 mb-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-traffic-red animate-pulse" />
              <span className="font-medium text-traffic-red">Emergency Mode Active</span>
              <span className="text-sm text-muted-foreground">- All signals cleared for emergency vehicles</span>
            </div>
          </div>
        )}
      </Card>

      {/* Signal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {signals.map((signal) => (
          <Card key={signal.id} className="p-6 bg-gradient-card border-border/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
            <div className="space-y-4">
              {/* Signal Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{signal.location}</h3>
                  <p className="text-sm text-muted-foreground">ID: {signal.id}</p>
                </div>
                <Badge variant="outline" className={getModeColor(signal.mode)}>
                  {signal.mode.toUpperCase()}
                </Badge>
              </div>

              {/* Traffic Light Visual */}
              <div className="flex items-center justify-center">
                <div className="bg-secondary/50 p-4 rounded-lg border border-border/30">
                  <div className="space-y-2">
                    <div className="flex justify-center">
                      {signal.currentPhase === "red" ? getPhaseIcon("red") : <Circle className="h-6 w-6 text-muted-foreground/30" />}
                    </div>
                    <div className="flex justify-center">
                      {signal.currentPhase === "amber" ? getPhaseIcon("amber") : <Circle className="h-6 w-6 text-muted-foreground/30" />}
                    </div>
                    <div className="flex justify-center">
                      {signal.currentPhase === "green" ? getPhaseIcon("green") : <Circle className="h-6 w-6 text-muted-foreground/30" />}
                    </div>
                  </div>
                </div>
              </div>

              {/* Signal Info */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Time Remaining</p>
                  <div className="flex items-center justify-center space-x-1">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="text-lg font-bold text-foreground">{signal.timeRemaining}s</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">AI Status</p>
                  <div className="flex items-center justify-center space-x-1">
                    <Brain className={`h-4 w-4 ${signal.aiOptimized ? 'text-traffic-green' : 'text-muted-foreground'}`} />
                    <span className={`text-sm font-medium ${signal.aiOptimized ? 'text-traffic-green' : 'text-muted-foreground'}`}>
                      {signal.aiOptimized ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => toggleSignalMode(signal.id)}
                  className="flex-1 border-accent/50 text-accent hover:bg-accent/10"
                >
                  {signal.mode === "auto" ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
                  {signal.mode === "auto" ? "Manual" : "Auto"}
                </Button>
                <Button variant="outline" size="sm" className="border-muted/50 hover:bg-muted/10">
                  <RotateCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TrafficSignalControl;