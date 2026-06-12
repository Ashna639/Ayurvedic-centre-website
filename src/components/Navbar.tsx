import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Treatments", href: "#treatments" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-nav py-4 shadow-lg shadow-gold-rich/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-8 h-8 text-gold-rich group-hover:text-gold-soft transition-colors duration-300"
              >
                <path
                  d="M12 21C12 21 17 17 17 12C17 9.5 15.5 8 13.5 8C12.5 8 12 8.5 12 8.5C12 8.5 11.5 8 10.5 8C8.5 8 7 9.5 7 12C7 17 12 21 12 21Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 21C12 21 21 17 21 11C21 8.5 19 7 17 7C15.5 7 14.5 8 14.5 8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 21C12 21 3 17 3 11C3 8.5 5 7 7 7C8.5 7 9.5 8 9.5 8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="13" r="1.5" className="fill-gold-rich group-hover:fill-gold-soft transition-colors duration-300" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif-cormorant text-xl md:text-2xl font-semibold tracking-wider text-brown-dark leading-none group-hover:text-gold-rich transition-colors duration-300">
                PUNARJANY
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-gold-rich font-sans font-medium">
                Ayurvedic Centre
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative text-sm font-sans font-medium tracking-widest uppercase text-brown-dark hover:text-gold-rich transition-colors duration-300 py-1.5 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-rich transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-brown-dark hover:text-gold-rich transition-colors duration-300 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ivory-warm/98 backdrop-blur-lg md:hidden pt-24 px-6 flex flex-col justify-between pb-12"
          >
            <div className="flex flex-col gap-6 items-center justify-center flex-1">
              {navItems.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-2xl font-serif-cormorant font-semibold tracking-wider text-brown-dark hover:text-gold-rich transition-colors duration-300 uppercase py-2"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-12 h-[1px] bg-gold-rich/30" />
              <p className="text-xs text-brown-dark/60 font-sans tracking-wide">
                Punarjany Ayurvedic Centre
              </p>
              <p className="text-[10px] text-gold-rich font-sans tracking-widest uppercase">
                Rejuvenate Naturally. Heal Holistically.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
