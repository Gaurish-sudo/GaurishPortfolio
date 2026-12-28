
import { motion } from "framer-motion";
import {
  Mail,
  Code2,
  ExternalLink,
  ArrowUpRight
} from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">LET'S CONNECT</p>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p className="contact-description">
          I'm always interested in exploring new ideas,
          collaborating on projects, and connecting with
          people who love technology.
        </p>

        <a
          href="mailto:pathakgaurish6@gmail.com"
          className="contact-button"
        >
          <Mail size={19} />
          Get In Touch
          <ArrowUpRight size={18} />
        </a>
        <p className="contact-email">
  pathakgaurish6@gmail.com
</p>

        <div className="contact-socials">
          <a href="https://github.com/Gaurish-sudo" target="_blank" rel="noreferrer">
            <Code2 size={21} />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/gaurishpathak/" target="_blank" rel="noreferrer">
            <ExternalLink size={21} />
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}
