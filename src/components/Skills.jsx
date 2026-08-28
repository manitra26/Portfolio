import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  SiJavascript, 
  SiOpenjdk,  // Remplacé SiJava par SiOpenjdk
  SiDart, 
  SiFlutter, 
  SiReact, 
  SiSpringboot, 
  SiNodedotjs, 
  SiTypescript,
  SiMongodb, 
  SiPostgresql, 
  SiDocker, 
  SiGit
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'Langages',
      skills: [
        { name: 'JavaScript', icon: SiJavascript, level: 85, color: '#F7DF1E' },
        { name: 'Java', icon: SiOpenjdk, level: 80, color: '#007396' },  // Changé ici
        { name: 'Dart', icon: SiDart, level: 75, color: '#0175C2' },
        { name: 'TypeScript', icon: SiTypescript, level: 70, color: '#3178C6' },
      ]
    },
    {
      title: 'Frameworks',
      skills: [
        { name: 'Flutter', icon: SiFlutter, level: 80, color: '#02569B' },
        { name: 'React', icon: SiReact, level: 85, color: '#61DAFB' },
        { name: 'Spring Boot', icon: SiSpringboot, level: 75, color: '#6DB33F' },
        { name: 'Node.js', icon: SiNodedotjs, level: 78, color: '#339933' },
      ]
    },
    {
      title: 'Outils & Base de données',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 72, color: '#47A248' },
        { name: 'PostgreSQL', icon: SiPostgresql, level: 70, color: '#4169E1' },
        { name: 'Docker', icon: SiDocker, level: 65, color: '#2496ED' },
        { name: 'Git', icon: SiGit, level: 85, color: '#F05032' },
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2>Mes Compétences</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: categoryIndex * 0.2 }}
              className="skill-category"
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-name">
                        <skill.icon style={{ color: skill.color }} />
                        <span>{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                        className="skill-bar-fill"
                        style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;