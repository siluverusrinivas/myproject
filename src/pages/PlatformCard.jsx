import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { ChevronDown, Check, X } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../components/ui/collapsible";
import { cn } from "../lib/utils";

const CARD_TRANSITION_MS = 600;
const FEATURE_COL_WIDTH = 160;
const PLAN_COL_WIDTH = 150;
const PLAN_GAP = 16;

const PlatformCard = ({
  platform,
  isSelected,
  isOpen,
  selectedPlan,
  tempPlan,
  duration, // backend: "Monthly", "Quarterly", "Annually"
  billingOptions,
  onOpenChange,
  onPlanClick,
  onDurationChange,
  onToggleSelection,
}) => {
  // ------------------ ANIMATION STATE ------------------
  const [mounted, setMounted] = useState(false);
  const [cardsInTable, setCardsInTable] = useState(false);
  const [cardTransitionTarget, setCardTransitionTarget] = useState(null);

  const headerRefs = useRef([]);
  const tableRefs = useRef([]);
  const prevIsOpen = useRef(isOpen);
  const [cardTransforms, setCardTransforms] = useState([]);
  const [tableCardsVisible, setTableCardsVisible] = useState(false);

  const planCount = platform.plans.length;

  const headerRailWidth =
    FEATURE_COL_WIDTH +
    planCount * PLAN_COL_WIDTH +
    Math.max(planCount - 1, 0) * PLAN_GAP;

  useEffect(() => setMounted(true), []);

  const measurePositions = () => {
    if (!headerRefs.current.length || !tableRefs.current.length) return;

    const transforms = headerRefs.current.map((headerEl, i) => {
      const tableEl = tableRefs.current[i];
      if (!headerEl || !tableEl) return { dx: 0, dy: 0 };

      const h = headerEl.getBoundingClientRect();
      const t = tableEl.getBoundingClientRect();

      return { dx: t.left - h.left, dy: t.top - h.top };
    });

    setCardTransforms(transforms);
  };

  useLayoutEffect(() => {
    if (!mounted) return;
    if (prevIsOpen.current === isOpen) return;

    if (isOpen) {
      requestAnimationFrame(() => {
        measurePositions();
        requestAnimationFrame(() => {
          setCardTransitionTarget("table");
          setCardsInTable(true);
          setTimeout(() => setTableCardsVisible(true), CARD_TRANSITION_MS / 2);
        });
      });
    } else {
      setCardTransitionTarget("header");
      setTableCardsVisible(false);
      measurePositions();
    }

    const timer = setTimeout(() => {
      if (!isOpen) setCardsInTable(false);
      setCardTransitionTarget(null);
    }, CARD_TRANSITION_MS);

    prevIsOpen.current = isOpen;
    return () => clearTimeout(timer);
  }, [isOpen, mounted]);

  // ------------------ ACTIVE NAME ------------------
  const activePlanName =
    tempPlan?.planName || selectedPlan?.planName || null;

  // ------------------ CARD RENDER ------------------
  const renderCard = (plan, index, refSetter, options = {}) => {
    const { position = "header" } = options;

    // Find tier using backend duration name
    const tier =
      plan.tiers.find(
        (t) => t.name=== duration
      ) || plan.tiers[0];

    const diff = cardTransforms[index];
    const dx = diff?.dx ?? 0;
    const dy = diff?.dy ?? 0;

    const animDown =
      cardTransitionTarget === "table" && position === "header";
    const animUp =
      cardTransitionTarget === "header" && position === "table";

    let transform;
    if (animDown && (dx || dy)) transform = `translate(${dx}px, ${dy}px)`;
    else if (animUp && (dx || dy))
      transform = `translate(${-dx}px, ${-dy}px)`;

    const transition =
      (animDown || animUp) && (dx || dy)
        ? `transform ${CARD_TRANSITION_MS}ms cubic-bezier(0.22,1,0.36,1)`
        : undefined;

    return (
      <div
        key={plan.name}
        ref={refSetter}
        onClick={() => {
          if (!isOpen) {
            onOpenChange(true);
            setTimeout(() => onPlanClick(plan), 20);
          } else {
            onPlanClick(plan);
          }
        }}
        style={{ transform, transition }}
        className={cn(
          "min-w-[150px] h-[70px] px-4 py-3 rounded-xl cursor-pointer shadow-md flex items-center justify-center transition-all duration-300",
          activePlanName === plan.name
            ? "text-white bg-gradient-to-r from-pink-500 to-blue-500 ring-2 ring-white/70 scale-105"
            : "text-white bg-gradient-to-r from-orange-500 to-green-500 hover:opacity-90"
        )}
      >
        {plan.name} — ₹{tier ? Number(tier.featureSet.amount) : 0}
      </div>
    );
  };

  const showHeaderCards =
    cardTransitionTarget === "table" || !cardsInTable;

  // ------------------ BUILD FEATURE LIST ------------------
  const featureKeys = Array.from(
    new Set(
      platform.plans.flatMap((p) =>
        p.tiers.flatMap((t) => Object.keys(t.featureSet.features))
      )
    )
  );

  // ------------------ MAIN JSX ------------------
  return (
    <Card
      className={cn("relative", isSelected && "ring-2 ring-primary")}
      style={{ overflow: cardTransitionTarget ? "visible" : "hidden" }}
    >
      <Collapsible open={isOpen} onOpenChange={onOpenChange}>
        {/* HEADER */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img
                src={platform.logoUrl}
                alt={platform.name}
                className="h-[100px] w-[150px] object-contain"
              />
              {isSelected && (
                <Badge className="bg-primary text-white">Selected</Badge>
              )}
            </div>

            {showHeaderCards && (
              <div className="flex-1 flex space-between">
                <div
                  className="flex gap-4 relative"
                  style={{
                    width: headerRailWidth,
                    marginLeft: FEATURE_COL_WIDTH,
                  }}
                >
                  {platform.plans.map((plan, index) =>
                    renderCard(
                      plan,
                      index,
                      (el) => (headerRefs.current[index] = el),
                      { position: "header" }
                    )
                  )}
                </div>
              </div>
            )}

            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon">
                <ChevronDown
                  className={cn(
                    "h-5 w-5 transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </Button>
            </CollapsibleTrigger>
          </div>
        </div>

        {/* CONTENT */}
        <CollapsibleContent className="collapsible-section">
          <div className="border-t p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="py-0 w-[160px] text-left">Feature</th>

                    {platform.plans.map((plan, index) => (
                      <th
                        key={plan.name}
                        className="py-0 text-center h-[70px]"
                      >
                        <div
                          className={cn(
                            "h-[70px] w-[150px] mx-auto flex items-center justify-center transition-opacity",
                            !tableCardsVisible && "opacity-0"
                          )}
                          ref={(el) => (tableRefs.current[index] = el)}
                        >
                          {tableCardsVisible &&
                            renderCard(plan, index, null, {
                              position: "table",
                            })}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {featureKeys.map((featKey, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2 capitalize">{featKey}</td>

                      {platform.plans.map((plan) => {
                        const tier =
                          plan.tiers.find(
                            (t) =>
                              t.name.toLowerCase() ===
                              duration.toLowerCase()
                          ) || plan.tiers[0];

                        const value = tier.featureSet.features[featKey];

                        // -----------------------------
                        // CUSTOM LOGIC ONLY FOR 2 KEYS
                        // -----------------------------
                        const specialKeys = [
                          "priorityStreaming",
                          "premiumSupport",
                        ];

                        if (specialKeys.includes(featKey)) {
                          const isTrue =
                            value === true || value === "true";
                          const isFalse =
                            value === false || value === "false";

                          return (
                            <td
                              key={plan.name}
                              className={cn(
                                "text-center py-2",
                                activePlanName === plan.name &&
                                  "bg-gray-100 font-semibold"
                              )}
                            >
                              {isTrue ? (
                                <Check className="text-green-600 mx-auto" />
                              ) : isFalse ? (
                                <Check className="text-gray-400 mx-auto opacity-40" />
                              ) : (
                                value?.toString?.() ?? "-"
                              )}
                            </td>
                          );
                        }

                        // -----------------------------
                        // DEFAULT LOGIC FOR ALL OTHERS
                        // -----------------------------
                        return (
                          <td
                            key={plan.name}
                            className={cn(
                              "text-center py-2",
                              activePlanName === plan.name &&
                                "bg-gray-100 font-semibold"
                            )}
                          >
                            {typeof value === "boolean" ? (
                              value ? (
                                <Check className="text-green-600 mx-auto" />
                              ) : (
                                <X className="text-red-600 mx-auto" />
                              )
                            ) : Array.isArray(value) ? (
                              value.join(", ")
                            ) : (
                              value
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* BILLING OPTIONS */}
            <div className="flex flex-col items-center gap-2 mt-6">
              <div className="flex flex-wrap justify-center gap-2">
                {billingOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => onDurationChange(option.value)}
                    className={cn(
                      "px-4 py-2 rounded-full border text-sm font-medium transition-colors",
                      option.value === duration
                        ? "bg-primary text-white border-primary"
                        : "bg-white text-gray-700 border-gray-300 hover:border-primary"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SELECT BUTTON */}
            <div className="mt-6 flex justify-center">
              <Button
                onClick={onToggleSelection}
                className="px-6 w-auto text-sm"
                variant={isSelected ? "secondary" : "default"}
              >
                {isSelected ? "Remove from Selection" : "Add to Selection"}
              </Button>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

export default PlatformCard;
