import { FaLinkedinIn, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-links">
          <a
            href="https://linkedin.com/in/waseem-zia-229914223"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <a href="mailto:waseemzia80@gmail.com" title="Email">
            <FaEnvelope />
          </a>
          <a href="tel:+923030898303" title="Phone">
            <FaPhone />
          </a>
        </div>
        <p className="footer-text">
          Built with <span className="heart">&hearts;</span> by Muhammad Waseem
          Zia
        </p>
      </div>
    </footer>
  );
}
