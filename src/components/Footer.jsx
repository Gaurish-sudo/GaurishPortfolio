import { ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <a href="#home" className="footer-logo">
          GP<span>.</span>
        </a>

        <p>
          Designed & Built by <strong>Gaurish Pathak</strong>
        </p>

        <a href="#home" className="back-to-top">
          Back to Top
          <ArrowUp size={17} />
        </a>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Gaurish Pathak. All rights reserved.</p>
        <p>
          Built with <Code2 size={14} /> React & JavaScript
        </p>
      </div>
    </footer>
  );
}