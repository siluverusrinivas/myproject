import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import {
  Calendar,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Sparkles
} from "lucide-react";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axiosInstance.get("/userSubscription");
        const data = res.data;
          console.log("user data",data)
        const formatted = [];
        Object.entries(data.platforms).forEach(([platformName, tiers]) => {
          tiers.forEach((tierItem, index) => {
            formatted.push({
              id: `${platformName}-${index}`,
              platform: platformName,
              plan: tierItem.plan,
              tier: tierItem.tier,
              amount: tierItem.amount,
              date: tierItem.startDate,
              expiresIn: tierItem.endDate,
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

  const getPlatformIcon = (platform) => {
    return <Sparkles className="h-5 w-5" />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <Skeleton className="h-10 w-80 mb-3" />
            <Skeleton className="h-5 w-96" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-40 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-10 animate-fade-in">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
              Subscription History
            </h1>
          </div>
          <p className="text-lg text-muted-foreground ml-14">
            Track and manage all your subscription activity
          </p>
        </div>

        {/* Empty State */}
        {history.length === 0 ? (
          <Card className="p-12 text-center border-2 border-dashed animate-fade-in">
            <div className="max-w-md mx-auto">
              <div className="mb-4 inline-flex p-4 bg-muted rounded-full">
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No subscription history yet</h3>
              <p className="text-muted-foreground">
                Your subscription history will appear here once you start subscribing to platforms.
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((item, index) => (
              <Card
                key={item.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Gradient overlay for active subscriptions */}
                {item.status === "active" && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}

                <div className="relative p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    {/* Left Section */}
                    <div className="flex items-start gap-4 flex-1">
                      {/* Platform Icon */}
                      <div className="flex-shrink-0 p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        {getPlatformIcon(item.platform)}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-foreground capitalize truncate">
                            {item.platform}
                          </h3>
                          <Badge
                            variant={item.status === "active" ? "default" : "secondary"}
                            className={`
                              flex items-center gap-1.5 px-3 py-1 font-medium
                              ${item.status === "active"
                                ? "bg-success/10 text-success border-success/20 hover:bg-success/20"
                                : "bg-muted text-muted-foreground"}
                            `}
                          >
                            {item.status === "active" ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5" />
                            )}
                            {item.status === "active" ? "Active" : "Expired"}
                          </Badge>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-sm font-medium text-foreground/80">
                            {item.plan} ({item.tier})
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" />
                              <span>Started {formatDate(item.date)}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-4 w-4" />
                              <span>
                                {item.status === "active" ? "Expires" : "Expired"}{" "}
                                {formatDate(item.expiresIn)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Section - Amount */}
                    <div className="flex-shrink-0 text-right md:text-right">
                      <div className="inline-block">
                        <div className="text-3xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
                          ₹{item.amount.toLocaleString()}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Total paid</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}