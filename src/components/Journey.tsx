import { motion } from "framer-motion";

const milestones = [
  {
    date: "November 3, 2024",
    title: "The Vision Begins",
    description:
      "Founder Nakiwala Marion received a vision of extending help to village schools, planting the seed for transformation in rural education",
  },
  {
    date: "January 11, 2025",
    title: "First Charity Event",
    description:
      "The organization began operations with its inaugural charity event at Kimuli Secondary School in Rakai District, touching lives and spreading hope",
  },
  {
    date: "May 24, 2025",
    title: "Official Formation",
    description:
      "Leaders were elected in a founding meeting, and the organization officially became Tiny Step Big Dream Foundation, marking a new chapter in community empowerment",
  },
];

const Journey = () => {
  return (
    <section id="journey" className="py-20 bg-secondary/30 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title font-display">Our Journey</h2>
          <p className="section-subtitle font-sans">
            From vision to reality — the milestones that shaped our foundation
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line with animated gradient */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 overflow-hidden">
            <div className="absolute inset-0 bg-primary/20" />
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-accent to-primary animate-pulse-soft" style={{ opacity: 0.4 }} />
          </div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot with pulse animation */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 bg-primary rounded-full ring-4 ring-background animate-pulse-soft" style={{ animationDelay: `${index * 0.5}s` }} />
                  <div className="absolute inset-0 w-4 h-4 bg-primary rounded-full animate-ping opacity-20" style={{ animationDelay: `${index * 0.5}s` }} />
                </div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="card-elevated">
                    <span className="inline-block px-3 py-1 text-sm font-medium bg-accent/10 text-accent rounded-full mb-3 font-sans animate-pulse-soft">
                      {milestone.date}
                    </span>
                    <h3 className="text-xl font-semibold text-foreground mb-3 font-display">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground font-sans">{milestone.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;