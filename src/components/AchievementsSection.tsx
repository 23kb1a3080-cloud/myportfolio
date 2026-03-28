import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Trophy, BookOpen } from "lucide-react";
import hackathonImg from "@/assets/hackathon.jpeg";
import techforgeImg from "@/assets/techforge.jpeg";

const achievements = [
  {
    title: "TechnoGyan-2K26 Hackathon",
    description: "Participated in the 24-Hour National Level Hackathon organized by the Department of Computer Science",
    icon: Trophy,
    image: hackathonImg,
  },
  {
    title: "TechForge Robotics 2K26",
    description: "Recognized at the TechForge Robotics event for technical excellence and innovation",
    icon: Award,
    image: techforgeImg,
  },
];

const certifications = [
  "Python (Basic) – HackerRank",
  "Privacy & Security in Online Social Media – NPTEL (IIT Hyderabad / IIT Madras)",
  "AICTE Edunet Internship – Artificial Intelligence (4 weeks)",
  "Tata Group Certification – Sep 2025",
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="section-padding relative">
      <div className="absolute top-20 right-0 w-80 h-80 bg-neon-cyan/10 rounded-full blur-[150px]" />
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-mono text-sm mb-2">Recognition</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Achievements & <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        {/* Achievement cards with images */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl overflow-hidden group hover:glow-cyan transition-all duration-500"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex items-start gap-4">
                <div className="p-2 rounded-xl bg-accent/10 flex-shrink-0">
                  <a.icon size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{a.title}</h3>
                  <p className="text-muted-foreground text-sm">{a.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={24} className="text-accent" />
            <h3 className="text-xl font-bold text-foreground">Certifications</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <Award size={16} className="text-neon-purple flex-shrink-0" />
                <span className="text-sm text-foreground">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsSection;
