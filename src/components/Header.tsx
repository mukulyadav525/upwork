import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", href: "/", type: "route" },
  { label: "About Us", href: "/about", type: "route" },
  { label: "Services", href: "/services", type: "route" },
  { label: "Team", href: "/team", type: "route" },
  { label: "Contact Us", href: "/contact", type: "route" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string, type: string) => {
    if (type === "route") {
      return location.pathname === href;
    }
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4">
      <div className="container mx-auto px-4 md:px-8">
        <nav className="flex items-center justify-center">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center bg-card/90 backdrop-blur-md rounded-full px-2 py-2 shadow-card">
            {navItems.slice(0, 2).map((item) => (
              item.type === "route" ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`px-5 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                    isActive(item.href, item.type)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:text-mrm-blue"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-5 py-2 text-sm font-medium text-foreground hover:text-mrm-blue transition-all duration-300 rounded-full"
                >
                  {item.label}
                </a>
              )
            ))}

            {/* Logo in center */}
            <Link to="/" className="mx-6 flex flex-col items-center">
              <span className="text-lg font-serif tracking-[0.2em] text-mrm-navy font-semibold">
                MRM & COMPANY
              </span>
              <span className="text-[10px] tracking-[0.3em] text-mrm-gray uppercase">
                Chartered Accountants
              </span>
            </Link>

            {navItems.slice(2).map((item) => (
              item.type === "route" ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`px-5 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                    isActive(item.href, item.type)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:text-mrm-blue"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-5 py-2 text-sm font-medium text-foreground hover:text-mrm-blue transition-all duration-300 rounded-full"
                >
                  {item.label}
                </a>
              )
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center justify-between w-full bg-card/90 backdrop-blur-md rounded-full px-4 py-3 shadow-card">
            <Link to="/" className="flex flex-col">
              <span className="text-sm font-serif tracking-[0.15em] text-mrm-navy font-semibold">
                MRM & COMPANY
              </span>
              <span className="text-[8px] tracking-[0.2em] text-mrm-gray uppercase">
                Chartered Accountants
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-mrm-navy"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 bg-card/95 backdrop-blur-md rounded-2xl shadow-card p-4"
            >
              {navItems.map((item) => (
                item.type === "route" ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                      isActive(item.href, item.type)
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 text-sm font-medium rounded-lg transition-all text-foreground hover:bg-muted"
                  >
                    {item.label}
                  </a>
                )
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
