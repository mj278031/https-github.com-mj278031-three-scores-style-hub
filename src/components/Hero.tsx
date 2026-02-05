import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MessageCircle, Phone, Sparkles, Heart, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const FloatingIcon = ({ 
  icon: Icon, 
  className, 
  delay = 0 
}: { 
  icon: React.ElementType; 
  className: string; 
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay + 0.8, duration: 0.5 }}
    className={`absolute ${className}`}
  >
    <div className="animate-float" style={{ animationDelay: `${delay}s` }}>
      <Icon className="w-6 h-6 text-primary-foreground/30" />
    </div>
  </motion.div>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
      </div>

      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-accent/5 rounded-full blur-2xl animate-float-slow" />
      </div>

      {/* Floating decorative icons */}
      <FloatingIcon icon={Sparkles} className="top-1/4 left-[15%] hidden md:block" delay={0} />
      <FloatingIcon icon={Heart} className="top-1/3 right-[20%] hidden md:block" delay={0.3} />
      <FloatingIcon icon={Star} className="bottom-1/3 left-[20%] hidden md:block" delay={0.6} />
      <FloatingIcon icon={Sparkles} className="bottom-1/4 right-[15%] hidden md:block" delay={0.9} />

      {/* Content */}
      <div className="relative z-10 section-container text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-accent/20 text-primary-foreground text-sm font-medium animate-pulse-soft">
              ✨ Empowering Uganda's Future
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 font-display"
          >
            Tiny Step Big Dream
            <span className="block text-accent animate-pulse-soft">Foundation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-sans"
          >
            Empowering Communities, One Step at a Time
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto font-sans"
          >
            Supporting children in rural areas through education, spiritual growth, and collaboration
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/donate"
              className="btn-primary inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/30 hover:border-primary-foreground/50"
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
              className="btn-primary inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/30 hover:border-primary-foreground/50"
            >
              <Phone className="w-5 h-5" />
              Call: +256 791 359 997
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center animate-pulse-soft">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-3 bg-primary-foreground/60 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;