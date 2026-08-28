import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { TypeAnimation } from 'react-type-animation';
import './Hero.css';

const DeveloperModel = () => {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <Sphere args={[1.2, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#8B5CF6"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            envMapIntensity={1}
          />
        </Sphere>
      </Float>
      
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 16, 100]} />
        <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={0.5} transparent opacity={0.8} />
      </mesh>
      
      <mesh rotation={[0, Math.PI / 3, Math.PI / 4]}>
        <torusGeometry args={[2.0, 0.015, 16, 100]} />
        <meshStandardMaterial color="#EC4899" emissive="#EC4899" emissiveIntensity={0.3} transparent opacity={0.6} />
      </mesh>
      
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 2.2;
        return (
          <Float key={i} speed={2 + i * 0.5} rotationIntensity={0} floatIntensity={0.3}>
            <mesh position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.3, Math.sin(angle) * radius]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#60A5FA" : "#A78BFA"} 
                emissive={i % 2 === 0 ? "#60A5FA" : "#A78BFA"}
                emissiveIntensity={0.8}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
};

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-3d-background">
        <Canvas camera={{ position: [0, 0, 6] }} style={{ background: 'transparent' }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={0.5} />
          <Environment preset="city" />
          {isLoaded && <DeveloperModel />}
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
        </Canvas>
      </div>

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="hero-badge"
          >
            <span>🚀 Développeur Fullstack</span>
          </motion.div>

          <h1 className="hero-title">
            <span className="hero-title-white">MANITRA</span>
            <span className="hero-title-gradient">Hadjimanuel</span>
          </h1>

          <div className="hero-subtitle">
            <TypeAnimation
              sequence={[
                'Développeur Web & Mobile Junior',
                2000,
                'React • Flutter • Spring Boot',
                2000,
                'DevOps en apprentissage',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <div className="hero-info">
            <span>📍 Fianarantsoa / Antananarivo</span>
            <span>🎓 L3 Informatique (DA2I) • EMIT</span>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hero-buttons"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="btn-primary"
            >
              📄 Télécharger CV
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="btn-secondary"
            >
              ✉️ Me contacter
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-box">
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="scroll-dot"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;