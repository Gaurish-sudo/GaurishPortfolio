
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Target,
  Palette,
  Trophy,
  Dumbbell,
  Tv
} from "lucide-react";

export default function About() {
  const interests = [
    { name: "Sketching", icon: Palette },
    { name: "Sports", icon: Trophy },
    { name: "Workout", icon: Dumbbell },
    { name: "Anime", icon: Tv }
  ];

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
            <p>Computer Science & Engineering Student at IILM University.</p>
          </div>

          <div className="about-card">
            <Code2 size={25} />
            <h3>Interests</h3>
            <p>Software Development, Data Science and Generative AI.</p>
          </div>

          <div className="about-card">
            <Target size={25} />
            <h3>My Goal</h3>
            <p>
              Keep learning, explore new technologies, and build things
              that solve real problems. I want to grow as a developer,
              work on meaningful projects, and eventually create
              something of my own.
            </p>
          </div>
        </div>

        <div className="beyond-technology">
          <h3>Beyond <span>Technology</span></h3>
          <p>
            Outside coding, I enjoy activities that keep me creative,
            active, and curious.
          </p>

          <div className="interest-tags">
            {interests.map((interest) => {
              const Icon = interest.icon;

              return (
                <div className="interest-tag" key={interest.name}>
                  <Icon size={18} />
                  <span>{interest.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
