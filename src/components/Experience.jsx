import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Ibex Global',
    date: 'July 2023 - Present',
    points: [
      'Developed scalable full stack applications using ASP.NET Core, REST APIs, SQL Server, and Angular.',
      'Implemented MVC-based architecture and clean coding practices.',
      'Integrated frontend Angular components with backend APIs.',
      'Implemented JWT-based authentication and role-based authorization.',
      'Optimized performance using Redis caching, reducing database load by 40%.',
      'Worked in Agile teams and contributed to CI/CD deployments.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'K2 Technology',
    date: 'April 2022 - July 2023',
    points: [
      'Developed ASP.NET Core MVC and Web API applications for government and enterprise systems.',
      'Designed and optimized SQL Server queries and stored procedures.',
      'Integrated REST APIs with frontend interfaces.',
      'Participated in Agile ceremonies and code reviews.',
    ],
  },
];

const certifications = [
  '.NET Boot Camp — Synergy IT, Islamabad',
  'Complete Guide to .NET Core and React — Udemy',
];

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I've worked</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-role">{exp.role}</div>
                    <div className="timeline-company">{exp.company}</div>
                  </div>
                  <span className="timeline-date">{exp.date}</span>
                </div>
                <ul className="timeline-points">
                  {exp.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={{ marginTop: '3rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '1rem',
          }}>
            Certifications
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {certifications.map((cert, i) => (
              <div
                key={i}
                style={{
                  padding: '0.75rem 1rem',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {cert}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
