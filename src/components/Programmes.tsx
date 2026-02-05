import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Heart, Users } from "lucide-react";
import educationImage from "@/assets/education-image.jpg";
import collaborationImage from "@/assets/collaboration-image.jpg";
import { api } from "@/lib/api";

const defaultProgrammes = [
  {
    icon: BookOpen,
    title: "Education Support",
    description:
      "Providing essential educational resources, school supplies, and mentorship to children in rural schools across Uganda",
    image: educationImage,
  },
  {
    icon: Heart,
    title: "Spiritual Growth",
    description:
      "Nurturing character development and spiritual well-being through values-based programs and community guidance",
    image: null,
  },
  {
    icon: Users,
    title: "Community Collaboration",
    description:
      "Building partnerships with local organizations and leaders to create sustainable, community-driven solutions",
    image: collaborationImage,
  },
];

const Programmes = () => {
  const [programmes, setProgrammes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const projects = await api.getProjects();
      if (projects && projects.length > 0) {
        // Map API projects to component format
        const mappedProjects = projects.map((project: any, index: number) => {
          const defaultProg = defaultProgrammes[index % defaultProgrammes.length];
          return {
            icon: defaultProg.icon,
            title: project.title,
            description: project.description,
            image: project.imageUrl || (index % 3 === 0 ? educationImage : index % 3 === 1 ? null : collaborationImage),
          };
        });
        setProgrammes(mappedProjects);
      } else {
        setProgrammes(defaultProgrammes);
      }
    } catch (error) {
      console.error("Failed to load projects:", error);
      setProgrammes(defaultProgrammes);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="programmes" className="py-20 bg-background relative overflow-hidden">
      {/* Animated decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-1 h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-pulse-soft" />
        <div className="absolute top-1/2 right-0 w-1 h-32 bg-gradient-to-b from-transparent via-accent/20 to-transparent animate-pulse-soft" style={{ animationDelay: "1s" }} />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title font-display">Our Programme Initiatives</h2>
          <p className="section-subtitle font-sans">
            Comprehensive programs designed to create lasting change in rural communities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {programmes.length === 0 && !loading ? (
            <div className="col-span-3 text-center py-8 text-muted-foreground">
              No projects available
            </div>
          ) : (
            programmes.map((programme, index) => {
              const Icon = programme.icon;
              return (
                <motion.div
                  key={`${programme.title}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="card-elevated overflow-hidden group"
                >
                  {programme.image ? (
                    <div className="h-48 -mx-6 -mt-6 mb-6 overflow-hidden relative">
                      <img
                        src={programme.image}
                        alt={programme.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  ) : (
                    <div className="h-48 -mx-6 -mt-6 mb-6 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/5 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
                      <Icon className="w-16 h-16 text-primary/60 animate-float" />
                    </div>
                  )}
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center animate-bounce-soft"
                      style={{ animationDelay: `${index * 0.3}s` }}
                    >
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground font-display">
                      {programme.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground font-sans">{programme.description}</p>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default Programmes;