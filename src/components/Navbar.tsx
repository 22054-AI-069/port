
import React, { useState, useEffect } from "react";
import { NavItem } from "@/lib/types";
import { Menu, X, Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = original; };
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
      
      // Update active section based on scroll position
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;
      
      sections.forEach(current => {
        const sectionHeight = (current as HTMLElement).offsetHeight;
        const sectionTop = (current as HTMLElement).offsetTop - 100;
        const sectionId = current.getAttribute('id') || '';
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          if (activeSection !== sectionId) {
            console.log(`Active section changed to: ${sectionId}`);
            setActiveSection(sectionId);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smoothScrollTo = (hash: string) => {
    if (!hash || !hash.startsWith('#')) return;
    const element = document.querySelector(hash);
    if (element) {
      const offset = 80;
      const top = (element as HTMLElement).getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      console.log(`Scrolling to ${hash} at position ${top}`);
    } else {
      console.warn(`Element with id ${hash} not found`);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full",
        scrollPosition > 20
          ? "py-3 bg-background/80 backdrop-blur-lg shadow-lg border-b border-gray-800/50"
          : "py-5 bg-transparent"
      )}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a 
            href="#home"
            className="text-2xl font-semibold tracking-tighter text-white hover:text-primary transition-colors duration-300"
            onClick={(e) => {
              e.preventDefault();
              console.log("Logo clicked: scrolling to home");
              setActiveSection("home");
              smoothScrollTo("#home");
            }}
          >
            YS<span className="text-primary">.</span>
          </a>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-gray-300 hover:text-white transition-colors relative py-2",
                  "after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-primary after:origin-left after:transition-transform",
                  activeSection === item.href.substring(1) 
                    ? "text-white after:scale-x-100" 
                    : "after:scale-x-0 hover:after:scale-x-100"
                )}
                onClick={(e) => {
                  e.preventDefault();
                  console.log(`Desktop nav clicked: ${item.label} -> ${item.href}`);
                  setActiveSection(item.href.substring(1));
                  smoothScrollTo(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
            
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-700">
              <a 
                href="https://github.com/ysathyasai" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/ysathyasai" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300 hover:text-white focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile bottom sheet menu with overlay */}
      <div className={cn("md:hidden fixed inset-0 z-40", isMenuOpen ? "pointer-events-auto" : "pointer-events-none")}>
        <div
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity duration-300 z-40",
            isMenuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={closeMenu}
          aria-hidden="true"
        />
        <div
          className={cn(
            "absolute left-0 right-0 bottom-0 bg-background/95 backdrop-blur-md border-t border-gray-800/50 shadow-2xl z-50",
            "transition-transform duration-300 ease-in-out transform max-h-[95vh] h-[90vh]",
            isMenuOpen ? "translate-y-0" : "translate-y-full"
          )}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-gray-800/60">
            <span className="text-sm uppercase tracking-wider text-gray-400">Menu</span>
            <button
              className="text-gray-300 hover:text-white p-2"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>
          <div className="px-6 py-5 h-[calc(90vh-56px)] overflow-y-auto">
            <div className="flex flex-col space-y-4 text-lg">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "w-full py-4 text-white rounded-xl text-center bg-white/0 hover:bg-white/10 transition-all duration-300 border border-transparent hover:border-white/20",
                    activeSection === item.href.substring(1) && "text-primary bg-primary/10 border-primary/30"
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log(`Mobile nav clicked: ${item.label} -> ${item.href}`);
                    closeMenu();
                    setActiveSection(item.href.substring(1));
                    setTimeout(() => smoothScrollTo(item.href), 100);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-gray-800/60">
              <a 
                href="https://github.com/ysathyasai" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/in/ysathyasai" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
