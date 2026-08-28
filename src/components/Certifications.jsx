import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaAward, FaCode, FaCloud, FaShieldAlt } from 'react-icons/fa';
import './Certifications.css';

const Certifications = () => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      icon: FaCode,
      title: 'JavaScript Advanced',
      issuer: 'OpenClassrooms',
      year: '2024',
      description: 'Maîtrise avancée de JavaScript ES6+, async/await, et programmation fonctionnelle.'
    },
    {
      icon: FaCloud,
      title: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: '2023',
      description: 'Fondamentaux du cloud computing et services AWS essentiels.'
    },
    {
      icon: FaShieldAlt,
      title: 'DevSecOps Essentials',
      issuer: 'GitLab',
      year: '2023',
      description: 'Sécurité dans le cycle de développement DevOps et bonnes pratiques.'
    },
    {
      icon: FaAward,
      title: 'React Developer Certificate',
      issuer: 'Meta',
      year: '2024',
      description: 'Développement d\'applications React avec hooks, context et performance.'
    }
  ];

  return (
    <section className="certifications-section" id="certifications" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2>Certifications</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="certification-card"
            >
              <div className="cert-icon">
                <cert.icon />
              </div>
              <div className="cert-content">
                <h3>{cert.title}</h3>
                <div className="cert-meta">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-year">{cert.year}</span>
                </div>
                <p>{cert.description}</p>
              </div>
              <div className="cert-badge"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;