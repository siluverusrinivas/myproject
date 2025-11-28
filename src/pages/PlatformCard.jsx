// import { useState, useEffect, useRef, useLayoutEffect } from "react";
// import { ChevronDown, Check, X } from "lucide-react";
// import { Card } from "../components/ui/card";
// import { Button } from "../components/ui/button";
// import { Badge } from "../components/ui/badge";
// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "../components/ui/collapsible";
// import { cn } from "../lib/utils";




// const CARD_TRANSITION_MS = 600;
// const FEATURE_COL_WIDTH = 160;
// const PLAN_COL_WIDTH = 150;
// const PLAN_GAP = 16;

// const PlatformCard = ({
//   platform,
//   isSelected,
//   isOpen,
//   selectedPlans,
//     highlightedPlans,
//   selectedDuration,
//   billingOptions,
//   onToggleSelect,
//   onToggleOpen,
//   onDurationChange,
//   selectPlanType,
// }) => {
//   const [mounted, setMounted] = useState(false);
//   const [cardsInTable, setCardsInTable] = useState(false);
//   const [cardTransitionTarget, setCardTransitionTarget] = useState(null);

//   const headerRefs = useRef([]);
//   const tableRefs = useRef([]);
//   const prevIsOpen = useRef(isOpen);

//   const [cardTransforms, setCardTransforms] = useState([]);
//   const [tableCardsVisible, setTableCardsVisible] = useState(false);
//   const planCount = platform.plans.length;

//   const headerRailWidth =
//     FEATURE_COL_WIDTH +
//     planCount * PLAN_COL_WIDTH +
//     Math.max(planCount - 1, 0) * PLAN_GAP;

//   useEffect(() => setMounted(true), []);

//   const measurePositions = () => {
//     if (!headerRefs.current.length || !tableRefs.current.length) return;

//     const transforms = headerRefs.current.map((headerEl, i) => {
//       const tableEl = tableRefs.current[i];
//       if (!headerEl || !tableEl) return 0;

//       const h = headerEl.getBoundingClientRect();
//       const t = tableEl.getBoundingClientRect();

//       return {
//         dx: t.left - h.left,
//         dy: t.top - h.top,
//       };
//     });

//     setCardTransforms(transforms);
//   };

//   useLayoutEffect(() => {
//     if (!mounted) return;
//     if (prevIsOpen.current === isOpen) return;

//     if (isOpen) {
//       requestAnimationFrame(() => {
//         measurePositions();
//         requestAnimationFrame(() => {
//           setCardTransitionTarget("table");
//           setCardsInTable(true);
//           setTimeout(() => setTableCardsVisible(true), CARD_TRANSITION_MS / 2);
//         });
//       });
//     } else {
//       setCardTransitionTarget("header");
//       setTableCardsVisible(false);
//       measurePositions();
//     }

//     const timer = setTimeout(() => {
//       if (!isOpen) {
//         setCardsInTable(false);
//       }
//       setCardTransitionTarget(null);
//     }, CARD_TRANSITION_MS);

//     prevIsOpen.current = isOpen;

//     return () => clearTimeout(timer);
//   }, [isOpen, mounted]);

//   // ⭐ Auto-select default plan ONLY when collapsible expands (without affecting initial render)
//   useEffect(() => {
//     // Only when moving from closed → open
//     if (!prevIsOpen.current && isOpen) {
//       const alreadySelected = selectedPlans[platform.id];

//       // Only select if user hasn't chosen anything yet
//       if (!alreadySelected && platform.plans.length > 0) {
//         const defaultPlan = platform.plans[0]; // Mobile plan (first one)
//         selectPlanType(defaultPlan);
//       }
//     }

//     prevIsOpen.current = isOpen;
//   }, [isOpen]);

//   const renderCard = (plan, index, refSetter, options = {}) => {
//     const { position = "header" } = options;
//     const tier = plan.tiers.find((t) => t.type === selectedDuration);
//     const active = highlightedPlans[platform.id]?.planName === plan.planName;

