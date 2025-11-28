import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "../src/components/ui/toaster";
import { Toaster as Sonner } from "../src/components/ui/sonner";
import { TooltipProvider } from "../src/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Auth pages
import Register from "./pages/Register";
import Login from "./pages/Login";

// Protected pages
import ProtectedRoute from "./components/ProtectedRoute";
import { MainLayout } from "./components/layout/MainLayout";

// App pages
import Home from "./pages/Home";
import Plans from "./pages/Plans";
import History from "./pages/History";
import PlanDetails from "./pages/PlanDetails";
import Offers from "./pages/Offers";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import PlanSummary from "./pages/PlanSummary";
import PaymentForm from "./pages/PaymentForm";
import PaymentSuccess from "./pages/PaymentSuccess";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Register/>}/>
          <Route path="/login" element={<Login />} />

          {/* Protected Dashboard + All Pages Inside */}
        
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Home />
                </MainLayout>
              </ProtectedRoute>
            }
          />
    
          {/* Nested routes inside MainLayout */}
          <Route
            path="/plans"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Plans />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route 
  path="/plans/summary" 
  element={
    <ProtectedRoute>
      <MainLayout>
        <PlanSummary />
      </MainLayout>
    </ProtectedRoute>
  }
/>

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <History />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/plan-details"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PlanDetails />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/offers"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Offers />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/profile"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Profile />
                </MainLayout>
              </ProtectedRoute>
            }
          />

            <Route
            path="/dashboard/summary/payment"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PaymentForm />
                </MainLayout>
              </ProtectedRoute>
            }
          />

           <Route
            path="dashboard/summary/payment/payment-success"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <PaymentSuccess />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
