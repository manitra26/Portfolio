import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Hook personnalisé pour gérer les animations au scroll
 * @param {Object} options - Options de configuration
 * @param {number} options.threshold - Seuil de visibilité (0-1)
 * @param {string} options.rootMargin - Marge autour du viewport
 * @param {boolean} options.triggerOnce - Si l'animation ne doit se déclencher qu'une fois
 * @param {number} options.delay - Délai avant le déclenchement (ms)
 * @returns {Object} - Référence et état de visibilité
 */
const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.2,
    rootMargin = '0px',
    triggerOnce = true,
    delay = 0,
  } = options;

  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Utilisation de useInView de framer-motion
  const isInView = useInView(ref, {
    once: triggerOnce,
    amount: threshold,
    margin: rootMargin,
  });

  useEffect(() => {
    let timeoutId;

    if (isInView && !hasAnimated) {
      if (delay > 0) {
        timeoutId = setTimeout(() => {
          setIsVisible(true);
          setHasAnimated(true);
        }, delay);
      } else {
        setIsVisible(true);
        setHasAnimated(true);
      }
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isInView, hasAnimated, delay]);

  return {
    ref,
    isVisible,
    hasAnimated,
    isInView,
  };
};

/**
 * Hook alternatif avec Intersection Observer natif
 * Plus de contrôle mais plus verbeux
 */
export const useScrollAnimationNative = (options = {}) => {
  const {
    threshold = 0.2,
    rootMargin = '0px',
    triggerOnce = true,
    delay = 0,
    root = null,
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let timeoutId;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        
        if (entry.isIntersecting && (!triggerOnce || !hasAnimated)) {
          if (delay > 0) {
            timeoutId = setTimeout(() => {
              setIsVisible(true);
              setHasAnimated(true);
            }, delay);
          } else {
            setIsVisible(true);
            setHasAnimated(true);
          }
        } else if (!entry.isIntersecting && !triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
        root,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [threshold, rootMargin, triggerOnce, delay, root, hasAnimated]);

  return {
    ref,
    isVisible,
    hasAnimated,
  };
};

/**
 * Hook pour les animations de type "Stagger" (effet cascade)
 * @param {number} itemsCount - Nombre d'éléments à animer
 * @param {number} staggerDelay - Délai entre chaque élément (ms)
 * @param {Object} options - Options supplémentaires
 * @returns {Object} - États et fonctions
 */
export const useStaggerAnimation = (itemsCount = 1, staggerDelay = 100, options = {}) => {
  const {
    threshold = 0.2,
    rootMargin = '0px',
    triggerOnce = true,
  } = options;

  const ref = useRef(null);
  const [visibleItems, setVisibleItems] = useState([]);
  const isInView = useInView(ref, {
    once: triggerOnce,
    amount: threshold,
    margin: rootMargin,
  });

  useEffect(() => {
    if (isInView) {
      const itemStates = [];
      for (let i = 0; i < itemsCount; i++) {
        itemStates.push(
          new Promise((resolve) => {
            setTimeout(() => {
              resolve(i);
            }, i * staggerDelay);
          })
        );
      }

      Promise.all(itemStates).then((indices) => {
        setVisibleItems(indices);
      });
    }
  }, [isInView, itemsCount, staggerDelay]);

  return {
    ref,
    isInView,
    visibleItems,
    isItemVisible: (index) => visibleItems.includes(index),
  };
};

/**
 * Hook pour les animations de parallax au scroll
 * @param {number} speed - Vitesse du parallax (1 = normal, >1 = plus rapide)
 * @param {string} axis - Axe du mouvement ('x' ou 'y')
 * @returns {Object} - Référence et offset
 */
export const useParallax = (speed = 0.5, axis = 'y') => {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const centerPosition = rect.top + rect.height / 2;
      const distanceFromCenter = centerPosition - windowHeight / 2;
      
      const parallaxOffset = distanceFromCenter * speed;
      setOffset(parallaxOffset);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialisation

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speed]);

  const transform = axis === 'y' 
    ? `translateY(${offset}px)` 
    : `translateX(${offset}px)`;

  return {
    ref,
    offset,
    transform,
    style: {
      transform,
      willChange: 'transform',
    },
  };
};

/**
 * Hook pour détecter si un élément est dans le viewport avec pourcentage de visibilité
 * @param {Object} options 
 * @returns {Object} - Référence et pourcentage de visibilité
 */
export const useVisibilityPercentage = (options = {}) => {
  const {
    threshold = Array.from({ length: 101 }, (_, i) => i / 100),
    rootMargin = '0px',
  } = options;

  const ref = useRef(null);
  const [visibility, setVisibility] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        const ratio = entry.intersectionRatio;
        setVisibility(Math.round(ratio * 100));
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  return {
    ref,
    visibility,
    isFullyVisible: visibility === 100,
    isPartiallyVisible: visibility > 0,
    isNotVisible: visibility === 0,
  };
};

/**
 * Hook pour les animations au scroll avec gestion de performance
 * @param {Object} options 
 * @returns {Object} - Référence et fonction de contrôle
 */
export const useOptimizedScrollAnimation = (options = {}) => {
  const {
    threshold = 0.2,
    triggerOnce = true,
    delay = 0,
    enableWhileInView = true,
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Animation au scroll avec useInView
  const isInView = useInView(ref, {
    once: triggerOnce,
    amount: threshold,
  });

  // Gestion du chargement
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Gestion de la visibilité avec performance
  useEffect(() => {
    if (isInView && enableWhileInView && !isAnimated) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        setIsAnimated(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [isInView, delay, isAnimated, enableWhileInView]);

  // Retourne les états avec des noms explicites
  return {
    ref,
    isVisible,
    isAnimated,
    isLoaded,
    isInView,
    shouldAnimate: isInView && !isAnimated,
    // Méthodes de contrôle
    reset: () => {
      setIsVisible(false);
      setIsAnimated(false);
    },
  };
};

export default useScrollAnimation;