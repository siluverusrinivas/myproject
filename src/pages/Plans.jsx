


import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
// import { transformSubscriptions } from "../utils/transformSubscriptions";
import PlatformCard from "./PlatformCard";
import PlanSummary from "./PlanSummary";
import { X } from "lucide-react";

const Plans = () => {
  const [platforms, setPlatforms] = useState([]);

  // ⭐ single source of truth for each platform:
  // { [platformId]: { duration, temp, selected } }
  // temp    → highlighted UI selection (before Add to Selection)
  // selected → final confirmed selection (shown in sticky + modal)
  const [planState, setPlanState] = useState({});

  // only ONE accordion open at a time
  const [openPlatformId, setOpenPlatformId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [showSummary, setShowSummary] = useState(false);
  const [openDurationFor, setOpenDurationFor] = useState(null);

  useEffect(() => {
    const fetchSubs = async () => {
      try {
        const res = await axiosInstance.get("/subscriptions");
        setPlatforms((res.data));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSubs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const platformDefaultDuration = (platform) =>
    platform?.plans?.[0]?.tiers?.[0]?.type ?? "monthly";

  const getSelectionForPlatform = (platformId) =>
    planState[platformId] || {};

  const getDurationForPlatform = (platform) => {
    const entry = planState[platform.id];
    return (
      entry?.duration ||
      entry?.selected?.billingCycle ||
      platformDefaultDuration(platform)
    );
  };

  // ⭐ When opening/closing a platform accordion
  const handleOpenChange = (platform, isOpen) => {
    if (!isOpen) {
      // closing → clear temp highlight but keep final selection
      setOpenPlatformId(null);
      setPlanState((prev) => {
        const existing = prev[platform.id];
        if (!existing) return prev;
        return {
          ...prev,
          [platform.id]: {
            ...existing,
            temp: null, // so when re-opened, selected takes priority
          },
        };
      });
      return;
    }

    setOpenPlatformId(platform.id);

    // On open: ensure entry exists & default temp selection if nothing is selected yet
    setPlanState((prev) => {
      const existing = prev[platform.id];

      // If we already have a selection entry, just ensure duration is set
      if (existing) {
        const duration =
          existing.duration ||
          existing.selected?.billingCycle ||
          platformDefaultDuration(platform);

        return {
          ...prev,
          [platform.id]: {
            ...existing,
            duration,
            // if there is a selected plan, we let that drive the highlight
            temp: existing.selected ? null : existing.temp,
          },
        };
      }

      // No entry yet → create default temp selection (basic or first plan)
      const defaultDuration = platformDefaultDuration(platform);
      const basePlan =
        platform.plans.find(
          (p) => p.planName.toLowerCase() === "basic"
        ) || platform.plans[0];

      const tier =
        basePlan.tiers.find((t) => t.type === defaultDuration) ||
        basePlan.tiers[0];

      return {
        ...prev,
        [platform.id]: {
          duration: tier.type,
          temp: {
            platformId: platform.id,
            platformName: platform.name,
            planName: basePlan.planName,
            billingCycle: tier.type,
            duration: tier.duration,
            billingLabel: tier.duration,
            price: tier.price,
          },
          selected: null,
        },
      };
    });
  };

  // ⭐ User clicks a plan card inside PlatformCard
  const handlePlanClick = (platform, plan) => {
    setPlanState((prev) => {
      const existing = prev[platform.id] || {};
      const duration =
        existing.duration ||
        existing.selected?.billingCycle ||
        platformDefaultDuration(platform);

      const tier =
        plan.tiers.find((t) => t.type === duration) || plan.tiers[0];

      return {
        ...prev,
        [platform.id]: {
          ...existing,
          duration: tier.type,
          temp: {
            platformId: platform.id,
            platformName: platform.name,
            planName: plan.planName,
            billingCycle: tier.type,
            duration: tier.duration,
            billingLabel: tier.duration,
            price: tier.price,
          },
        },
      };
    });
  };

  // ⭐ Duration change (inside platform card or from sticky summary)
  const handleDurationChange = (platform, newDurationType) => {
    setPlanState((prev) => {
      const existing = prev[platform.id];
      if (!existing) return prev;

      const basePlanName =
        existing.temp?.planName || existing.selected?.planName;

      const basePlan =
        platform.plans.find((p) => p.planName === basePlanName) ||
        platform.plans[0];

      const tier =
        basePlan.tiers.find((t) => t.type === newDurationType) ||
        basePlan.tiers[0];

      const updateChoice = (choice) =>
        choice
          ? {
              ...choice,
              billingCycle: tier.type,
              duration: tier.duration,
              billingLabel: tier.duration,
              price: tier.price,
            }
          : null;

      return {
        ...prev,
        [platform.id]: {
          ...existing,
          duration: tier.type,
          temp: existing.temp ? updateChoice(existing.temp) : existing.temp,
          // if there is no temp but user changes duration, update the final selection
          selected:
            !existing.temp && existing.selected
              ? updateChoice(existing.selected)
              : existing.selected,
        },
      };
    });
  };

  // ⭐ Add to Selection / Remove from Selection
  const handleToggleSelection = (platform) => {
    setPlanState((prev) => {
      const existing = prev[platform.id];
      if (!existing) return prev;

      // If already selected → remove entirely
      if (existing.selected) {
        const updated = { ...prev };
        delete updated[platform.id];
        return updated;
      }

      // Not yet selected → promote temp → selected
      if (!existing.temp) return prev;

      return {
        ...prev,
        [platform.id]: {
          ...existing,
          selected: { ...existing.temp },
          temp: null,
        },
      };
    });
  };

  // ⭐ Helpers for sticky bar & modal
  const selectedEntries = Object.entries(planState).filter(
    ([_, value]) => value.selected
  );

  const selectedPlansForSummary = Object.fromEntries(
    selectedEntries.map(([platformId, value]) => [
      platformId,
      value.selected,
    ])
  );

  const selectedDurationsForSummary = Object.fromEntries(
    Object.entries(planState).map(([platformId, value]) => [
      platformId,
      value.duration,
    ])
  );

  // Wrapper so PlanSummary can still "setSelectedPlans" like before
  const setSelectedPlansFromSummary = (updater) => {
    setPlanState((prev) => {
      const currentSelected = {};
      for (const [pid, val] of Object.entries(prev)) {
        if (val.selected) currentSelected[pid] = val.selected;
      }

      const nextSelected =
        typeof updater === "function"
          ? updater(currentSelected)
          : updater || {};

      const nextState = { ...prev };

      // Clear old selected
      for (const [pid, val] of Object.entries(nextState)) {
        if (val.selected) {
          nextState[pid] = { ...val, selected: null };
        }
      }

      // Apply new selected
      for (const [pid, sel] of Object.entries(nextSelected)) {
        const existing = nextState[pid] || {
          duration: sel.billingCycle,
          temp: null,
        };
        nextState[pid] = {
          ...existing,
          selected: sel,
        };
      }

      return nextState;
    });
  };

  // Wrapper so PlanSummary can still "setSelectedDurations" like before
  const setSelectedDurationsFromSummary = (updater) => {
    setPlanState((prev) => {
      const currentDurations = {};
      for (const [pid, val] of Object.entries(prev)) {
        if (val.duration) currentDurations[pid] = val.duration;
      }

      const nextDurations =
        typeof updater === "function"
          ? updater(currentDurations)
          : updater || {};

      const nextState = { ...prev };

      for (const [pid, durationType] of Object.entries(nextDurations)) {
        const existing = nextState[pid];
        if (!existing) continue;

        const platform = platforms.find((p) => p.id == pid);
        if (!platform) continue;

        const basePlanName =
          existing.selected?.planName || existing.temp?.planName;

        const basePlan =
          platform.plans.find((p) => p.planName === basePlanName) ||
          platform.plans[0];

        const tier =
          basePlan.tiers.find((t) => t.type === durationType) ||
          basePlan.tiers[0];

        const apply = (choice) =>
          choice
            ? {
                ...choice,
                billingCycle: tier.type,
                duration: tier.duration,
                billingLabel: tier.duration,
                price: tier.price,
              }
            : null;

        nextState[pid] = {
          ...existing,
          duration: tier.type,
          temp: existing.temp ? apply(existing.temp) : existing.temp,
          selected: existing.selected
            ? apply(existing.selected)
            : existing.selected,
        };
      }

      return nextState;
    });
  };

  const clearAllSelections = () => {
    setPlanState({});
  };

  const removeSingleSelection = (platformId) => {
    setPlanState((prev) => {
      const updated = { ...prev };
      delete updated[platformId];
      return updated;
    });
  };

  return (
    <div className="max-w-auto mx-auto pl-6 pr-10 relative">
      <div className="space-y-4 pb-24">
        {platforms.map((platform) => {
          const selection = getSelectionForPlatform(platform.id);
          const duration = getDurationForPlatform(platform);
          const isSelected = !!selection.selected;
          const selectedPlan = selection.selected || null;
          const tempPlan = selection.temp || null;

          return (
            <PlatformCard
              key={platform.id}
              platform={platform}
              isOpen={openPlatformId === platform.id}
              isSelected={isSelected}
              selectedPlan={selectedPlan}
              tempPlan={tempPlan}
              duration={duration}
              billingOptions={platform.plans[0].tiers.map((tier) => ({
                value: tier.type,
                label: tier.duration,
              }))}
              onOpenChange={(open) => handleOpenChange(platform, open)}
              onPlanClick={(plan) => handlePlanClick(platform, plan)}
              onDurationChange={(newDuration) =>
                handleDurationChange(platform, newDuration)
              }
              onToggleSelection={() => handleToggleSelection(platform)}
            />
          );
        })}
      </div>

      {/* Sticky summary */}
      {selectedEntries.length > 0 && (
        <div className="sticky bottom-0 bg-gray-100 p-4 pb-5 rounded-t-xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)] border-t border-gray-300">
          <button
            onClick={clearAllSelections}
            className="absolute top-3 right-4 p-1 rounded-full hover:bg-gray-200 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div onClick={() => setShowSummary(true)} className="cursor-pointer">
            <p className="font-semibold text-lg">
              {selectedEntries.length} Platforms Selected
            </p>

            <div className="mt-2 space-y-1">
              {selectedEntries.map(([platformId, entry]) => {
                const item = entry.selected;
                const platform = platforms.find(
                  (p) => p.id == platformId
                );
                const billingOptions =
                  platform?.plans?.[0]?.tiers?.map((t) => ({
                    value: t.type,
                    label: t.duration,
                  })) || [];

                return (
                  <div
                    key={platformId}
                    className="flex items-center gap-3 text-sm text-gray-700"
                  >
                    <span>
                      {item.platformName} — {item.planName} (
                      {item.billingLabel})
                    </span>
                    <div className="flex items-center gap-2">
                      {/* + Button to open dropdown */}
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenDurationFor((prev) =>
                              prev == platformId ? null : platformId
                            );
                          }}
                          className="px-2 py-1 border rounded"
                        >
                          +
                        </button>

                        {openDurationFor == platformId && (
                          <div className="absolute left-0 mt-1 bg-white border rounded shadow-md z-50">
                            {billingOptions.map((opt) => (
                              <div
                                key={opt.value}
                                className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDurationChange(platform, opt.value);
                                  setOpenDurationFor(null);
                                }}
                              >
                                {opt.label}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <span className="font-semibold">₹{item.price}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeSingleSelection(platformId);
                        }}
                        className="p-1 rounded-full hover:bg-gray-200 transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-gray-300 ">
                <div className="flex items-center justify-between mt-2">
                  <div>
              <p className="text-sm text-gray-500 uppercase">Total</p>
              <p className="text-2xl font-bold">
                ₹
                {selectedEntries.reduce(
                  (sum, [, entry]) => sum + (entry.selected?.price || 0),
                  0
                )}
              </p>
              </div>
            
    <button
      onClick={(e) => {
        e.stopPropagation(); 
        setShowSummary(true); 
      }}
      className="px-4 py-2 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition "
    >
      Proceed to Payment
    </button>
  </div>
  </div>
            </div>
          </div>
      )}

      {/* Modal */}
      {showSummary && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center"
          onClick={() => setShowSummary(false)}
        >
          <div
            className="bg-white w-full max-w-2xl p-6 rounded-2xl shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowSummary(false)}
              className="absolute top-3 right-3 p-1 bg-gray-200 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <PlanSummary
              selectedPlans={selectedPlansForSummary}
              selectedDurations={selectedDurationsForSummary}
              platformData={platforms}
              setSelectedPlans={setSelectedPlansFromSummary}
              setSelectedDurations={setSelectedDurationsFromSummary}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Plans;
