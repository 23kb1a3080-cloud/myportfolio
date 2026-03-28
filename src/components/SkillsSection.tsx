import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    color: "from-primary to-neon-purple",
    skills: [
      { name: "Python", level: 85 },
      { name: "Java", level: 50 },
      { name: "SQL", level: 75 },
      { name: "HTML/CSS", level: 70 },
    ],
  },
  {
    title: "AI & Data Science",
    color: "from-neon-cyan to-neon-blue",
    skills: [
      { name: "Machine Learning", level: 75 },
      { name: "Data Analysis", level: 70 },
      { name: "NLP", level: 55 },
      { name: "Computer Vision", level: 60 },
    ],
  },
  {
    title: "Tools & Technologies",
    color: "from-neon-purple to-primary",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "Docker", level: 55 },
      { name: "VS Code", level: 90 },
      { name: "MySQL", level: 70 },
    ],
  },
];

const ProgressBar = ({ level, color, inView }: { level: number; color: string; inView: boolean }) => (
  <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      animate={inView ? { width: `${level}%` } : { width: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`h-full rounded-full bg-gradient-to-r ${color}`}
    />
  </div>
);

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-neon-purple/10 rounded-full blur-[150px]" />
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-mono text-sm mb-2">What I know</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
              className="glass rounded-2xl p-6 hover:glow-purple transition-all duration-300 group"
            >
              <h3 className={`text-lg font-bold mb-6 bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}>
                {cat.title}
              </h3>
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-foreground">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    <ProgressBar level={skill.level} color={cat.color} inView={inView} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
