import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p>
              © {currentYear} MANITRA Hadjimanuel - 
              <span className="footer-heart">
                <FaHeart />
              </span>
              Développeur Fullstack
            </p>
            <p className="footer-subtitle">Étudiant L3 Informatique • EMIT Fianarantsoa</p>
          </div>
          <div className="footer-links">
            <a href="#hero">Accueil</a>
            <a href="#about">À propos</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;