//     const transformDiff = cardTransforms[index];
//     const dx = transformDiff?.dx ?? 0;
//     const dy = transformDiff?.dy ?? 0;

//     const shouldAnimateDown =
//       cardTransitionTarget === "table" && position === "header";
//     const shouldAnimateUp =
//       cardTransitionTarget === "header" && position === "table";

//     let transform = undefined;

//     if (shouldAnimateDown && (dx || dy)) {
//       transform = `translate(${dx}px, ${dy}px)`;
//     } else if (shouldAnimateUp && (dx || dy)) {
//       transform = `translate(${-dx}px, ${-dy}px)`;
//     }

//     const transition =
//       (shouldAnimateDown || shouldAnimateUp) && (dx || dy)
//         ? `transform ${CARD_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
//         : undefined;

//     return (
//       <div
//         key={plan.planName}
//         ref={refSetter}
//         onClick={() => selectPlanType(plan)}
//         style={{ transform, transition }}
//         className={cn(
//           "min-w-[150px] h-[70px] px-4 py-3 rounded-xl cursor-pointer shadow-md flex items-center justify-center transition-all duration-300",
//           active
//             ? "text-white bg-gradient-to-r from-pink-500 to-blue-500 ring-2 ring-white/70 scale-105"
//             : "text-white bg-gradient-to-r from-orange-500 to-green-500 hover:opacity-90"
//         )}
//       >
//         {plan.planName} — ₹{tier?.price}
//       </div>
//     );
//   };

//   const showHeaderCards = cardTransitionTarget === "table" || !cardsInTable;

//   return (
//     <Card
//       className={cn("relative", isSelected && "ring-2 ring-primary")}
//       style={{ overflow: cardTransitionTarget ? "visible" : "hidden" }}
//     >
//       <Collapsible open={isOpen} onOpenChange={onToggleOpen}>
//         {/* HEADER */}
//         <div className="p-6">
//           <div className="flex items-center justify-between gap-6 p-3">
//             <div className="flex items-center gap-3">
//               <img
//                 src={platform.logo}
//                 alt={platform.name}
//                 className="h-[70px] w-[50px] object-contain object-center"
//               />
//               {isSelected && (
//                 <Badge className="bg-primary text-white">Selected</Badge>
//               )}
//             </div>

//             {showHeaderCards && (
//               <div className="flex-1 flex justify-center">
//                 <div
//                   className="flex gap-4 relative"
//                   style={{
//                     width: headerRailWidth,
//                     marginLeft: FEATURE_COL_WIDTH,
//                   }}
//                 >
//                   {platform.plans.map((plan, index) =>
//                     renderCard(
//                       plan,
//                       index,
//                       (el) => (headerRefs.current[index] = el),
//                       { position: "header" }
//                     )
//                   )}
//                 </div>
//               </div>
//             )}

//             {isOpen && (
//               <div className="flex-1 text-center">
//                 <p className="text-sm text-gray-400">
//                   Select a plan below to view full features 👇
//                 </p>
//               </div>
//             )}

//             <CollapsibleTrigger asChild>
//               <Button variant="ghost" size="icon" className="shrink-0">
//                 <ChevronDown
//                   className={cn(
//                     "h-5 w-5 transition-transform duration-[500ms]",
//                     isOpen && "rotate-180"
//                   )}
//                 />
//               </Button>
//             </CollapsibleTrigger>
//           </div>
//         </div>

//         {/* CONTENT */}
//         <CollapsibleContent className="collapsible-section">
//           <div className="border-t p-6">
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b">
//                     <th className="py-0 text-left w-[160px]">Feature</th>

