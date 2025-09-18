import { useEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

type Direction = 'forward' | 'back';

const pageVariants: Variants = {
  initial: (direction: Direction) => ({
    opacity: 0,
    x: direction === 'forward' ? 50 : -50,
    filter: 'blur(4px)',
  }),
  in: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
  out: (direction: Direction) => ({
    opacity: 0,
    x: direction === 'forward' ? -30 : 30,
    filter: 'blur(4px)',
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  }),
};

// Add styles for reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PageTransition = ({ children, ...props }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('in');
  const navigationType = useNavigationType();
  const direction: Direction = navigationType === 'POP' ? 'back' : 'forward';

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage('out');
    }
  }, [location, displayLocation]);

  const handleAnimationComplete = () => {
    if (transitionStage === 'out') {
      setDisplayLocation(location);
      setTransitionStage('in');
      
      // Set focus to the main content for better accessibility
      const mainContent = document.querySelector('main');
      if (mainContent) {
        mainContent.setAttribute('tabindex', '-1');
        mainContent.focus();
      }
    }
  };

  // Skip animations if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className="page">{children}</div>;
  }

  return (
    <motion.div
      key={displayLocation.pathname}
      custom={direction}
      initial="initial"
      animate={transitionStage === 'in' ? 'in' : 'out'}
      variants={pageVariants}
      onAnimationComplete={handleAnimationComplete}
      className="page relative overflow-hidden"
      aria-live="polite"
      aria-atomic="true"
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
