import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Safety Helmet Detection",
    description: "AI-powered real-time safety helmet detection system using computer vision and deep learning to ensure workplace safety compliance.",
    tech: ["Python", "OpenCV", "YOLO", "TensorFlow"],
    github: "#",
    demo: "#",
    gradient: "from-primary/20 to-neon-purple/20",
    accent: "text-neon-purple",
  },
  {
    title: "Data Analysis Dashboard",
    description: "Interactive data visualization dashboard for analyzing complex datasets with dynamic charts, filters, and export capabilities.",
    tech: ["Python", "Pandas", "Matplotlib", "Streamlit"],
    github: "#",
    demo: "#",
    gradient: "from-neon-cyan/20 to-neon-blue/20",
    accent: "text-neon-cyan",
  },
  {
    title: "ML Prediction Model",
    description: "Machine learning model for predictive analytics with data preprocessing, feature engineering, and model evaluation pipeline.",
    tech: ["Python", "Scikit-learn", "NumPy", "Jupyter"],
    github: "#",
    demo: "#",
    gradient: "from-neon-blue/20 to-primary/20",
    accent: "text-neon-blue",
  },
  {
    title: "AI Chatbot Assistant",
    description: "Intelligent chatbot built using NLP techniques for automated customer support with intent recognition and response generation.",
    tech: ["Python", "NLP", "Flask", "HTML/CSS"],
    github: "#",
    demo: "#",
    gradient: "from-neon-purple/20 to-neon-cyan/20",
    accent: "text-accent",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-mono text-sm mb-2">My work</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass rounded-2xl overflow-hidden group hover:glow-purple transition-all duration-500"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <span className="text-5xl font-bold text-foreground/10 group-hover:text-foreground/20 transition-colors">
                  {project.title.split(" ").map(w => w[0]).join("")}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.github} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors">
                    <Github size={16} /> Code
                  </a>
                  <a href={project.demo} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors">
                    <ExternalLink size={16} /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
