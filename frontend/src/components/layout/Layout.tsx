import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Breadcrumb from '../navigation/Breadcrumb';
import NavigationProgress from '../navigation/NavigationProgress';
import './Layout.css';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  matchPaths?: string[];
}

const navItems: NavItem[] = [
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
    matchPaths: ['/contacts', '/contacts/new', '/contacts/*/edit'],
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
  const [isScrolled, setIsScrolled] = useState(false);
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
      
      // Update scrolled state for header styling
      setIsScrolled(currentScrollY > 10);
      
      // Add scrolled class when not at the top
      if (currentScrollY > 10) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
      
      // Hide/show header on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        if (!isMobileMenuOpen) {
          header?.classList.add('hide');
          header?.classList.remove('show');
        }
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
  
  // Check if a nav item is active
  const isNavItemActive = (item: NavItem) => {
    if (item.path === '/' && location.pathname === '/') return true;
    if (item.matchPaths?.some(path => {
      const regex = new RegExp(`^${path.replace(/\*/g, '[^/]+')}$`);
      return regex.test(location.pathname);
    })) return true;
    return location.pathname.startsWith(item.path) && item.path !== '/';
  };

  return (
    <div className="layout-container">
      {/* Navigation Progress Bar */}
      <NavigationProgress />
      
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
          className="h-full bg-blue-600 transition-all duration-300 ease-out"  aria-label="Navigation menu"
          id="main-navigation"
        >
          <div className="sidebar-inner h-full flex flex-col">
            <div className="sidebar-header p-4 border-b border-gray-200 dark:border-gray-700">
              <Link 
                to="/" 
                className="logo-container flex items-center space-x-2 text-gray-900 dark:text-white"
                onClick={() => setIsMobileMenu(false)}
              >
                <span className="logo-icon text-2xl" aria-hidden="true">🎓</span>
                <span className="logo-text text-xl font-bold">InstituteFind</span>
              </Link>
            </div>
            
            <nav className="sidebar-nav flex-1 overflow-y-auto p-4">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const isActive = isNavItemActive(item);
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                          isActive 
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' 
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700/50'
                        }`}
                        onClick={(e) => handleNavClick(e, item.path)}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span 
                          className={`mr-3 w-6 h-6 flex items-center justify-center ${
                            isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'
                          }`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span className="font-medium">{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            
            {/* User menu or additional links */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()} InstituteFind
              </div>
            </div>
          </div>
        </div>
      </CSSTransition>

      {/* Main content */}
      <div className="main-content flex flex-col min-h-screen">
        {/* Mobile header */}
        <header 
          className={`mobile-header fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
            isScrolled ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-sm' : 'bg-white dark:bg-gray-900'
          }`}
        >
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-gray-900 dark:text-white"
              onClick={() => setIsMobileMenu(false)}
            >
              <span className="text-2xl" aria-hidden="true">🎓</span>
              <span className="text-lg font-bold">InstituteFind</span>
            </Link>
            
            <button 
              ref={mobileMenuButtonRef}
              className="p-2 -mr-2 rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="main-navigation"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="page-content flex-1 pt-16 pb-8">
          <div className="container mx-auto px-4">
            <Breadcrumb />
            {children || <Outlet />}
          </div>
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
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          onClick={toggleMobileMenu}
          aria-hidden="true"
          role="presentation"
        />
      </CSSTransition>
    </div>
  );
};

export default Layout;
