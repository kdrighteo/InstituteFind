import { useEffect, useRef, useState } from 'react';
import { useNavigation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NavigationProgress = () => {
  const navigation = useNavigation();
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const progressInterval = useRef<number | null>(null);
  const completeTimeout = useRef<number | null>(null);

  // Reset timers on unmount
  useEffect(() => {
    return () => {
      if (progressInterval.current) {
        window.cancelAnimationFrame(progressInterval.current);
      }
      if (completeTimeout.current) {
        window.clearTimeout(completeTimeout.current);
      }
    };
  }, []);

  useEffect(() => {
    if (navigation.state === 'loading' && !isAnimating) {
      setShow(true);
      setProgress(20); // Start at 20% when navigation starts
      setIsAnimating(true);
      
      // Clear any existing intervals
      if (progressInterval.current) clearInterval(progressInterval.current);
      if (completeTimeout.current) clearTimeout(completeTimeout.current);
      
      // Simulate progress with easing
      let startTime: number | null = null;
      const duration = 5000; // 5 seconds max duration
      const startProgress = 20;
      const targetProgress = 80;
      
      const animateProgress = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        
        // Ease out function (slows down as it progresses)
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease out
        
        const newProgress = Math.min(
          startProgress + (targetProgress - startProgress) * easedProgress,
          targetProgress
        );
        
        setProgress(newProgress);
        
        if (progress < 1) {
          progressInterval.current = window.requestAnimationFrame(animateProgress);
        }
      };
      
      progressInterval.current = window.requestAnimationFrame(animateProgress);
    } 
    
    if (navigation.state === 'idle' && isAnimating) {
      // Complete the progress bar and then hide it
      setProgress(100);
      
      if (progressInterval.current) {
        window.cancelAnimationFrame(progressInterval.current);
      }
      
      completeTimeout.current = setTimeout(() => {
        setShow(false);
        setTimeout(() => {
          setProgress(0);
          setIsAnimating(false);
        }, 300);
      }, 300);
      
      return () => {
        if (completeTimeout.current) clearTimeout(completeTimeout.current);
      };
    }
  }, [navigation.state, isAnimating]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 z-50 overflow-hidden"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
            style={{
              width: `${progress}%`,
              transformOrigin: 'left',
            }}
            initial={{ scaleX: 0 }}
            animate={{ 
              scaleX: 1,
              transition: {
                duration: 0.3,
                ease: 'easeInOut'
              }
            }}
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span className="sr-only">Loading... {Math.round(progress)}%</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NavigationProgress;
