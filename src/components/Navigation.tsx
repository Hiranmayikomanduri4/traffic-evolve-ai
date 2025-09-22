import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Activity, 
  Settings, 
  AlertTriangle, 
  Shield, 
  Bell,
  Map,
  BarChart3,
  Navigation as NavigationIcon
} from "lucide-react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Activity },
    { id: "signals", label: "Signal Control", icon: Settings },
    { id: "emergency", label: "Emergency Priority", icon: Shield },
    { id: "alerts", label: "Live Alerts", icon: AlertTriangle },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "map", label: "Traffic Map", icon: Map }
  ];

  return (
    <Card className="p-4 bg-gradient-card border-border/50 backdrop-blur-sm">
      <div className="flex items-center space-x-2 mb-4">
        <div className="p-2 rounded-lg bg-primary/20">
          <NavigationIcon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Traffic Control</h2>
          <p className="text-xs text-muted-foreground">Smart Management System</p>
        </div>
      </div>
      
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              onClick={() => onTabChange(item.id)}
              className={`w-full justify-start transition-all duration-200 ${
                isActive 
                  ? "bg-primary/20 text-primary border-primary/30" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>
      
      <div className="mt-6 pt-4 border-t border-border/30">
        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
          <Bell className="h-4 w-4 mr-3" />
          Notifications
        </Button>
      </div>
    </Card>
  );
};

export default Navigation;