//                     {platform.plans.map((plan, index) => (
//                       <th
//                         key={plan.planName}
//                         className="py-0 text-center h-[70px]"
//                       >
//                         <div
//                           className={cn(
//                             "h-[70px] w-[150px] mx-auto flex items-center justify-center transition-opacity duration-200",
//                             !tableCardsVisible && "opacity-0"
//                           )}
//                           ref={(el) => (tableRefs.current[index] = el)}
//                         >
//                           {tableCardsVisible &&
//                             renderCard(plan, index, null, { position: "table" })}
//                         </div>
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {platform.features.map((feature, idx) => (
//                     <tr key={idx} className="border-b">
//                       <td className="py-2">{feature.name}</td>

//                       {platform.plans.map((plan) => (
//                         <td
//                           key={plan.planName}
//                           className={cn(
//                             "text-center py-2",
//                             highlightedPlans[platform.id]?.planName ===
//                               plan.planName && "bg-gray-100 font-semibold"
//                           )}
//                         >
//                           {feature.values[plan.planName.toLowerCase()] ? (
//                             <Check className="text-green-600 mx-auto" />
//                           ) : (
//                             <X className="text-red-600 mx-auto" />
//                           )}
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <div className="flex flex-col items-center gap-2 mt-6">
//               <div className="flex flex-wrap justify-center gap-2">
//                 {billingOptions.map((option) => (
//                   <button
//                     key={option.value}
//                     onClick={() => onDurationChange(option.value)}
//                     className={cn(
//                       "px-4 py-2 rounded-full border text-sm font-medium transition-colors",
//                       option.value === selectedDuration
//                         ? "bg-primary text-white border-primary"
//                         : "bg-white text-gray-700 border-gray-300 hover:border-primary"
//                     )}
//                   >
//                     {option.label}
//                   </button>
//                 ))}
//               </div>
//               <p className="text-xs text-gray-500">
//                 Toggle billing cycle to compare monthly, quarterly, or annual
//                 prices.
//               </p>
//             </div>

//             <div className="mt-6 flex justify-center">
//               <Button
//                 onClick={onToggleSelect}
//                 className="px-6 w-auto text-sm"
//                 variant={isSelected ? "secondary" : "default"}
//               >
//                 {isSelected ? "Remove from Selection" : "Add to Selection"}
//               </Button>
//             </div>
//           </div>
//         </CollapsibleContent>
//       </Collapsible>
//     </Card>
//   );
// };


// export default PlatformCard;



// import { useState, useEffect, useRef, useLayoutEffect } from "react";
// import { ChevronDown, Check, X } from "lucide-react";
// import { Card } from "../components/ui/card";
// import { Button } from "../components/ui/button";
// import { Badge } from "../components/ui/badge";
// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "../components/ui/collapsible";
// import { cn } from "../lib/utils";

// const CARD_TRANSITION_MS = 600;
// const FEATURE_COL_WIDTH = 160;
// const PLAN_COL_WIDTH = 150;
// const PLAN_GAP = 16;

// const PlatformCard = ({
//   platform,
//   isSelected,
//   isOpen,
//   selectedPlan,  // final confirmed selection (or null)
//   tempPlan,      // temporary highlighted selection (or null)
//   duration,      // current billing type (e.g. "monthly")
//   billingOptions,
//   onOpenChange,
//   onPlanClick,
//   onDurationChange,
//   onToggleSelection,
// }) => {
//   const [mounted, setMounted] = useState(false);
//   const [cardsInTable, setCardsInTable] = useState(false);
//   const [cardTransitionTarget, setCardTransitionTarget] = useState(null);

//   const headerRefs = useRef([]);
//   const tableRefs = useRef([]);
//   const prevIsOpen = useRef(isOpen);

//   const [cardTransforms, setCardTransforms] = useState([]);
//   const [tableCardsVisible, setTableCardsVisible] = useState(false);
//   const planCount = platform.plans.length;

//   const headerRailWidth =
//     FEATURE_COL_WIDTH +
//     planCount * PLAN_COL_WIDTH +
//     Math.max(planCount - 1, 0) * PLAN_GAP;

//   useEffect(() => setMounted(true), []);

//   const measurePositions = () => {
//     if (!headerRefs.current.length || !tableRefs.current.length) return;

//     const transforms = headerRefs.current.map((headerEl, i) => {
//       const tableEl = tableRefs.current[i];
//       if (!headerEl || !tableEl) return 0;

//       const h = headerEl.getBoundingClientRect();
//       const t = tableEl.getBoundingClientRect();

//       return {
//         dx: t.left - h.left,
//         dy: t.top - h.top,
//       };
//     });

//     setCardTransforms(transforms);
//   };

//   useLayoutEffect(() => {
//     if (!mounted) return;
//     if (prevIsOpen.current === isOpen) return;

//     if (isOpen) {
//       requestAnimationFrame(() => {
//         measurePositions();
//         requestAnimationFrame(() => {
//           setCardTransitionTarget("table");
//           setCardsInTable(true);
//           setTimeout(
//             () => setTableCardsVisible(true),
//             CARD_TRANSITION_MS / 2
//           );
//         });
//       });
//     } else {
//       setCardTransitionTarget("header");
//       setTableCardsVisible(false);
//       measurePositions();
//     }

//     const timer = setTimeout(() => {
//       if (!isOpen) {
//         setCardsInTable(false);
//       }
//       setCardTransitionTarget(null);
//     }, CARD_TRANSITION_MS);

//     prevIsOpen.current = isOpen;

//     return () => clearTimeout(timer);
//   }, [isOpen, mounted]);

//   const renderCard = (plan, index, refSetter, options = {}) => {
//     const { position = "header" } = options;

//     const tier = plan.tiers.find((t) => t.type === duration);
//     const activePlanName =
//       tempPlan?.planName || selectedPlan?.planName || null;
//     const isActive = activePlanName === plan.planName;

//     const transformDiff = cardTransforms[index];
//     const dx = transformDiff?.dx ?? 0;
//     const dy = transformDiff?.dy ?? 0;

//     const shouldAnimateDown =
//       cardTransitionTarget === "table" && position === "header";
//     const shouldAnimateUp =
//       cardTransitionTarget === "header" && position === "table";

//     let transform = undefined;

//     if (shouldAnimateDown && (dx || dy)) {
//       transform = `translate(${dx}px, ${dy}px)`;
//     } else if (shouldAnimateUp && (dx || dy)) {
//       transform = `translate(${-dx}px, ${-dy}px)`;
//     }

//     const transition =
//       (shouldAnimateDown || shouldAnimateUp) && (dx || dy)
//         ? `transform ${CARD_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
//         : undefined;

//     return (
//       <div
//         key={plan.planName}
//         ref={refSetter}
//         onClick={() => onPlanClick(plan)}
//         style={{ transform, transition }}
//         className={cn(
//           "min-w-[150px] h-[70px] px-4 py-3 rounded-xl cursor-pointer shadow-md flex items-center justify-center transition-all duration-300",
//           isActive
//             ? "text-white bg-gradient-to-r from-pink-500 to-blue-500 ring-2 ring-white/70 scale-105"
//             : "text-white bg-gradient-to-r from-orange-500 to-green-500 hover:opacity-90"
//         )}
//       >
//         {plan.planName} — ₹{tier?.price}
//       </div>
//     );
//   };

//   const showHeaderCards =
//     cardTransitionTarget === "table" || !cardsInTable;

//   const activePlanName =
//     tempPlan?.planName || selectedPlan?.planName || null;

//   return (
//     <Card
//       className={cn("relative", isSelected && "ring-2 ring-primary")}
//       style={{ overflow: cardTransitionTarget ? "visible" : "hidden" }}
//     >
//       <Collapsible open={isOpen} onOpenChange={onOpenChange}>
//         {/* HEADER */}
//         <div className="p-6">
//           <div className="flex items-center justify-between gap-6 p-3">
//             <div className="flex items-center gap-3">
//               <img
//                 src={platform.logo}
//                 alt={platform.name}
//                 className="h-[70px] w-[50px] object-contain object-center"
//               />
//               {isSelected && (
//                 <Badge className="bg-primary text-white">Selected</Badge>
//               )}
//             </div>

//             {showHeaderCards && (
//               <div className="flex-1 flex justify-center">
//                 <div
//                   className="flex gap-4 relative"
//                   style={{
//                     width: headerRailWidth,
//                     marginLeft: FEATURE_COL_WIDTH,
//                   }}
//                 >
//                   {platform.plans.map((plan, index) =>
//                     renderCard(
//                       plan,
//                       index,
//                       (el) => (headerRefs.current[index] = el),
//                       { position: "header" }
//                     )
//                   )}
//                 </div>
//               </div>
//             )}

//             {isOpen && (
//               <div className="flex-1 text-center">
//                 <p className="text-sm text-gray-400">
//                   Select a plan below to view full features 👇
//                 </p>
//               </div>
//             )}

//             <CollapsibleTrigger asChild>
//               <Button variant="ghost" size="icon" className="shrink-0">
//                 <ChevronDown
//                   className={cn(
//                     "h-5 w-5 transition-transform duration-[500ms]",
//                     isOpen && "rotate-180"
//                   )}
//                 />
//               </Button>
//             </CollapsibleTrigger>
//           </div>
//         </div>

//         {/* CONTENT */}
//         <CollapsibleContent className="collapsible-section">
//           <div className="border-t p-6">
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b">
//                     <th className="py-0 text-left w-[160px]">Feature</th>

//                     {platform.plans.map((plan, index) => (
//                       <th
//                         key={plan.planName}
//                         className="py-0 text-center h-[70px]"
//                       >
//                         <div
//                           className={cn(
//                             "h-[70px] w-[150px] mx-auto flex items-center justify-center transition-opacity duration-200",
//                             !tableCardsVisible && "opacity-0"
//                           )}
//                           ref={(el) => (tableRefs.current[index] = el)}
//                         >
//                           {tableCardsVisible &&
//                             renderCard(plan, index, null, {
//                               position: "table",
//                             })}
//                         </div>
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {platform.features.map((feature, idx) => (
//                     <tr key={idx} className="border-b">
//                       <td className="py-2">{feature.name}</td>

//                       {platform.plans.map((plan) => (
//                         <td
//                           key={plan.planName}
//                           className={cn(
//                             "text-center py-2",
//                             activePlanName === plan.planName &&
//                               "bg-gray-100 font-semibold"
//                           )}
//                         >
//                           {feature.values[plan.planName.toLowerCase()] ? (
//                             <Check className="text-green-600 mx-auto" />
//                           ) : (
//                             <X className="text-red-600 mx-auto" />
//                           )}
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <div className="flex flex-col items-center gap-2 mt-6">
//               <div className="flex flex-wrap justify-center gap-2">
//                 {billingOptions.map((option) => (
//                   <button
//                     key={option.value}
//                     onClick={() => onDurationChange(option.value)}
//                     className={cn(
//                       "px-4 py-2 rounded-full border text-sm font-medium transition-colors",
//                       option.value === duration
//                         ? "bg-primary text-white border-primary"
//                         : "bg-white text-gray-700 border-gray-300 hover:border-primary"
//                     )}
//                   >
//                     {option.label}
//                   </button>
//                 ))}
//               </div>
//               <p className="text-xs text-gray-500">
//                 Toggle billing cycle to compare monthly, quarterly, or annual
//                 prices.
//               </p>
//             </div>

//             <div className="mt-6 flex justify-center">
//               <Button
//                 onClick={onToggleSelection}
//                 className="px-6 w-auto text-sm"
//                 variant={isSelected ? "secondary" : "default"}
//               >
//                 {isSelected ? "Remove from Selection" : "Add to Selection"}
//               </Button>
//             </div>
//           </div>
//         </CollapsibleContent>
//       </Collapsible>
//     </Card>
//   );
// };

// export default PlatformCard;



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
  selectedPlan,  // final confirmed selection (or null)
  tempPlan,      // temporary highlighted selection (or null)
  duration,      // current billing type (e.g. "monthly")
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
      if (!headerEl || !tableEl) return 0;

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

  // ------------------ CARD RENDER ------------------
  const renderCard = (plan, index, refSetter, options = {}) => {
    const { position = "header" } = options;

    const tier = plan.tiers.find((t) => t.type === duration);
    const activeName = tempPlan?.planName || selectedPlan?.planName || null;
    const isActive = activeName === plan.planName;

    const diff = cardTransforms[index];
    const dx = diff?.dx ?? 0;
    const dy = diff?.dy ?? 0;

    const animDown = cardTransitionTarget === "table" && position === "header";
    const animUp = cardTransitionTarget === "header" && position === "table";

    let transform;

    if (animDown && (dx || dy)) transform = `translate(${dx}px, ${dy}px)`;
    else if (animUp && (dx || dy)) transform = `translate(${-dx}px, ${-dy}px)`;

    const transition =
      (animDown || animUp) && (dx || dy)
        ? `transform ${CARD_TRANSITION_MS}ms cubic-bezier(0.22,1,0.36,1)`
        : undefined;

    return (
      <div
        key={plan.planName}
        ref={refSetter}
        onClick={() => {
          if (!isOpen) {
            onOpenChange(true);

            // Select clicked plan immediately (after collapse triggers)
            setTimeout(() => onPlanClick(plan), 20);
          } else {
            onPlanClick(plan);
          }
        }}
        style={{ transform, transition }}
        className={cn(
          "min-w-[150px] h-[70px] px-4 py-3 rounded-xl cursor-pointer shadow-md flex items-center justify-center transition-all duration-300",
          isActive
            ? "text-white bg-gradient-to-r from-pink-500 to-blue-500 ring-2 ring-white/70 scale-105"
            : "text-white bg-gradient-to-r from-orange-500 to-green-500 hover:opacity-90"
        )}
      >
        {plan.planName} — ₹{tier?.price}
      </div>
    );
  };

  const showHeaderCards = cardTransitionTarget === "table" || !cardsInTable;
  const activePlanName = tempPlan?.planName || selectedPlan?.planName || null;

  // ------------------ MAIN JSX ------------------
  return (
    <Card
      className={cn("relative", isSelected && "ring-2 ring-primary")}
      style={{ overflow: cardTransitionTarget ? "visible" : "hidden" }}
    >
      <Collapsible open={isOpen} onOpenChange={onOpenChange}>
        {/* HEADER */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-6 ">

            <div className="flex items-center gap-3">
              <img
                src={platform.logo}
                alt={platform.name}
                className="h-[100px] w-[150px] object-contain"
              />

              {isSelected && (
                <Badge className="bg-primary text-white">Selected</Badge>
              )}
            </div>

            {showHeaderCards && (
              <div className="flex-1 flex space-bet
              ween">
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
                    "h-5 w-5 transition-transform duration-[500ms]",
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
            
            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="py-0 w-[160px] text-left">Feature</th>

                    {platform.plans.map((plan, index) => (
                      <th key={plan.planName} className="py-0 text-center h-[70px]">
                        <div
                          className={cn(
                            "h-[70px] w-[150px] mx-auto flex items-center justify-center transition-opacity duration-200",
                            !tableCardsVisible && "opacity-0"
                          )}
                          ref={(el) => (tableRefs.current[index] = el)}
                        >
                          {tableCardsVisible &&
                            renderCard(plan, index, null, { position: "table" })}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {platform.features.map((feat, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2">{feat.name}</td>

                      {platform.plans.map((plan) => (
                        <td
                          key={plan.planName}
                          className={cn(
                            "text-center py-2",
                            activePlanName === plan.planName &&
                              "bg-gray-100 font-semibold"
                          )}
                        >
                          {feat.values[plan.planName.toLowerCase()] ? (
                            <Check className="text-green-600 mx-auto" />
                          ) : (
                            <X className="text-red-600 mx-auto" />
                          )}
                        </td>
                      ))}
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

              <p className="text-xs text-gray-500">
                Toggle billing cycle to compare monthly, quarterly, or annual prices.
              </p>
            </div>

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

