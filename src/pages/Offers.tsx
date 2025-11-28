import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tag, Clock } from "lucide-react";

const mockOffers = [
  {
    id: 1,
    platform: "Amazon Prime Video",
    title: "Get 3 months at 50% off",
    description: "Subscribe to any plan and get 50% discount for the first 3 months",
    discount: "50% OFF",
    validUntil: "2025-02-28",
  },
  {
    id: 2,
    platform: "Disney+ Hotstar",
    title: "Annual plan special",
    description: "Annual plan at ₹1499 - Save 40% compared to monthly billing",
    discount: "40% OFF",
    validUntil: "2025-03-15",
  },
  {
    id: 3,
    platform: "Netflix",
    title: "Student discount",
    description: "Verify your student status and get 20% off on any plan",
    discount: "20% OFF",
    validUntil: "2025-12-31",
  },
];

 const Offers=()=> {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Special Offers</h1>
        <p className="text-muted-foreground">Don't miss out on these amazing deals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockOffers.map((offer) => (
          <Card key={offer.id} className="p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <Badge className="bg-gradient-to-r from-primary to-accent">
                <Tag className="h-3 w-3 mr-1" />
                {offer.discount}
              </Badge>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-bold mb-2">{offer.platform}</h3>
              <h4 className="text-lg text-primary mb-2">{offer.title}</h4>
              <p className="text-muted-foreground">{offer.description}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Valid until {new Date(offer.validUntil).toLocaleDateString()}
              </div>
              <Button>Claim Offer</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Offers;