import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, CheckCircle, Download } from "lucide-react";
import {
  PaymentElement,
  useStripe,
  useElements,
  Elements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const DonateForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [donationId, setDonationId] = useState<string | null>(null);
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    amount: "",
    donorName: "",
    donorEmail: "",
    message: "",
  });

  const presetAmounts = [10, 25, 50, 100, 250, 500];
  const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.amount || !formData.donorName || !formData.donorEmail) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount < 0.01) {
      toast({
        title: "Error",
        description: "Please enter a valid amount (minimum $0.01)",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // If Stripe is configured, use payment gateway
      if (stripeKey && stripe && elements) {
        // Create payment intent
        const { clientSecret, donationId: id } = await api.createPaymentIntent({
          amount,
          donorName: formData.donorName,
          donorEmail: formData.donorEmail,
          message: formData.message || undefined,
        });

        setDonationId(id);

        // Confirm payment
        const { error: submitError } = await elements.submit();
        if (submitError) {
          toast({
            title: "Error",
            description: submitError.message || "Failed to submit payment",
            variant: "destructive",
          });
          setLoading(false);
          return;
        }

        const { error } = await stripe.confirmPayment({
          elements,
          clientSecret,
          confirmParams: {
            return_url: `${window.location.origin}/donate?success=true`,
          },
          redirect: "if_required",
        });

        if (error) {
          toast({
            title: "Payment Failed",
            description: error.message || "Your payment could not be processed",
            variant: "destructive",
          });
          setLoading(false);
          return;
        }

        // Verify payment and get receipt
        const verification = await api.verifyPayment(id);
        if (verification.receiptUrl) {
          setReceiptUrl(verification.receiptUrl);
        }

        setSuccess(true);
        setFormData({ amount: "", donorName: "", donorEmail: "", message: "" });
        toast({
          title: "Thank You!",
          description: "Your donation has been processed successfully.",
        });
      } else {
        // Fallback: direct donation (no payment gateway)
        await api.createDonation({
          amount,
          donorName: formData.donorName,
          donorEmail: formData.donorEmail,
          message: formData.message || undefined,
        });
        setSuccess(true);
        setFormData({ amount: "", donorName: "", donorEmail: "", message: "" });
        toast({
          title: "Thank You!",
          description: "Your donation has been received successfully.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to process donation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="card-elevated p-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-3xl font-bold mb-4 font-display">Thank You!</h2>
          <p className="text-muted-foreground mb-8 font-sans">
            Your donation has been received successfully. Your generosity helps us continue our mission
            to empower children and communities.
          </p>
          {receiptUrl && (
            <a
              href={`${import.meta.env.VITE_API_URL?.replace("/api", "")}/api${receiptUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mb-4"
            >
              <Download className="w-4 h-4" />
              Download Receipt
            </a>
          )}
          <div className="flex gap-4 justify-center">
            <Button onClick={() => setSuccess(false)} variant="outline">
              Make Another Donation
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-elevated p-8">
      <h2 className="text-2xl font-semibold mb-6 font-display">Make a Donation</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="amount">Donation Amount ($) *</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
            disabled={loading}
            placeholder="0.00"
            className="mt-2"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            {presetAmounts.map((amount) => (
              <Button
                key={amount}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFormData({ ...formData, amount: amount.toString() })}
                disabled={loading}
              >
                ${amount}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <Label htmlFor="donorName">Your Name *</Label>
          <Input
            id="donorName"
            value={formData.donorName}
            onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
            required
            disabled={loading}
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="donorEmail">Your Email *</Label>
          <Input
            id="donorEmail"
            type="email"
            value={formData.donorEmail}
            onChange={(e) => setFormData({ ...formData, donorEmail: e.target.value })}
            required
            disabled={loading}
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="message">Message (Optional)</Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            disabled={loading}
            rows={4}
            className="mt-2"
          />
        </div>
        {stripeKey && stripe && elements && (
          <div className="border rounded-lg p-4">
            <PaymentElement />
          </div>
        )}
        <Button type="submit" disabled={loading || (stripeKey && !stripe)} className="w-full" size="lg">
          {loading ? (
            "Processing..."
          ) : (
            <>
              <Heart className="w-4 h-4 mr-2" />
              {stripeKey ? "Donate with Stripe" : "Donate Now"}
            </>
          )}
        </Button>
        {!stripeKey && (
          <p className="text-xs text-muted-foreground text-center font-sans">
            * Payment gateway not configured. Donation will be recorded but not processed.
          </p>
        )}
      </form>
    </div>
  );
};

const Donate = () => {
  const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
  const [stripePromise, setStripePromise] = useState<Promise<any> | null>(null);

  useEffect(() => {
    if (stripeKey) {
      setStripePromise(loadStripe(stripeKey));
    }
  }, [stripeKey]);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Animated background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse-soft" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="section-title font-display">Support Our Mission</h1>
            <p className="section-subtitle font-sans">
              Your donations help us provide education, mentorship, and hope to children in rural areas
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Donation Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {stripePromise ? (
                <Elements stripe={stripePromise} options={{ mode: "payment", currency: "usd" }}>
                  <DonateForm />
                </Elements>
              ) : (
                <DonateForm />
              )}
            </motion.div>

            {/* Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-6"
            >
              <div className="card-elevated p-8">
                <h3 className="text-xl font-semibold mb-6 font-display">Every Contribution Makes a Difference</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 font-display">Direct Impact</h4>
                      <p className="text-sm text-muted-foreground font-sans">
                        100% of donations go directly to supporting children's education and community programs
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 font-display">Transform Lives</h4>
                      <p className="text-sm text-muted-foreground font-sans">
                        Your support helps children access education, resources, and opportunities to dream big
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Donate;
