import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Code, Brain, Target } from "lucide-react";

const stats = [
  { label: "CGPA", value: 75.6, suffix: "%" },
  { label: "Projects", value: 5, suffix: "+" },
  { label: "Certifications", value: 4, suffix: "+" },
  { label: "Internships", value: 2, suffix: "" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 40;
    const inc = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-3xl md:text-4xl font-bold gradient-text">
      {Number.isInteger(target) ? Math.round(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-mono text-sm mb-2">Get to know me</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm <span className="text-foreground font-semibold">Pulikonda Srinivas</span>, a passionate
              B.Tech student specializing in <span className="text-accent">Artificial Intelligence & Data Science</span> at
              NBKR Institute of Technology, Nellore. I love exploring the intersection of technology and
              real-world problem solving.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My journey in tech has been fueled by curiosity and a drive to build intelligent solutions.
              From machine learning models to data analysis, I enjoy every step of turning data into
              actionable insights. I'm actively seeking opportunities to grow as an AI Engineer.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Brain, text: "AI & ML Enthusiast" },
                { icon: Code, text: "Python Developer" },
                { icon: GraduationCap, text: "B.Tech AI & DS" },
                { icon: Target, text: "Problem Solver" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 p-3 rounded-xl glass hover:glow-purple transition-all duration-300">
                  <Icon size={18} className="text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-6 text-center hover:glow-purple transition-all duration-300"
              >
                <Counter target={stat.value} suffix={stat.suffix} />
                <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
