import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Fruits', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  // Scroll-aware transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 z-50 w-full px-6 md:px-12 py-5 transition-all duration-500 ${scrolled
          ? 'bg-primary/95 backdrop-blur-md border-b border-accent/20 shadow-lg'
          : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center border border-accent/50 rounded-full p-2 group-hover:border-accent transition-colors">
              <Leaf className="text-accent" size={24} />
            </div>
            <h2 className="text-white text-xl font-serif font-bold tracking-tight uppercase">
              Nisarga <span className="text-accent">Fresh</span>
            </h2>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-[0.2em] font-medium transition-colors uppercase ${isActive(link.path)
                    ? 'text-accent relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-accent'
                    : 'text-white/70 hover:text-accent'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden md:flex items-center text-white/80 hover:text-accent transition-colors">
            <Globe size={24} />
          </button>
          <Link
            to="/contact"
            className="hidden md:block bg-accent hover:bg-accent/90 text-primary px-8 py-2.5 rounded-sm font-bold text-xs tracking-widest uppercase transition-all shadow-lg"
          >
            Partner With Us
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden text-white/80 hover:text-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-primary/98 backdrop-blur-md mt-4 border-t border-accent/20"
          >
            <nav className="flex flex-col py-6 px-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-3 px-4 text-sm tracking-[0.15em] font-medium uppercase transition-colors rounded ${isActive(link.path)
                      ? 'text-accent bg-accent/10'
                      : 'text-white/70 hover:text-accent hover:bg-white/5'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-4 bg-accent text-primary px-6 py-3 rounded-sm font-bold text-xs tracking-widest uppercase text-center"
              >
                Partner With Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
