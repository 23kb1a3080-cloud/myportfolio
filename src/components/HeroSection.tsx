import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";

const roles = [
  "AI & Data Science Student",
  "Aspiring Software Developer",
  "Machine Learning Enthusiast",
  "Problem Solver",
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center section-padding pt-32">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[150px] animate-pulse-glow" />

      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 relative z-10">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-accent font-mono text-sm mb-4"
          >
            👋 Hello, I'm
          </motion.p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4">
            <span className="gradient-text">Pulikonda</span>
            <br />
            <span className="text-foreground">Srinivas</span>
          </h1>
          <div className="h-8 mb-6">
            <span className="text-lg md:text-xl text-muted-foreground font-mono">
              {displayed}
              <span className="animate-pulse text-accent">|</span>
            </span>
          </div>
          <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
            Passionate about building intelligent and impactful solutions.
            Exploring the frontiers of AI, Machine Learning, and Data Science
            to solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-neon-purple text-primary-foreground font-semibold hover:opacity-90 transition-all glow-purple"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-accent/40 text-accent font-semibold hover:bg-accent/10 transition-all"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-4 mt-8 justify-center lg:justify-start">
            {[
              { icon: Github, href: "https://github.com/srinivaspulikonda" },
              { icon: Linkedin, href: "https://linkedin.com/in/pulikondasrinivas" },
              { icon: Mail, href: "mailto:srinivaspulikonda7997@gmail.com" },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass hover:glow-cyan transition-all duration-300 text-muted-foreground hover:text-accent"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-neon-cyan to-neon-purple rounded-full blur-2xl opacity-40 animate-pulse-glow" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden gradient-border p-1">
              <img
                src={profileImg}
                alt="Pulikonda Srinivas"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="text-muted-foreground hover:text-accent transition-colors">
          <ArrowDown size={24} />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
