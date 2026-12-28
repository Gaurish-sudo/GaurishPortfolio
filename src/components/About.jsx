import { motion } from "framer-motion";
import { GraduationCap, Code2, Target } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-description">
          I'm Gaurish Pathak, an aspiring software developer passionate
          about building meaningful technology and solving real-world
          problems. I enjoy exploring software development, data science,
          and generative AI while continuously improving my technical skills.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <GraduationCap size={25} />
            <h3>Education</h3>
            <p>Computer Science Student</p>
          </div>

          <div className="about-card">
            <Code2 size={25} />
            <h3>Interests</h3>
            <p>Software Development & AI</p>
          </div>

          <div className="about-card">
            <Target size={25} />
            <h3>Goal</h3>
            <p>Building impactful technology</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}