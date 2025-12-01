import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Button } from "../components/ui/button";
import { useToast } from "@/components/ui/use-toast";


const PaymentForm = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const selectedPlans = state?.selectedPlans || [];
  const { toast } = useToast();

  console.log("state",state)

  // Get logged-in user from Redux Toolkit
  const user = useSelector((state) => state.user.user);

  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      if (!user?.id) {
      toast({
        variant: "destructive",
        title: "User not found",
        description: "Please log in again.",
      });
      return;
    }

      // Convert selectedPlans object → array
   const selections = Object.values(selectedPlans).map((item) => ({
  platform: item.platformName,
  plan: item.planName,
  tier: item.duration,
  amount: item.price,
}));


      // POST to backend
      await axiosInstance.post("/userSubscription", {
        userId: user.id,
        selections,
      });
       
        // Success toast
    toast({
      className: "bg-green-600 text-white",
      title: "Payment Successful",
      description: "Your subscription has been activated!",
    });
      // Navigate to success screen
      navigate("payment-success", {
        state: { selectedPlans },
      });

    } catch (err) {
      console.error("Payment error:", err);
      const backendMsg = err?.response?.data?.message;

       toast({
      variant: "destructive",
      title: "Payment Failed",
      description: backendMsg || "Please try again.",
    });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[500px] mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Payment</h1>

      {/* Payment method buttons */}
      <div className="flex gap-4 mb-4">
        <Button
          variant={method === "upi" ? "default" : "outline"}
          onClick={() => setMethod("upi")}
        >
          UPI
        </Button>

        <Button
          variant={method === "card" ? "default" : "outline"}
          onClick={() => setMethod("card")}
        >
          Card
        </Button>
      </div>

      {method === "upi" && (
        <input
          type="text"
          placeholder="Enter UPI ID"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />
      )}

      {method === "card" && (
        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />
      )}

      <Button className="w-full py-3" onClick={handlePayment} disabled={loading}>
        {loading ? "Processing..." : "Pay Now"}
      </Button>
    </div>
  );
};

export default PaymentForm;