import { motion } from "framer-motion";
import { Heart, Sparkles, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Donate = () => {
  return (
    <section id="donate" className="py-20 bg-background relative overflow-hidden">
      {/* Animated background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse-soft" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
        
        {/* Floating hearts */}
        <div className="absolute top-20 left-[10%] animate-float opacity-20">
          <Heart className="w-8 h-8 text-accent" />
        </div>
        <div className="absolute top-40 right-[15%] animate-float opacity-20" style={{ animationDelay: "1s" }}>
          <Heart className="w-6 h-6 text-primary" />
        </div>
        <div className="absolute bottom-32 left-[20%] animate-float opacity-20" style={{ animationDelay: "2s" }}>
          <Sparkles className="w-8 h-8 text-accent" />
        </div>
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title font-display">Support Our Mission</h2>
          <p className="section-subtitle font-sans">
            Your donations help us provide education, mentorship, and hope to children in rural areas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="card-elevated text-center p-8 md:p-12 border border-primary/10 relative overflow-hidden">
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-foreground font-display">
                Every Contribution Makes a Difference
              </h3>
              <p className="text-muted-foreground mb-8 font-sans">
                Help us empower the next generation through education and community support
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4 text-left group">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 animate-float group-hover:bg-primary/20 transition-colors">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 font-display">Direct Impact</h4>
                    <p className="text-sm text-muted-foreground font-sans">
                      100% of donations go directly to supporting children's education and community programs
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 text-left group">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 animate-float group-hover:bg-accent/20 transition-colors" style={{ animationDelay: "0.5s" }}>
                    <Sparkles className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 font-display">Transform Lives</h4>
                    <p className="text-sm text-muted-foreground font-sans">
                      Your support helps children access education, resources, and opportunities to dream big
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/donate"
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Donate Now
                </Link>
                <a
                  href="https://wa.me/256791359997"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-flex items-center justify-center gap-2 animate-glow"
                >
                  <MessageCircle className="w-5 h-5 animate-bounce-soft" />
                  Donate via WhatsApp
                </a>
                <a
                  href="tel:+256791359997"
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call: +256 791 359 997
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Donate;