import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaUser, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './About.css';

const About = () => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const infoItems = [
    { icon: FaMapMarkerAlt, label: 'Localisation', value: 'Fianarantsoa / Morondava' },
    { icon: FaPhone, label: 'Téléphone', value: '+261 38 19 230 81' },
    { icon: FaEnvelope, label: 'Email', value: 'manitrahjmanuel@gmail.com' },
  ];

  return (
    <section className="about-section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2>À Propos de moi</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="about-text"
          >
            <p>
              Étudiant en troisième année de Licence Informatique (DA2I) à l'EMIT Fianarantsoa,
              je suis passionné par le développement d'applications web et mobiles innovantes.
            </p>
            <p>
              Je maîtrise JavaScript, Java, et Dart, ainsi que des frameworks modernes comme
              Flutter, React et Spring Boot.
            </p>
            <p>
              Actuellement à la recherche d'un stage de 3 mois pour mettre en pratique mes
              compétences et contribuer à des projets ambitieux.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="about-info"
          >
            {infoItems.map((item, index) => (
              <div key={index} className="info-card">
                <div className="info-icon">
                  <item.icon />
                </div>
                <div>
                  <span className="info-label">{item.label}</span>
                  <span className="info-value">{item.value}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;