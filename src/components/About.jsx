import { motion } from 'framer-motion';
import {
  FaServer,
  FaDesktop,
  FaDatabase,
  FaCogs,
  FaShieldAlt,
  FaCode,
} from 'react-icons/fa';

const skills = [
  {
    category: 'Backend',
    icon: <FaServer />,
    items: ['C#', '.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'Web API', 'RESTful APIs'],
  },
  {
    category: 'Frontend',
    icon: <FaDesktop />,
    items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    category: 'Databases',
    icon: <FaDatabase />,
    items: ['SQL Server', 'MySQL', 'Redis'],
  },
  {
    category: 'Architecture',
    icon: <FaCode />,
    items: ['MVC', 'Clean Architecture', 'Microservices'],
  },
  {
    category: 'DevOps & Tools',
    icon: <FaCogs />,
    items: ['Git', 'CI/CD', 'Docker', 'Kubernetes', 'IIS'],
  },
  {
    category: 'Security',
    icon: <FaShieldAlt />,
    items: ['JWT', 'OAuth2', 'OpenID Connect'],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title">
            Turning ideas into scalable solutions
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I'm a Full Stack Developer based in Islamabad, Pakistan, with a
              passion for building enterprise-grade web applications. With a
              Bachelor's in Computer Engineering from NUST, I bring strong
              fundamentals combined with hands-on industry experience.
            </p>
            <p>
              I specialize in creating robust backend systems with ASP.NET Core
              and C#, paired with dynamic frontend interfaces using Angular.
              I thrive in Agile environments and am experienced in designing
              clean, maintainable architectures and deploying through CI/CD
              pipelines.
            </p>

            <div className="about-info-grid">
              {[
                { label: 'Location', value: 'Islamabad, Pakistan' },
                { label: 'Experience', value: '4+ Years' },
                { label: 'Education', value: 'BE from NUST' },
                { label: 'Methodology', value: 'Agile / Scrum' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className="about-info-item"
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="label">{item.label}</div>
                  <div className="value">{item.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="skills-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {skills.map((skill, i) => (
              <motion.div
                key={skill.category}
                className="skill-category"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h3>
                  <span className="cat-icon">{skill.icon}</span>
                  {skill.category}
                </h3>
                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
