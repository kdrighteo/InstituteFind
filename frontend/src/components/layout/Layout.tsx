import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';
import './Layout.css';

const navItems = [
  { 
    name: 'Home', 
    path: '/', 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ) 
  },
  { 
    name: 'Contacts', 
    path: '/contacts', 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ) 
  },
  { 
    name: 'History', 
    path: '/history', 
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ) 
  },
];

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  
  // Close mobile menu when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      setIsMobileMenu(false);
    };
    
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);
  
  // Close mobile menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        sidebarRef.current && 
        !sidebarRef.current.contains(event.target as Node) &&
        mobileMenuButtonRef.current &&
        !mobileMenuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenu(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMobileMenuOpen) {
        event.preventDefault();
        setIsMobileMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMobileMenuOpen]);
  
  // Handle scroll and mobile menu state
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const header = document.querySelector('.mobile-header');
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Add scrolled class when not at the top
      if (currentScrollY > 10) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
      
      // Hide/show header on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        header?.classList.add('hide');
        header?.classList.remove('show');
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        header?.classList.remove('hide');
        header?.classList.add('show');
      }
      
      lastScrollY = currentScrollY;
    };

    // Initial check
    handleScroll();

    // Add scroll event listener with passive for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Prevent body scroll when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
      header?.classList.remove('hide', 'show', 'scrolled');
    };
  }, [isMobileMenuOpen]);
  
  const setIsMobileMenu = (open: boolean) => {
    setIsMobileMenuOpen(open);
    
    // Add/remove a class to the html element to prevent scrolling
    if (open) {
      document.documentElement.classList.add('mobile-menu-open');
    } else {
      document.documentElement.classList.remove('mobile-menu-open');
    }
  };
  
  const toggleMobileMenu = () => {
    setIsMobileMenu(!isMobileMenuOpen);
  };
  
  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setIsMobileMenu(false);
    navigate(path);
  };
  
  return (
    <div className="layout-container">
      {/* Sidebar - Desktop & Mobile */}
      <CSSTransition
        in={isMobileMenuOpen}
        timeout={{
          appear: 0,
          enter: 300,
          exit: 200
        }}
        classNames="sidebar"
        unmountOnExit
        nodeRef={sidebarRef}
      >
        <div 
          ref={sidebarRef}
          className="sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="sidebar-inner">
            <div className="sidebar-header">
              <Link to="/" className="logo-container" onClick={() => setIsMobileMenu(false)}>
                <span className="logo-icon" aria-hidden="true">🎓</span>
                <span className="logo-text">InstituteFind</span>
              </Link>
            </div>
            <nav className="sidebar-nav">
              <ul className="nav-list">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`nav-link ${isActive ? 'active' : ''}`}
                        onClick={(e) => handleNavClick(e, item.path)}
                      >
                        <span className="nav-icon" aria-hidden="true">
                          {item.icon}
                        </span>
                        {item.name}
                        {isActive && (
                          <span className="sr-only">(current page)</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </CSSTransition>

      {/* Main content */}
      <div className="main-content">
        {/* Mobile header */}
        <div className="mobile-header">
          <div className="mobile-header-inner">
            <Link to="/" className="mobile-logo">
              <span className="mobile-logo-icon" aria-hidden="true">🎓</span>
              <span className="mobile-logo-text">InstituteFind</span>
            </Link>
            <button 
              ref={mobileMenuButtonRef}
              className="mobile-menu-button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="main-navigation"
            >
              <div className={`hamburger ${isMobileMenuOpen ? 'is-active' : ''}`}>
                <span className="hamburger-box">
                  <span className="hamburger-inner"></span>
                </span>
              </div>
              <span className="sr-only">
                {isMobileMenuOpen ? 'Close menu' : 'Menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Page content */}
        <main className="page-content">
          {children || <Outlet />}
        </main>
      </div>
      
      {/* Overlay for mobile menu */}
      <CSSTransition
        in={isMobileMenuOpen}
        timeout={{
          enter: 300,
          exit: 200
        }}
        classNames="mobile-menu-overlay"
        unmountOnExit
      >
        <div 
          className="mobile-menu-overlay"
          onClick={toggleMobileMenu}
          aria-hidden="true"
          role="presentation"
        />
      </CSSTransition>
    </div>
  );
};

export default Layout;
