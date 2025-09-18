import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface ScrollToTopProps {
  children: React.ReactNode;
  smooth?: boolean;
  behavior?: ScrollBehavior;
  scrollOffset?: number;
}

const ScrollToTop = ({
  children,
  smooth = true,
  behavior = 'smooth',
  scrollOffset = 0,
}: ScrollToTopProps) => {
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    // Only scroll to top if the pathname has changed
    if (prevPathname.current !== pathname) {
      // Small delay to ensure the DOM has updated
      const timer = setTimeout(() => {
        window.scrollTo({
          top: scrollOffset,
          behavior: smooth ? behavior : 'auto',
        });
      }, 100);

      prevPathname.current = pathname;
      return () => clearTimeout(timer);
    }
  }, [pathname, smooth, behavior, scrollOffset]);

  return <>{children}</>;
};

export default ScrollToTop;
