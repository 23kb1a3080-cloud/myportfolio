import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "AI Intern – Employability Skills & Digital Literacy",
    company: "Edunet Foundation (AICTE & IBM SkillsBuild)",
    period: "Nov 2025 – Dec 2025",
    points: [
      "Completed a 6-week internship focused on AI basics and digital literacy",
      "Developed professional communication and employability skills",
    ],
  },
  {
    title: "AI & Data Analytics Intern (Virtual)",
    company: "Edunet Foundation (AICTE & Shell – Skills4Future)",
    period: "Oct 2025 – Nov 2025",
    points: [
      "Completed a 4-week virtual internship in AI and Data Analytics",
      "Learned AI fundamentals, data analytics concepts, and green skills applications",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-mono text-sm mb-2">Where I've worked</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            My <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-neon-cyan to-neon-purple" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className={`relative mb-12 md:w-[calc(50%-2rem)] ${
                i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
              } ml-14 md:ml-0`}
            >
              {/* Dot */}
              <div className="absolute -left-[2.35rem] md:left-auto md:-right-[2.35rem] top-6 w-4 h-4 rounded-full bg-accent glow-cyan border-2 border-background hidden md:block" />
              <div className="absolute -left-[2.35rem] top-6 w-4 h-4 rounded-full bg-accent glow-cyan border-2 border-background md:hidden" />
              {i % 2 === 0 && (
                <div className="absolute -right-[2.35rem] top-6 w-4 h-4 rounded-full bg-accent glow-cyan border-2 border-background hidden md:block" />
              )}

              <div className="glass rounded-2xl p-6 hover:glow-purple transition-all duration-300">
                <div className="flex items-center gap-2 text-accent mb-1">
                  <Briefcase size={16} />
                  <span className="text-sm font-semibold">{exp.company}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{exp.title}</h3>
                <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
                  <Calendar size={14} />
                  {exp.period}
                </div>
                <ul className="space-y-2">
                  {exp.points.map((p) => (
                    <li key={p} className="text-muted-foreground text-sm flex gap-2">
                      <span className="text-accent mt-1">▹</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
