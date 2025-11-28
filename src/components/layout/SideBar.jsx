import { Home, CreditCard, History, FileText, Gift, ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "../NavLink";
import { Button } from "../ui/button";
import { cn } from "/Users/DELL/Desktop/myproject/frontend/src/lib/utils"

const menuItems = [
  { icon: Home, label: "Home", path: "/home" },
  { icon: CreditCard, label: "Plans", path: "/plans" },
  { icon: History, label: "History", path: "/history" },
  { icon: FileText, label: "Plan Details", path: "/plan-details" },
  { icon: Gift, label: "Offers", path: "/offers" },
];

export const SideBar = ({ isCollapsed, onToggle }) => {
  return (
    <aside
      className={cn(
        "bg-card border-r border-border h-full transition-all duration-300 flex flex-col",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="p-4 flex items-center justify-between border-b border-border">
        {!isCollapsed && (
          <h1 className="text-xl font-bold bg-primary bg-clip-text text-transparent">
            SubsHub
          </h1>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="hover:bg-muted"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex-1 p-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors",
              "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
            activeClassName="bg-primary/10 text-primary font-medium"
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
