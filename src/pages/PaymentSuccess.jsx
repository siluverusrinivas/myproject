import { useLocation } from "react-router-dom";

const PaymentSuccess = () => {
  const { state } = useLocation();
  const selectedPlans = state?.selectedPlans || {};

  return (
    <div className="max-w-[600px] mx-auto text-center p-10">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        🎉 Payment Successful!
      </h1>

      <p className="text-lg text-gray-700 mb-6">
        You have successfully subscribed to the following plans:
      </p>

      <ul className="space-y-3">
        {Object.values(selectedPlans).map((p) => (
          <li key={p.platformId} className="p-4 bg-gray-100 rounded-lg">
            <span className="font-semibold">{p.platformName}</span> —{" "}
            {p.planName} ({p.billingLabel}) — ₹{p.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaymentSuccess;
