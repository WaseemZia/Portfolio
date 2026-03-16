import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaLinkedinIn,
  FaReact,
  FaDatabase,
  FaDocker,
  FaAngular,
} from 'react-icons/fa';
import {
  SiDotnet,
  SiTypescript,
} from 'react-icons/si';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow glow-1" />
      <div className="hero-bg-glow glow-2" />
      <div className="hero-grid-overlay" />

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-badge" variants={itemVariants}>
          <span className="hero-badge-dot" />
          Available for opportunities
        </motion.div>

        <motion.h1 className="hero-title" variants={itemVariants}>
          Hi, I'm{' '}
          <span className="gradient-text">Muhammad Waseem Zia</span>
        </motion.h1>

        <motion.p className="hero-description" variants={itemVariants}>
          Full Stack Developer with 4+ years of experience building scalable,
          secure, and high-performance web applications using ASP.NET Core, C#,
          SQL Server, and Angular.
        </motion.p>

        <motion.div className="hero-buttons" variants={itemVariants}>
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a href="mailto:waseemzia80@gmail.com" className="btn-secondary">
            <FaEnvelope /> Get in Touch
          </a>
        </motion.div>

        <motion.div className="hero-tech-stack" variants={itemVariants}>
          <span>Tech Stack</span>
          <div className="tech-icons">
            <div className="tech-icon" title=".NET Core">
              <SiDotnet />
            </div>
            <div className="tech-icon" title="Angular">
              <FaAngular />
            </div>
            <div className="tech-icon" title="React">
              <FaReact />
            </div>
            <div className="tech-icon" title="TypeScript">
              <SiTypescript />
            </div>
            <div className="tech-icon" title="SQL Server">
              <FaDatabase />
            </div>
            <div className="tech-icon" title="Docker">
              <FaDocker />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
