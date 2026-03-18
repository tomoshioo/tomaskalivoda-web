import { useState, useEffect, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { AnimatedButton } from './AnimatedButton';
import { navigationConfig } from '@/config';

export function Navigation() {
  if (!navigationConfig.logo && navigationConfig.links.length === 0) return null;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    // Fade in navbar after page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's a hash link on homepage, scroll to element
    if (href.startsWith('#') && isHomePage) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
      }
    }
    // If it's a hash link on other pages, navigate to homepage with hash
    else if (href.startsWith('#') && !isHomePage) {
      // Let the link handle it naturally
      setIsMenuOpen(false);
    }
  };

  const isInternalLink = (href: string) => {
    return href.startsWith('/') && !href.startsWith('//');
  };

  // Determine if we should use dark or light theme based on page and scroll
  const isDarkTheme = isHomePage && !isScrolled;

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out-circ',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4',
          isScrolled || !isHomePage ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
        )}
      >
        <div className="w-full px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            {navigationConfig.logo && (
              <Link to="/" className="flex items-center">
                <span className={cn(
                  "text-2xl font-semibold tracking-tight transition-colors duration-500",
                  isDarkTheme ? "text-white" : "text-exvia-black"
                )}>
                  {navigationConfig.logo}
                </span>
              </Link>
            )}

            {/* Desktop Navigation */}
            {navigationConfig.links.length > 0 && (
              <div className="hidden lg:flex items-center gap-10">
                {navigationConfig.links.map((link) => {
                  const internal = isInternalLink(link.href);
                  const linkClass = cn(
                    "text-base transition-colors duration-500 relative group",
                    isDarkTheme 
                      ? "text-white/90 hover:text-white" 
                      : "text-exvia-black/80 hover:text-exvia-black"
                  );
                  const underlineClass = cn(
                    "absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full",
                    isDarkTheme ? "bg-white" : "bg-exvia-black"
                  );

                  return internal ? (
                    <Link
                      key={link.label}
                      to={link.href}
                      className={linkClass}
                    >
                      {link.label}
                      <span className={underlineClass} />
                    </Link>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={linkClass}
                    >
                      {link.label}
                      <span className={underlineClass} />
                    </a>
                  );
                })}
              </div>
            )}

            {/* Contact Button */}
            {navigationConfig.contactLabel && (
              <div className="hidden lg:block">
                <AnimatedButton
                  href={navigationConfig.contactHref || "#contact"}
                  variant={isDarkTheme ? "outline-white" : "primary"}
                  size="md"
                >
                  {navigationConfig.contactLabel}
                </AnimatedButton>
              </div>
            )}

            {/* Mobile Menu Button */}
            {navigationConfig.links.length > 0 && (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden relative w-8 h-6 flex flex-col justify-between"
                aria-label="Toggle menu"
              >
                <span
                  className={cn(
                    'w-full h-0.5 transition-all duration-500 ease-out-quad origin-center',
                    isDarkTheme ? 'bg-white' : 'bg-exvia-black',
                    isMenuOpen && 'translate-y-[10px] rotate-[-45deg] bg-exvia-black'
                  )}
                />
                <span
                  className={cn(
                    'w-full h-0.5 transition-all duration-300 ease-out-quad',
                    isDarkTheme ? 'bg-white' : 'bg-exvia-black',
                    isMenuOpen && 'scale-0 opacity-0'
                  )}
                />
                <span
                  className={cn(
                    'w-full h-0.5 transition-all duration-500 ease-out-quad origin-center',
                    isDarkTheme ? 'bg-white' : 'bg-exvia-black',
                    isMenuOpen && '-translate-y-[10px] rotate-[45deg] bg-exvia-black'
                  )}
                />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {navigationConfig.links.length > 0 && (
        <div
          className={cn(
            'fixed inset-0 z-40 bg-white transition-all duration-500 ease-out-cubic lg:hidden',
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          )}
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navigationConfig.links.map((link, index) => {
              const internal = isInternalLink(link.href);
              const linkContent = (
                <span
                  className={cn(
                    'text-3xl font-semibold text-exvia-black transition-all duration-500 ease-out-quart',
                    isMenuOpen
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: isMenuOpen ? `${index * 100}ms` : '0ms' }}
                >
                  {link.label}
                </span>
              );

              return internal ? (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {linkContent}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {linkContent}
                </a>
              );
            })}
            {navigationConfig.contactLabel && (
              <AnimatedButton
                href={navigationConfig.contactHref || "#contact"}
                variant="primary"
                size="lg"
                className={cn(
                  'mt-4 transition-all duration-500 ease-out-quart',
                  isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: isMenuOpen ? '400ms' : '0ms' }}
              >
                {navigationConfig.contactLabel}
              </AnimatedButton>
            )}
          </div>
        </div>
      )}
    </>
  );
}
