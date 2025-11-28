import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
const PlanSummary = ({
  selectedPlans,
  selectedDurations,
  platformData,
  setSelectedPlans,
  setSelectedDurations,
}) => {
  // Update duration for a specific platform
  const updateDurationForPlatform = (platformId, duration) => {
    setSelectedDurations((prev) => ({
      ...prev,
      [platformId]: duration,
    }));

    setSelectedPlans((prev) => {
      const updated = { ...prev };
      const item = updated[platformId];

      const platform = platformData.find((p) => p.id === platformId);
      if (!platform) return prev;

      const plan = platform.plans.find((p) => p.planName === item.planName);
      if (!plan) return prev;

      const tier = plan.tiers.find((t) => t.type === duration);
      if (!tier) return prev;

      updated[platformId] = {
        ...item,
        price: tier.price,
        duration: tier.duration,
        billingCycle: tier.type,
        billingLabel: tier.duration,
      };

      return updated;
    });
  };

  const calculateTotal = () =>
    Object.values(selectedPlans).reduce((sum, p) => sum + p.price, 0);

    const navigate = useNavigate();

  const handleProceed = () => {
    navigate("/dashboard/summary/payment", {
      state: { selectedPlans }   // send plans to payment page
    });
  };

  return (
    <div className="max-w-[900px] mx-auto px-6 py-10">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-2">Summary</h1>
      <p className="text-muted-foreground mb-6">
        Review your selected platform subscriptions
      </p>

      {/* Summary Cards */}
      <div className="space-y-4">
        {Object.values(selectedPlans).map((item) => (
          <div
            key={item.platformId}
            className="border rounded-xl shadow-sm p-5 bg-white"
          >
            <p className="text-lg font-semibold capitalize">
              {item.platformName}
            </p>

            <p className="text-sm text-muted-foreground capitalize">
              {item.planName} • {item.billingLabel}
            </p>

            {/* Per-platform Duration Switch */}
            <div className="flex gap-2 mt-3">
              {platformData
                .find((p) => p.id === item.platformId)
                ?.plans[0]?.tiers.map((tier) => (
                  <Button
                    key={tier.type}
                    variant={
                      selectedDurations[item.platformId] === tier.type
                        ? "default"
                        : "outline"
                    }
                    className="flex-1"
                    onClick={() =>
                      updateDurationForPlatform(item.platformId, tier.type)
                    }
                  >
                    {tier.duration}
                  </Button>
                ))}
            </div>

            {/* Price */}
            <p className="text-xl font-bold text-primary mt-3">
              ₹{item.price}
            </p>
          </div>
        ))}
      </div>

      <div className="my-6 border-t"></div>

      {/* Total */}
      <div className="flex justify-between text-lg font-semibold mb-4">
        <span>Total Amount</span>
        <span className="text-primary text-xl">₹{calculateTotal()}</span>
      </div>

      {/* Pay Button */}
      <Button      onClick={handleProceed} className="w-full py-4 rounded-xl text-base">
        Proceed to Pay
      </Button>
    </div>
  );
};

export default PlanSummary;
