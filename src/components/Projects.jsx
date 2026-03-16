import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaShoppingCart } from 'react-icons/fa';

const projects = [
  {
    title: 'Restore E-Commerce Store',
    icon: <FaShoppingCart />,
    description:
      'A full stack e-commerce web application built with ASP.NET Core Web API and Angular, featuring product management, cart functionality, and secure payments.',
    features: [
      'Product catalog with search and filtering',
      'Shopping cart and order management',
      'RESTful API design with clean architecture',
      'JWT authentication and secure API access',
      'Deployed and hosted on Microsoft Azure',
    ],
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'JWT', 'Azure'],
    link: 'https://restore-course.azurewebsites.net/',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title">Things I've built</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="project-top">
                <div className="project-icon">{project.icon}</div>
                <div className="project-links">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Visit Site"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <ul className="project-features">
                {project.features.map((feature, j) => (
                  <li key={j}>{feature}</li>
                ))}
              </ul>

              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
