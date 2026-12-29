
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  BrainCircuit,
  Database,
  Wrench
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Java", "OOPs in C++", "JavaScript"]
  },
  {
    title: "Web & App Development",
    icon: Globe,
    skills: ["Flutter", "HTML"]
  },
  {
    title: "Data Science",
    icon: Database,
    skills: ["Python", "Pandas", "NumPy"]
  },
  {
    title: "AI & Emerging Tech",
    icon: BrainCircuit,
    skills: ["Generative AI", "LLMs", "AI Agents"]
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"]
  }
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">MY TECHNICAL EXPERTISE</p>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            Technologies and tools I'm learning and using
            to build practical projects.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="skill-icon">
                  <Icon size={25} />
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
