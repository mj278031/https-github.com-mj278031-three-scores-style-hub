import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Globe, MessageCircle, Instagram, Youtube, Heart, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    setSubscribing(true);
    try {
      await api.subscribeNewsletter(email, name || undefined);
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
      setName("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
        <div className="absolute top-10 right-20 opacity-10 animate-float">
          <Heart className="w-12 h-12" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-10 animate-float" style={{ animationDelay: "1.5s" }}>
          <Heart className="w-8 h-8" />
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Get in Touch</h2>
          <p className="text-primary-foreground/80 font-sans">
            We'd love to hear from you. Reach out to learn more about our work or get involved
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center group"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors animate-float">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2 font-display">Phone & WhatsApp</h3>
            <a
              href="tel:+256791359997"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-sans"
            >
              +256 791 359 997
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center group"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors animate-float" style={{ animationDelay: "0.5s" }}>
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2 font-display">Website</h3>
            <span className="text-primary-foreground/80 font-sans">www.tinystepbigdream.com</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center group"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors animate-float" style={{ animationDelay: "1s" }}>
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2 font-display">Connect With Us</h3>
            <p className="text-primary-foreground/80 text-sm font-sans">
              Follow our journey and stay updated
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center gap-4 mb-12"
        >
          {[
            { href: "https://wa.me/256791359997", icon: MessageCircle, label: "WhatsApp", delay: 0 },
            { href: "#", icon: Instagram, label: "Instagram", delay: 0.1 },
            { href: "#", icon: null, label: "TikTok", delay: 0.2, isTikTok: true },
            { href: "#", icon: Youtube, label: "YouTube", delay: 0.3 },
          ].map((social, index) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="w-12 h-12 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-all hover:scale-110 animate-bounce-soft"
              style={{ animationDelay: `${index * 0.2}s` }}
              aria-label={social.label}
            >
              {social.isTikTok ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              ) : (
                social.icon && <social.icon className="w-5 h-5" />
              )}
            </a>
          ))}
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="text-center mb-4">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary-foreground/10 flex items-center justify-center animate-float">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2 font-display">Stay Updated</h3>
            <p className="text-primary-foreground/80 text-sm font-sans">
              Subscribe to our newsletter for updates on our projects and impact
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
            <Input
              type="text"
              placeholder="Your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={subscribing}
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={subscribing}
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button type="submit" disabled={subscribing} size="default">
              {subscribing ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
        </motion.div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm font-sans flex items-center justify-center gap-2">
            © {new Date().getFullYear()} Tiny Step Big Dream Foundation. Made with 
            <Heart className="w-4 h-4 text-accent animate-pulse-soft" /> 
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;