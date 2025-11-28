import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axiosInstance.get("/userSubscription");
        const data = res.data;

        const formatted = [];

        // Convert platforms → flat array like your mock format
        Object.entries(data.platforms).forEach(([platformName, tiers]) => {
          tiers.forEach((tierItem, index) => {
            formatted.push({
              id: `${platformName}-${index}`,
              platform: platformName,
              plan: tierItem.tier,
              amount: tierItem.amount,
              date: tierItem.startDate,
              status: tierItem.active ? "active" : "expired",
            });
          });
        });

        setHistory(formatted);
      } catch (err) {
        console.error("History fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Subscription History</h1>
        <p className="text-muted-foreground">View all your past subscriptions</p>
      </div>

      <div className="space-y-4">
        {history.map((item) => (
          <Card key={item.id} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg capitalize">{item.platform}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.plan} Plan - {new Date(item.date).toLocaleDateString()}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold text-foreground">₹{item.amount}</p>

                <Badge
                  variant={item.status === "active" ? "default" : "secondary"}
                  className={item.status === "active" ? "bg-green-500" : ""}
                >
                  {item.status}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
