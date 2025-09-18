import { forwardRef, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';

interface SmoothLinkProps extends LinkProps {
  smoothScroll?: boolean;
  scrollOffset?: number;
  focusOnNavigate?: boolean;
}

const SmoothLink = forwardRef<HTMLAnchorElement, SmoothLinkProps>(({
  to,
  smoothScroll = true,
  scrollOffset = 0,
  focusOnNavigate = true,
  onClick,
  children,
  ...props
}, ref) => {
  const location = useLocation();
  const linkRef = useRef<HTMLAnchorElement>(null);
  
  // Handle smooth scrolling when location changes
  useEffect(() => {
    if (!smoothScroll || !linkRef.current || location.hash === '') return;
    
    const element = document.querySelector(location.hash);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - scrollOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Focus the element for better accessibility
      if (focusOnNavigate) {
        (element as HTMLElement).focus();
      }
    }
  }, [location, smoothScroll, scrollOffset, focusOnNavigate]);
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
    
    // Handle smooth scrolling for same-page anchor links
    if (smoothScroll && typeof to === 'string' && to.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(to);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - scrollOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        
        // Update URL without causing a page reload
        window.history.pushState({}, '', to);
        
        // Focus the element for better accessibility
        if (focusOnNavigate) {
          (element as HTMLElement).focus();
        }
      }
    }
  };
  
  return (
    <Link
      ref={(node) => {
        // Handle both forwarded ref and internal ref
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
        linkRef.current = node;
      }}
      to={to}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
});

SmoothLink.displayName = 'SmoothLink';

export default SmoothLink;
