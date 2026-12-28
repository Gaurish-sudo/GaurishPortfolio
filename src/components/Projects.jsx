import { motion } from "framer-motion";
import {
  Network,
  Wallet,
  GraduationCap,
  ExternalLink
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "NetScope",
    subtitle: "Network Troubleshooting & Intelligence Platform",
    description:
      "A network monitoring platform that collects and displays network interfaces, configurations, connectivity status, traffic information, and discovered devices.",
    icon: Network,
    technologies: ["React", "Python", "FastAPI", "Networking"],
    status: "Developed",
    github: "https://github.com/Gaurish-sudo/NetScope"
  },
  {
    number: "02",
    title: "MoneyMate",
    subtitle: "AI-Powered Financial Assistant",
    description:
      "An intelligent finance assistant designed to help users interact with financial information through a conversational AI interface.",
    icon: Wallet,
    technologies: ["React", "FastAPI", "Firebase", "Generative AI"],
    status: "Developed",
    github: "https://github.com/Gaurish-sudo/MoneyMate"
  },
  {
    number: "03",
    title: "SmartLearn AI",
    subtitle: "Personalized Learning Assistant",
    description:
      "A learning assistant concept designed to provide personalized explanations, generate quizzes, and help students prepare for examinations.",
    icon: GraduationCap,
    technologies: ["Python", "Generative AI", "LLMs"],
    status: "Concept",
    github: null
  }
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">WHAT I'VE BEEN BUILDING</p>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of projects where I turn ideas
            into practical technology.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="project-top">
                  <div className="project-icon">
                    <Icon size={28} />
                  </div>

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <span className="project-status">
                  {project.status}
                </span>

                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-footer">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View on GitHub
                      <ExternalLink size={17} />
                    </a>
                  ) : (
                    <span>Concept Project</span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}