import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      type: 'education',
      title: 'Licence en Informatique (DA2I)',
      organization: 'EMIT Fianarantsoa',
      period: '2022 - Présent',
      location: 'Fianarantsoa, Madagascar',
      description: [
        'Programmation avancée en Java, JavaScript, et Dart',
        'Développement d\'applications web et mobiles',
        'Bases de données et architecture logicielle',
        'Projets en équipe et méthodologies agiles'
      ]
    },
    {
      type: 'experience',
      title: 'Développeur Web Junior',
      organization: 'Projet Personnel',
      period: '2024 - Présent',
      location: 'Remote',
      description: [
        'Création d\'applications fullstack avec React et Node.js',
        'Développement mobile avec Flutter',
        'Déploiement sur cloud (AWS, Render)',
        'Gestion de versions avec Git'
      ]
    },
    {
      type: 'experience',
      title: 'Stagiaire DevOps',
      organization: 'Projet Étudiant',
      period: '2024',
      location: 'Fianarantsoa',
      description: [
        'Configuration CI/CD avec GitHub Actions',
        'Conteneurisation avec Docker',
        'Déploiement d\'applications sur serveurs',
        'Automatisation des processus de déploiement'
      ]
    }
  ];

  return (
    <section className="experience-section" id="experience" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2>Parcours</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className={`timeline-item ${exp.type}`}
            >
              <div className="timeline-icon">
                {exp.type === 'education' ? <FaGraduationCap /> : <FaBriefcase />}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.title}</h3>
                  <span className="timeline-badge">{exp.type === 'education' ? '🎓 Formation' : '💼 Expérience'}</span>
                </div>
                <div className="timeline-meta">
                  <span className="organization">{exp.organization}</span>
                  <div className="timeline-details">
                    <span><FaCalendarAlt /> {exp.period}</span>
                    <span><FaMapMarkerAlt /> {exp.location}</span>
                  </div>
                </div>
                <ul className="timeline-description">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;