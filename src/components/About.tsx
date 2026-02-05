import { motion } from "framer-motion";
import { Eye, Target, User } from "lucide-react";

const aboutCards = [
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To train and support local leaders, ensuring sustainability and long-lasting impact in communities across rural Uganda",
    delay: 0,
  },
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To educate children in rural areas and empower communities through collaboration, spiritual growth, and sustainable development",
    delay: 0.2,
  },
  {
    icon: User,
    title: "Our Leadership",
    description:
      "Led by CEO Nakiwala Marion, our team is passionate about creating opportunities for children to dream big and achieve their potential",
    delay: 0.4,
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-accent/5 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title font-display">About Our Foundation</h2>
          <p className="section-subtitle font-sans">
            Founded by Nakiwala Marion, we're dedicated to transforming lives through education and community empowerment
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="card-elevated text-center group"
            >
              <div 
                className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors animate-float"
                style={{ animationDelay: `${card.delay}s` }}
              >
                <card.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground font-display">
                {card.title}
              </h3>
              <p className="text-muted-foreground font-sans">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;