
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  ExternalLink
} from "lucide-react";

const certifications = [
  {
    name: "Gemini Certified Educator",
    issuer: "Google for Education",
    icon: Award,
    link: "https://lnkd.in/p/gCe_mNSb"
  },
  {
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
    icon: BookOpen,
    link: "https://lnkd.in/p/g73WDqUZ"
  },
  {
    name: "The Science of Happiness and Wellbeing",
    issuer: "NPTEL",
    icon: Award,
    link: "https://lnkd.in/p/gDh5mnMD"
  },
  {
    name: "Moral Thinking: An Introduction to Values and Ethics",
    issuer: "NPTEL",
    icon: BookOpen,
    link: "https://lnkd.in/p/gDh5mnMD"
  }
];

export default function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">MY ACADEMIC JOURNEY</p>
          <h2>
            Education & <span>Certifications</span>
          </h2>
        </motion.div>

        <div className="education-grid">
          <motion.div
            className="education-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="education-icon">
              <GraduationCap size={28} />
            </div>

            <p className="education-label">UNIVERSITY EDUCATION</p>

            <h3>IILM University</h3>

            <p className="education-degree">
              Computer Science & Engineering
            </p>

            <p className="education-description">
              Exploring software development, data science,
              programming, and emerging technologies while
              building practical projects.
            </p>
          </motion.div>

          <div className="certifications-list">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;

              return (
                <motion.a
                  className="certification-card"
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={cert.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  aria-label={`View ${cert.name} certificate`}
                >
                  <div className="certification-icon">
                    <Icon size={21} />
                  </div>

                  <div className="certification-info">
                    <h4>{cert.name}</h4>
                    <p>{cert.issuer}</p>
                  </div>

                  <ExternalLink
                    className="certification-link-icon"
                    size={17}
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
