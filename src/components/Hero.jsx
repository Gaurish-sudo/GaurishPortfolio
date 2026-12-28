
import {
  ArrowRight,
  Download,
  Code2,
  ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero section" id="home">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">
          <span className="status-dot"></span>
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Gaurish Pathak.</span>
          <br />
          I build things for the digital world.
        </h1>

        <h2>
          Aspiring Software Developer |
          Data Science | Generative AI
        </h2>

        <p className="hero-description">
          I am passionate about software development,
          intelligent technologies, and solving real-world
          problems through practical projects.
          Always learning, building, and exploring new ideas.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            Explore Projects <ArrowRight size={18} />
          </a>

          <a href="/resume.pdf" className="btn btn-outline" download>
            Download Resume <Download size={18} />
          </a>
        </div>

        <div className="hero-socials">
  <a href="https://github.com/" target="_blank" rel="noreferrer">
    <Code2 />
  </a>

  <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
    <ExternalLink />
  </a>
</div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="hero-monogram">
          GP<span>.</span>
        </div>

        <div className="floating-card card-top">
          <span>01</span> SOFTWARE DEVELOPMENT
        </div>

        <div className="floating-card card-bottom">
          <span>02</span> GENERATIVE AI
        </div>
      </motion.div>

    </section>
  );
}


