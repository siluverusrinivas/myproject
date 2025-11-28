import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Smartphone, Tv, Monitor, Trash2 } from "lucide-react";

const mockActivePlans = [
  {
    platform: "Netflix",
    plan: "Basic",
    users: 2,
    devices: [
      { id: 1, name: "iPhone 14 Pro", type: "mobile", lastActive: "2 hours ago" },
      { id: 2, name: "MacBook Pro", type: "desktop", lastActive: "1 day ago" },
    ],
  },
  {
    platform: "Amazon Prime Video",
    plan: "Premium",
    users: 4,
    devices: [
      { id: 3, name: "Samsung TV", type: "tv", lastActive: "30 mins ago" },
      { id: 4, name: "iPad Air", type: "mobile", lastActive: "3 hours ago" },
      { id: 5, name: "Windows PC", type: "desktop", lastActive: "5 hours ago" },
    ],
  },
];

const PlanDetails = () => {
  const getDeviceIcon = (type) => {
    switch (type) {
      case "mobile":
        return <Smartphone className="h-5 w-5" />;
      case "tv":
        return <Tv className="h-5 w-5" />;
      case "desktop":
        return <Monitor className="h-5 w-5" />;
      default:
        return <Smartphone className="h-5 w-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Plan Details</h1>
        <p className="text-muted-foreground">
          Manage your active subscriptions and devices
        </p>
      </div>

      <div className="space-y-6">
        {mockActivePlans.map((plan, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold">{plan.platform}</h3>
                <p className="text-muted-foreground">{plan.plan} Plan</p>
              </div>
              <Badge className="bg-primary">{plan.users} Users Active</Badge>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-muted-foreground uppercase">
                Connected Devices
              </h4>

              {plan.devices.map((device) => (
                <div
                  key={device.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-background">
                      {getDeviceIcon(device.type)}
                    </div>
                    <div>
                      <p className="font-medium">{device.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Last active: {device.lastActive}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PlanDetails;
