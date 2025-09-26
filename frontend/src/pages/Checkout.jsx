import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../components/CheckoutForm";
import { CreditCard } from "lucide-react";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE || "pk_test_XXXXXXXXXXXXXXXX"
);

export default function Checkout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden">
        {/* Decorative blurred shapes */}
        <div className="absolute w-60 h-60 bg-orange-200/40 rounded-full blur-3xl -top-20 -left-20"></div>
        <div className="absolute w-72 h-72 bg-red-200/40 rounded-full blur-3xl bottom-0 right-0"></div>

        {/* Header */}
        <div className="relative z-10 text-center mb-6">
          <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-orange-400 to-red-400 rounded-full flex items-center justify-center shadow-md mb-4">
            <CreditCard className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold text-orange-700 drop-shadow-sm">
            Checkout
          </h2>
          <p className="text-red-500 font-medium">
            Secure and easy payment with Stripe
          </p>
        </div>

        {/* Stripe Form */}
        <div className="relative z-10">
          <Elements stripe={stripePromise}>
            <CheckoutForm />
          </Elements>
        </div>
      </div>
    </div>
  );
}
