import { loadStripe, Stripe } from "@stripe/stripe-js";

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
    if (!stripeKey) {
      console.warn("Stripe publishable key not configured");
      return null;
    }
    stripePromise = loadStripe(stripeKey);
  }
  return stripePromise;
};
