import { CreditCard, Tv, Gift, History as HistoryIcon, Smartphone, Wifi } from "lucide-react";
import { Card } from "../components/ui/card";
import { useNavigate } from "react-router-dom";

const features = [
  { icon: CreditCard, label: "Plans", path: "/plans", color: "from-blue-500 to-blue-600" },
  { icon: Tv, label: "OTT Subscriptions", path: "/plans", color: "from-purple-500 to-purple-600" },
  { icon: Smartphone, label: "Mobile Recharge", path: "/", color: "from-green-500 to-green-600" },
  { icon: Wifi, label: "DTH Recharge", path: "/", color: "from-orange-500 to-orange-600" },
  { icon: Gift, label: "Offers", path: "/offers", color: "from-pink-500 to-pink-600" },
  { icon: HistoryIcon, label: "History", path: "/history", color: "from-indigo-500 to-indigo-600" },
];

const Home=()=> {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back!</h1>
        <p className="text-muted-foreground">Manage all your subscriptions in one place</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card
            key={feature.label}
            className="p-6 cursor-pointer transition-all hover:shadow-lg hover:scale-105 group"
            onClick={() => navigate(feature.path)}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground">{feature.label}</h3>
                <p className="text-sm text-muted-foreground">Click to explore</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}


export default Home ;